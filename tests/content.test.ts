import { existsSync, statSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { content } from "@/content";

const publicDir = path.resolve(__dirname, "..", "public");

describe("intégrité du contenu", () => {
  it("publie huit projets avec des slugs uniques", () => {
    expect(content.projects).toHaveLength(8);
    const slugs = content.projects.map((project) => project.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it("associe un statut, une maturité et des limites à chaque projet", () => {
    for (const project of content.projects) {
      expect(project.status).toMatch(/^(production|demo|prototype)$/);
      expect(project.maturity.length).toBeGreaterThan(10);
      expect(project.limits.length).toBeGreaterThan(0);
      expect(project.metrics.length).toBeGreaterThanOrEqual(3);
      expect(project.architecture.length).toBeGreaterThanOrEqual(3);
    }
  });

  it("répartit les projets entre production, démonstrateurs et prototypes", () => {
    const counts = content.projects.reduce<Record<string, number>>((acc, project) => {
      acc[project.status] = (acc[project.status] ?? 0) + 1;
      return acc;
    }, {});
    expect(counts.production).toBe(3);
    expect(counts.demo).toBe(2);
    expect(counts.prototype).toBe(3);
  });

  it("documente Météo Orpin comme une application en production, avec ses limites", () => {
    const meteo = content.projects.find((project) => project.slug === "meteo-orpin");
    expect(meteo).toBeTruthy();
    expect(meteo?.status).toBe("production");
    expect(meteo?.links.map((link) => link.kind)).toEqual(["live", "code"]);
    expect(meteo?.links[0].href).toBe("https://meteo-orpin.vercel.app/");
    expect(meteo?.links[1].href).toBe("https://github.com/zakarooo/meteo");
    const limits = (meteo?.limits ?? []).join(" ").toLowerCase();
    expect(limits).toContain("descriptives");
    expect(limits).toContain("aucune incertitude");
    expect(limits).toContain("open-meteo");
    // Mise à jour API-first (29/12/2026) : chiffres et périmètre vérifiables
    expect(limits).toContain("réanalyse");
    expect(limits).toContain("nws");
    expect(limits).toContain("quantiles empiriques");
    const serialized = JSON.stringify(meteo);
    expect(serialized).toContain("124");
    expect(serialized).toContain("ECMWF IFS");
    expect(serialized).toContain("CAMS");
  });

  it("ne revendique aucune affiliation officielle pour Vision Field Control", () => {
    const project = content.projects.find((item) => item.slug === "vision-field-control");
    expect(project).toBeTruthy();
    const disclaimer = `${project?.disclaimer ?? ""} ${(project?.limits ?? []).join(" ")}`.toLowerCase();
    expect(disclaimer).toContain("aucune affiliation");
    expect(disclaimer).not.toContain("uxello");
  });

  it("pointe vers des médias et un CV réellement présents dans public/", () => {
    const files = [
      content.site.cvUrl,
      ...content.projects.flatMap((project) => (project.visual.src ? [project.visual.src] : [])),
    ];

    for (const file of files) {
      const absolute = path.join(publicDir, file);
      expect(existsSync(absolute), `Fichier manquant : ${file}`).toBe(true);
      expect(statSync(absolute).size, `Fichier vide : ${file}`).toBeGreaterThan(1000);
    }
  });

  it("utilise la photo de profil comme logo et l’ancien CV", () => {
    for (const file of ["/images/logo/hicham-basr-portrait.webp", "/icon.png", "/cv/CV_Hicham_Basr_AI_Product_Builder.pdf"]) {
      const absolute = path.join(publicDir, file);
      expect(existsSync(absolute), `Fichier manquant : ${file}`).toBe(true);
      expect(statSync(absolute).size, `Fichier vide : ${file}`).toBeGreaterThan(3000);
    }
  });

  it("ne publie plus de mention de disponibilité ou de localisation", () => {
    const serialized = JSON.stringify(content);
    expect(serialized).not.toContain("Disponible à partir de février 2027");
    expect(serialized).not.toContain("Paris / Île-de-France");
    expect(serialized).not.toContain("Île-de-France");
    expect(serialized).not.toContain("février 2027");
    expect(serialized).not.toContain("Localisation");
    expect(serialized).not.toContain("Mobilité");
  });

  it("présente le reportage Résidence Le Métropolis avec son lecteur Google Drive", () => {
    const { reportage, chapters, performance, technical } = content.audiovisualPage;
    expect(reportage.title).toContain("Résidence Le Métropolis");
    expect(reportage.title).toContain("Chessy");
    expect(reportage.driveUrl).toBe(
      "https://drive.google.com/file/d/1Zsqk3GK7p4DjgkXe-pLMx-1gEX2eRYsg/view?usp=drive_link",
    );
    expect(reportage.embedUrl).toBe(
      "https://drive.google.com/file/d/1Zsqk3GK7p4DjgkXe-pLMx-1gEX2eRYsg/preview",
    );
    expect(reportage.constraint).toContain("1h30");
    expect(chapters).toHaveLength(4);
    expect(performance).toHaveLength(3);
    expect(technical).toHaveLength(3);
    expect(JSON.stringify(content.audiovisualPage)).not.toContain("student-up");
  });

  it("n’expose aucun numéro de téléphone ni secret dans le contenu du site", () => {
    const serialized = JSON.stringify(content);
    expect(serialized).not.toMatch(/06\s?66\s?35\s?83\s?52/);
    expect(serialized).not.toMatch(/postgresql:\/\//i);
    expect(serialized).not.toMatch(/sk-[a-zA-Z0-9]{16,}/);
    expect(serialized).not.toMatch(/npg_[a-zA-Z0-9]+/);
  });

  it("ne reprend pas les chiffres marketing non vérifiés d’ECU Master Lab dans ses métriques", () => {
    const ecu = content.projects.find((project) => project.slug === "ecu-master-lab");
    const metrics = JSON.stringify(ecu?.metrics ?? []);
    expect(metrics).not.toContain("98 %");
    expect(metrics).not.toContain("10K");
    expect(metrics).not.toContain("45 s");
  });
});
