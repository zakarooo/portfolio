export const CONTACT_EMAIL = "basrhicham@gmail.com";

export const contactSubjects = [
  { value: "recrutement", label: "Recrutement" },
  { value: "mission", label: "Mission / prestation" },
  { value: "collaboration", label: "Collaboration" },
  { value: "autre", label: "Autre demande" },
] as const;

export type ContactSubject = (typeof contactSubjects)[number]["value"];

export interface ContactData {
  name: string;
  email: string;
  organisation: string;
  subject: ContactSubject;
  message: string;
}

export type ContactField = keyof ContactData | "consent" | "website" | "form";

export type ContactValidationResult =
  | { ok: true; data: ContactData }
  | { ok: false; errors: Partial<Record<ContactField, string>> };

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function asTrimmedString(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

export function subjectLabel(value: string): string {
  return contactSubjects.find((subject) => subject.value === value)?.label ?? "Message depuis le portfolio";
}

/**
 * Valide et normalise le payload du formulaire de contact.
 * Fonction pure, partagée par la route API et les tests unitaires.
 */
export function validateContact(input: unknown): ContactValidationResult {
  const errors: Partial<Record<ContactField, string>> = {};

  if (typeof input !== "object" || input === null || Array.isArray(input)) {
    return { ok: false, errors: { form: "Requête invalide." } };
  }

  const raw = input as Record<string, unknown>;
  const name = asTrimmedString(raw.name);
  const email = asTrimmedString(raw.email).toLowerCase();
  const organisation = asTrimmedString(raw.organisation);
  const subject = asTrimmedString(raw.subject);
  const message = asTrimmedString(raw.message);
  const website = asTrimmedString(raw.website);
  const consent = raw.consent === true || raw.consent === "true" || raw.consent === "on";

  if (website.length > 0) {
    errors.form = "Message refusé.";
  }

  if (name.length < 2) {
    errors.name = "Indiquez votre nom (2 caractères minimum).";
  } else if (name.length > 80) {
    errors.name = "Le nom ne doit pas dépasser 80 caractères.";
  }

  if (!EMAIL_PATTERN.test(email) || email.length > 160) {
    errors.email = "Indiquez une adresse e-mail valide.";
  }

  if (organisation.length > 120) {
    errors.organisation = "L’organisation ne doit pas dépasser 120 caractères.";
  }

  if (!contactSubjects.some((item) => item.value === subject)) {
    errors.subject = "Choisissez un motif de contact.";
  }

  if (message.length < 20) {
    errors.message = "Décrivez votre demande en 20 caractères minimum.";
  } else if (message.length > 3000) {
    errors.message = "Le message ne doit pas dépasser 3 000 caractères.";
  }

  if (!consent) {
    errors.consent = "Votre accord est nécessaire pour répondre au message.";
  }

  if (Object.keys(errors).length > 0) {
    return { ok: false, errors };
  }

  return {
    ok: true,
    data: {
      name,
      email,
      organisation,
      subject: subject as ContactSubject,
      message,
    },
  };
}

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/**
 * Construit un lien mailto prérempli, utilisé comme repli fiable lorsque
 * l'envoi serveur n'est pas configuré ou qu'il échoue.
 */
export function buildMailtoLink(
  data: { name: string; email: string; organisation?: string; subject: string; message: string },
  to: string = CONTACT_EMAIL,
): string {
  const label = subjectLabel(data.subject);
  const subject = `[Portfolio] ${label} — ${data.name}`.trim();
  const lines = [
    "Bonjour,",
    "",
    data.message.trim(),
    "",
    "—",
    data.name.trim(),
    data.email.trim(),
    data.organisation?.trim() ? `Organisation : ${data.organisation.trim()}` : null,
  ].filter((line): line is string => line !== null);

  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\n"))}`;
}

export function buildContactEmail(data: ContactData): { subject: string; text: string; html: string } {
  const label = subjectLabel(data.subject);
  const subject = `[Portfolio] ${label} — ${data.name}`;
  const lines = [
    `Nom : ${data.name}`,
    `E-mail : ${data.email}`,
    `Organisation : ${data.organisation || "Non précisée"}`,
    `Motif : ${label}`,
    "",
    data.message,
  ];

  const html = `
    <div style="font-family:Arial,sans-serif;line-height:1.6;color:#111827">
      <h2 style="margin:0 0 16px;font-size:18px">Nouveau message depuis le portfolio</h2>
      <p><strong>Nom :</strong> ${escapeHtml(data.name)}<br>
      <strong>E-mail :</strong> ${escapeHtml(data.email)}<br>
      <strong>Organisation :</strong> ${escapeHtml(data.organisation || "Non précisée")}<br>
      <strong>Motif :</strong> ${escapeHtml(label)}</p>
      <hr style="border:none;border-top:1px solid #e5e7eb;margin:16px 0">
      <p style="white-space:pre-wrap">${escapeHtml(data.message)}</p>
    </div>
  `.trim();

  return { subject, text: lines.join("\n"), html };
}
