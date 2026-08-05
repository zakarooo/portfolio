"use client";

import SectionReveal from "@/components/ui/SectionReveal";
import { motion, useInView } from "motion/react";
import { useRef, useEffect } from "react";
import { Camera, Code, Brain } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const disciplines = [
  {
    icon: <Camera size={24} />,
    title: "Audiovisuel",
    since: "Depuis 2010",
    description:
      "Fondateur et directeur de Zak Prod : réalisation, montage et production de films, publicités, clips musicaux et documentaires. Direction artistique, production digitale et industrialisation de la production vidéo.",
  },
  {
    icon: <Code size={24} />,
    title: "Développement logiciel",
    since: "Depuis 2002",
    description:
      "Des applications de gestion (MAMDA/MCMA) au design web (EURO.DK), jusqu'au SaaS moderne : FastAPI, PostgreSQL, Next.js, TypeScript. Plateformes web scalables déployées en production.",
  },
  {
    icon: <Brain size={24} />,
    title: "Intelligence artificielle",
    since: "Depuis 2024",
    description:
      "Consultant IA & automatisation : n8n, Python, FastAPI, Supabase, Airtable. Prompt engineering avancé, agents autonomes, orchestration de workflows IA pour les entreprises.",
  },
];

const timeline = [
  { year: "Avant 2002", title: "Développeur logiciels de gestion", description: "MAMDA / MCMA — applications de gestion pour le secteur de l'assurance. Fondations solides en logique métier et bases de données." },
  { year: "2002", title: "Infographiste & Designer Web", description: "EURO.DK — conception d'identités visuelles, d'interfaces et de produits numériques. Design print & digital pour des clients institutionnels." },
  { year: "2010", title: "Fondateur & Directeur Audiovisuel", description: "Zak Prod — réalisation, montage et production de films, publicités, clips et documentaires. Direction artistique et production digitale." },
  { year: "2024", title: "Plateformes web & SaaS", description: "Création et développement de plateformes : ECU Master Lab, DroitSéjour, KS Chauffeur Privé. Architecture SaaS full-stack de bout en bout." },
  { year: "Actuel", title: "Consultant IA & Automatisation", description: "n8n, Python, FastAPI, Supabase, Airtable. Prompt engineer, agents autonomes et chef de projet digital au service des entreprises." },
];

function TimelineItem({ item, index }: { item: typeof timeline[0]; index: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="flex gap-6 group"
    >
      <div className="flex flex-col items-center">
        <div className="w-10 h-10 rounded-full bg-blue-600/20 border border-blue-500/30 flex items-center justify-center text-xs font-mono text-blue-400 group-hover:bg-blue-600/40 transition-colors shrink-0">
          {item.year.slice(2)}
        </div>
        {index < timeline.length - 1 && (
          <div className="w-px flex-1 bg-white/10 my-2 timeline-line" />
        )}
      </div>
      <div className="pb-8">
        <span className="text-xs font-mono text-blue-400 mb-1 block">{item.year}</span>
        <h4 className="text-base font-semibold text-white mb-1">{item.title}</h4>
        <p className="text-sm text-gray-400 leading-relaxed">{item.description}</p>
      </div>
    </motion.div>
  );
}

export default function About() {
  const timelineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const lines = timelineRef.current?.querySelectorAll(".timeline-line");
      if (lines) {
        lines.forEach((line) => {
          gsap.fromTo(
            line,
            { scaleY: 0, transformOrigin: "top" },
            {
              scaleY: 1,
              ease: "none",
              scrollTrigger: {
                trigger: line,
                start: "top 80%",
                end: "bottom 20%",
                scrub: true,
              },
            }
          );
        });
      }
    }, timelineRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="about" className="relative py-32 px-6 md:px-12 lg:px-24">
      <div className="max-w-6xl mx-auto">
        <SectionReveal>
          <div className="mb-20">
            <span className="text-xs font-mono text-blue-400 tracking-[0.3em] uppercase mb-4 block">
              Qui suis-je
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight mb-6">
              Trois disciplines, une seule vision.
            </h2>
            <p className="text-lg text-gray-400 max-w-3xl leading-relaxed">
              Je ne suis pas un généraliste de bureau. Je suis un artisan qui a
              passé deux décennies à expérimenter, casser, reconstruire —
              d&apos;abord avec des caméras, puis avec du code, et aujourd&apos;hui
              avec des modèles d&apos;intelligence artificielle. Chaque discipline
              nourrit les deux autres.
            </p>
          </div>
        </SectionReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-32">
          {disciplines.map((disc, i) => (
            <SectionReveal key={disc.title} delay={i * 0.15}>
              <div className="bg-[#111111] border border-white/5 rounded-2xl p-8 hover:border-blue-500/20 transition-colors duration-500 group">
                <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-400 mb-6 group-hover:bg-blue-500/20 transition-colors group-hover:shadow-[0_0_20px_rgba(0,102,255,0.15)]">
                  {disc.icon}
                </div>
                <span className="text-xs font-mono text-blue-400 mb-2 block">{disc.since}</span>
                <h3 className="text-xl font-bold text-white mb-3">{disc.title}</h3>
                <p className="text-sm text-gray-400 leading-relaxed">{disc.description}</p>
              </div>
            </SectionReveal>
          ))}
        </div>

        <SectionReveal>
          <div className="mb-12">
            <span className="text-xs font-mono text-blue-400 tracking-[0.3em] uppercase mb-4 block">
              Plus de 20 ans, 5 chapitres
            </span>
            <h3 className="text-2xl font-bold text-white">Parcours</h3>
          </div>
        </SectionReveal>

        <div ref={timelineRef} className="max-w-2xl">
          {timeline.map((item, i) => (
            <TimelineItem key={item.year} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
