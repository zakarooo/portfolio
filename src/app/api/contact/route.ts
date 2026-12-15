import { NextResponse, type NextRequest } from "next/server";
import { buildContactEmail, buildMailtoLink, CONTACT_EMAIL, validateContact } from "@/lib/contact";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const WINDOW_MS = 15 * 60 * 1000;
const MAX_REQUESTS = 5;
const MAX_BODY_BYTES = 20_000;

type Bucket = { count: number; resetAt: number };

const globalStore = globalThis as unknown as { __portfolioContactRate?: Map<string, Bucket> };

function getRateStore() {
  if (!globalStore.__portfolioContactRate) {
    globalStore.__portfolioContactRate = new Map<string, Bucket>();
  }
  return globalStore.__portfolioContactRate;
}

function checkRateLimit(key: string): { allowed: boolean; retryAfterSeconds: number } {
  const now = Date.now();
  const store = getRateStore();

  if (store.size > 500) {
    store.forEach((bucket, bucketKey) => {
      if (bucket.resetAt <= now) store.delete(bucketKey);
    });
  }

  const current = store.get(key);
  if (!current || current.resetAt <= now) {
    store.set(key, { count: 1, resetAt: now + WINDOW_MS });
    return { allowed: true, retryAfterSeconds: 0 };
  }

  if (current.count >= MAX_REQUESTS) {
    return { allowed: false, retryAfterSeconds: Math.max(1, Math.ceil((current.resetAt - now) / 1000)) };
  }

  current.count += 1;
  store.set(key, current);
  return { allowed: true, retryAfterSeconds: 0 };
}

function getClientKey(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-for");
  const ip = forwarded?.split(",")[0]?.trim() || request.headers.get("x-real-ip") || "unknown";
  return `contact:${ip}`;
}

async function sendWithResend(
  payload: ReturnType<typeof buildContactEmail>,
  data: { email: string },
  to: string,
  from: string,
  apiKey: string,
) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 9000);

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: data.email,
        subject: payload.subject,
        text: payload.text,
        html: payload.html,
      }),
      signal: controller.signal,
      cache: "no-store",
    });

    if (!response.ok) {
      throw new Error(`Resend a répondu ${response.status}`);
    }
  } finally {
    clearTimeout(timer);
  }
}

export async function POST(request: NextRequest) {
  const contentLength = Number(request.headers.get("content-length") ?? "0");
  if (Number.isFinite(contentLength) && contentLength > MAX_BODY_BYTES) {
    return NextResponse.json({ ok: false, error: "Message trop volumineux." }, { status: 413 });
  }

  const rate = checkRateLimit(getClientKey(request));
  if (!rate.allowed) {
    return NextResponse.json(
      { ok: false, error: "Trop de messages envoyés. Réessayez dans quelques minutes." },
      { status: 429, headers: { "Retry-After": String(rate.retryAfterSeconds) } },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Requête invalide." }, { status: 400 });
  }

  const validation = validateContact(body);
  if (!validation.ok) {
    return NextResponse.json(
      {
        ok: false,
        error: "Certains champs sont à corriger.",
        fields: validation.errors,
      },
      { status: 422 },
    );
  }

  const data = validation.data;
  const to = process.env.CONTACT_TO_EMAIL || CONTACT_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;
  const resendKey = process.env.RESEND_API_KEY;
  const mailto = buildMailtoLink(data, to);

  if (!resendKey || !from) {
    return NextResponse.json(
      {
        ok: false,
        code: "CONTACT_NOT_CONFIGURED",
        fallback: true,
        mailto,
        error:
          "L’envoi automatique n’est pas encore configuré. Votre message peut être envoyé via votre logiciel de messagerie.",
      },
      { status: 503 },
    );
  }

  try {
    const payload = buildContactEmail(data);
    await sendWithResend(payload, data, to, from, resendKey);
    return NextResponse.json({ ok: true, provider: "resend" });
  } catch (error) {
    console.error("[contact] Resend failed:", error instanceof Error ? error.message : "unknown error");
    return NextResponse.json(
      {
        ok: false,
        code: "CONTACT_DELIVERY_FAILED",
        fallback: true,
        mailto,
        error:
          "L’envoi automatique a échoué. Votre message peut être envoyé via votre logiciel de messagerie.",
      },
      { status: 502 },
    );
  }
}

export function GET() {
  return NextResponse.json(
    { ok: false, error: "Méthode non autorisée." },
    { status: 405, headers: { Allow: "POST" } },
  );
}
