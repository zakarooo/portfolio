import { describe, expect, it } from "vitest";
import { buildContactEmail, buildMailtoLink, escapeHtml, subjectLabel, validateContact } from "@/lib/contact";

const validPayload = {
  name: "Claire Martin",
  email: "Claire.Martin@Example.com ",
  organisation: "Studio Test",
  subject: "mission",
  message: "Bonjour, je souhaite échanger au sujet d’un produit IA à concevoir avec votre accompagnement.",
  consent: true,
  website: "",
};

describe("validateContact", () => {
  it("accepte un message valide et normalise les champs", () => {
    const result = validateContact(validPayload);
    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.data.email).toBe("claire.martin@example.com");
      expect(result.data.name).toBe("Claire Martin");
      expect(result.data.subject).toBe("mission");
    }
  });

  it("refuse un payload non objet", () => {
    const result = validateContact("bonjour");
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.errors.form).toBeTruthy();
  });

  it("signale les champs manquants ou invalides", () => {
    const result = validateContact({ name: "A", email: "invalide", subject: "inconnu", message: "trop court", consent: false });
    expect(result.ok).toBe(false);
    if (!result.ok) {
      expect(result.errors.name).toBeTruthy();
      expect(result.errors.email).toBeTruthy();
      expect(result.errors.subject).toBeTruthy();
      expect(result.errors.message).toBeTruthy();
      expect(result.errors.consent).toBeTruthy();
    }
  });

  it("rejette les messages trop longs", () => {
    const result = validateContact({ ...validPayload, message: "x".repeat(3001) });
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.errors.message).toContain("3 000");
  });

  it("rejette le pot de miel rempli", () => {
    const result = validateContact({ ...validPayload, website: "https://spam.example" });
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.errors.form).toBeTruthy();
  });

  it("accepte la consentement transmis comme chaîne", () => {
    const result = validateContact({ ...validPayload, consent: "on" });
    expect(result.ok).toBe(true);
  });
});

describe("buildContactEmail", () => {
  it("construit un e-mail avec sujet lisible et échappe le HTML", () => {
    const result = validateContact({
      ...validPayload,
      name: "<script>alert(1)</script>",
      message: "Message suffisamment long avec <b>balises</b> et caractères spéciaux pour le test.",
    });
    expect(result.ok).toBe(true);
    if (!result.ok) return;

    const email = buildContactEmail(result.data);
    expect(email.subject).toContain("Mission / prestation");
    expect(email.text).toContain("Nom : <script>alert(1)</script>");
    expect(email.html).not.toContain("<script>");
    expect(email.html).toContain("&lt;script&gt;");
  });

  it("échappe les caractères HTML", () => {
    expect(escapeHtml(`<a href="x">'&</a>`)).toBe("&lt;a href=&quot;x&quot;&gt;&#39;&amp;&lt;/a&gt;");
  });

  it("retombe sur un libellé générique pour un motif inconnu", () => {
    expect(subjectLabel("inconnu")).toBe("Message depuis le portfolio");
  });
});

describe("buildMailtoLink", () => {
  it("construit un lien mailto prérempli et encodé", () => {
    const href = buildMailtoLink(validPayload);
    expect(href.startsWith("mailto:basrhicham@gmail.com?subject=")).toBe(true);
    expect(href).toContain("body=");
    const decoded = decodeURIComponent(href);
    expect(decoded).toContain("Bonjour,");
    expect(decoded).toContain(validPayload.message);
    expect(decoded).toContain("Claire Martin");
    expect(decoded).toContain("Organisation : Studio Test");
  });

  it("utilise l’adresse de destination fournie", () => {
    const href = buildMailtoLink(validPayload, "autre@example.com");
    expect(href.startsWith("mailto:autre@example.com?subject=")).toBe(true);
  });
});
