"use client";

import { useId, useState, type FormEvent } from "react";
import { AlertCircle, CheckCircle2, Loader2, Mail, Send } from "lucide-react";
import { contactSubjects, CONTACT_EMAIL } from "@/lib/contact";

type Status = "idle" | "sending" | "success" | "error";

const inputClass =
  "w-full rounded-xl border border-white/12 bg-night/60 px-4 py-3 text-sm text-white placeholder:text-mist-dim/70 transition-colors focus:border-cyan/60 focus:outline-none focus-visible:outline-none";

const labelClass = "mb-2 block text-[13px] font-medium text-white/85";

export default function ContactForm() {
  const uid = useId();
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string>("");
  const [fallbackHref, setFallbackHref] = useState<string>("");
  const [messageLength, setMessageLength] = useState(0);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;

    const form = event.currentTarget;
    const formData = new FormData(form);
    setStatus("sending");
    setError("");
    setFallbackHref("");

    const payload = {
      name: String(formData.get("name") ?? ""),
      email: String(formData.get("email") ?? ""),
      organisation: String(formData.get("organisation") ?? ""),
      subject: String(formData.get("subject") ?? ""),
      message: String(formData.get("message") ?? ""),
      consent: formData.get("consent") === "on",
      website: String(formData.get("website") ?? ""),
    };

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload),
      });

      const result = (await response.json().catch(() => null)) as
        | { ok?: boolean; error?: string; fallback?: boolean; mailto?: string; fields?: Record<string, string> }
        | null;

      if (response.ok && result?.ok) {
        setStatus("success");
        form.reset();
        setMessageLength(0);
        return;
      }

      if (result?.fields) {
        setError(Object.values(result.fields)[0] || "Certains champs sont à corriger.");
      } else {
        setError(
          result?.error ||
            `L’envoi n’a pas abouti. Vous pouvez écrire directement à ${CONTACT_EMAIL}.`,
        );
      }
      if (result?.fallback && result.mailto) {
        setFallbackHref(result.mailto);
      }
      setStatus("error");
    } catch {
      setStatus("error");
      setError(`Connexion impossible. Vérifiez votre réseau ou écrivez directement à ${CONTACT_EMAIL}.`);
    }
  }

  if (status === "success") {
    return (
      <div
        className="card-dark flex min-h-[520px] flex-col items-center justify-center p-8 text-center"
        role="status"
        aria-live="polite"
      >
        <span className="flex h-14 w-14 items-center justify-center rounded-full border border-mint/25 bg-mint/[0.08] text-mint">
          <CheckCircle2 size={24} aria-hidden="true" />
        </span>
        <h3 className="mt-6 text-2xl font-medium tracking-[-0.03em] text-white">Message transmis.</h3>
        <p className="mt-3 max-w-sm text-sm leading-relaxed text-mist">
          Merci. Votre message est parti ; une réponse vous parviendra directement par e-mail.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="btn btn-ghost mt-7"
        >
          Envoyer un autre message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="card-dark p-6 md:p-8" noValidate={false}>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor={`${uid}-name`} className={labelClass}>
            Nom complet <span className="text-cyan">*</span>
          </label>
          <input
            id={`${uid}-name`}
            name="name"
            type="text"
            required
            minLength={2}
            maxLength={80}
            autoComplete="name"
            placeholder="Prénom Nom"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor={`${uid}-email`} className={labelClass}>
            E-mail <span className="text-cyan">*</span>
          </label>
          <input
            id={`${uid}-email`}
            name="email"
            type="email"
            required
            maxLength={160}
            autoComplete="email"
            placeholder="vous@entreprise.fr"
            className={inputClass}
          />
        </div>
      </div>

      <div className="mt-5 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor={`${uid}-organisation`} className={labelClass}>
            Organisation <span className="font-normal text-mist-dim">(facultatif)</span>
          </label>
          <input
            id={`${uid}-organisation`}
            name="organisation"
            type="text"
            maxLength={120}
            autoComplete="organization"
            placeholder="Entreprise, agence, structure…"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor={`${uid}-subject`} className={labelClass}>
            Motif <span className="text-cyan">*</span>
          </label>
          <select
            id={`${uid}-subject`}
            name="subject"
            required
            defaultValue=""
            className={`${inputClass} appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2212%22 height=%2212%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%2395a0b5%22 stroke-width=%222%22><path d=%22m6 9 6 6 6-6%22/></svg>')] bg-[length:12px] bg-[right_1rem_center] bg-no-repeat pr-10`}
          >
            <option value="" disabled>
              Choisir un motif
            </option>
            {contactSubjects.map((subject) => (
              <option key={subject.value} value={subject.value} className="bg-night text-white">
                {subject.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-5">
        <div className="flex items-baseline justify-between gap-4">
          <label htmlFor={`${uid}-message`} className={labelClass}>
            Message <span className="text-cyan">*</span>
          </label>
          <span className="font-mono text-[10px] text-mist-dim">{messageLength} / 3000</span>
        </div>
        <textarea
          id={`${uid}-message`}
          name="message"
          required
          minLength={20}
          maxLength={3000}
          rows={6}
          onChange={(event) => setMessageLength(event.currentTarget.value.length)}
          placeholder="Contexte, objectif, contraintes, échéance…"
          className={`${inputClass} resize-y`}
        />
      </div>

      {/* Pot de miel anti-robot : ne pas remplir */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor={`${uid}-website`}>Site web</label>
        <input id={`${uid}-website`} name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="mt-5 flex items-start gap-3">
        <input
          id={`${uid}-consent`}
          name="consent"
          type="checkbox"
          required
          className="mt-0.5 h-4 w-4 shrink-0 rounded border-white/20 bg-night accent-cyan"
        />
        <label htmlFor={`${uid}-consent`} className="text-[13px] leading-relaxed text-mist">
          J’accepte que les informations saisies soient utilisées uniquement pour répondre à ma demande.{" "}
          <span className="text-cyan">*</span>
        </label>
      </div>

      {status === "error" ? (
        <div
          className="mt-5 rounded-xl border border-amber/25 bg-amber/[0.06] px-4 py-4 text-[13px] leading-relaxed text-amber/95"
          role="alert"
        >
          <div className="flex items-start gap-2.5">
            <AlertCircle size={15} className="mt-0.5 shrink-0" aria-hidden="true" />
            <div>
              <p>{error}</p>
              {fallbackHref ? (
                <>
                  <a href={fallbackHref} className="btn btn-primary mt-4 min-h-0 px-4 py-2.5 text-[13px]">
                    <Mail size={14} aria-hidden="true" />
                    Ouvrir dans mon logiciel de messagerie
                  </a>
                  <p className="mt-2.5 text-xs leading-relaxed text-amber/75">
                    Le message est prérempli avec vos informations : il ne reste qu’à l’envoyer depuis votre boîte
                    e-mail.
                  </p>
                </>
              ) : null}
            </div>
          </div>
        </div>
      ) : null}

      <button type="submit" disabled={status === "sending"} className="btn btn-primary mt-6 w-full">
        {status === "sending" ? (
          <>
            <Loader2 size={16} className="animate-spin" aria-hidden="true" />
            Envoi en cours…
          </>
        ) : (
          <>
            Envoyer le message
            <Send size={15} aria-hidden="true" />
          </>
        )}
      </button>

      <p className="mt-4 text-center text-xs leading-relaxed text-mist-dim">
        Transmission par e-mail via Resend lorsqu’il est configuré, sinon repli vers votre logiciel de messagerie.
        Aucune donnée n’est stockée dans une base de données par ce formulaire.
      </p>
    </form>
  );
}
