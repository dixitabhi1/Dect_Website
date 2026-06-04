import { createFileRoute, Link } from "@tanstack/react-router";
import { FileCheck2, ShieldCheck, BookOpen, FlaskConical, ArrowRight } from "lucide-react";
import { Section, PageHero, Eyebrow, Counter } from "@/components/site/shared";

export const Route = createFileRoute("/evidence")({
  head: () => ({
    meta: [
      { title: "Evidence - Clinical Validation & Regulatory | DecXpert AI" },
      {
        name: "description",
        content:
          "Peer-reviewed publications, multi-site clinical validation, regulatory pathways, and case studies behind DecXpert AI.",
      },
      { property: "og:title", content: "Evidence - DecXpert AI" },
      { property: "og:description", content: "Clinical-grade evidence and regulatory readiness." },
    ],
    links: [{ rel: "canonical", href: "/evidence" }],
  }),
  component: EvidencePage,
});

const pillars = [
  {
    icon: FileCheck2,
    title: "Clinical Validation",
    desc: "Prospective and retrospective studies across diverse hospital sites, scanners, and patient demographics.",
  },
  {
    icon: ShieldCheck,
    title: "Regulatory Pathways",
    desc: "CE-marked products with FDA submissions in active progress and quality systems aligned to ISO 13485.",
  },
  {
    icon: BookOpen,
    title: "Research Publications",
    desc: "Peer-reviewed papers in leading radiology and informatics journals describing model performance and impact.",
  },
  {
    icon: FlaskConical,
    title: "Case Studies",
    desc: "Real-world deployments documenting workflow gains, turnaround reductions, and diagnostic uplift.",
  },
];

const metrics = [
  { v: 1000, suffix: "+", label: "Care sites supported" },
  { v: 3500, suffix: "+", label: "Clinicians using DecXpert" },
  { v: 40, suffix: "+", label: "Countries deployed" },
  { v: 90, suffix: "s", label: "Avg report turnaround" },
];

function EvidencePage() {
  return (
    <main>
      <PageHero
        eyebrow="Evidence"
        title={
          <>
            Built on <span className="text-gradient">clinical-grade</span> evidence
          </>
        }
        subtitle="Every model is validated, monitored, and published - so radiologists, administrators, and regulators can trust what we deploy."
      />
      <Section className="!pt-4">
        <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
          {metrics.map((m) => (
            <div key={m.label} className="rounded-2xl glass p-6 text-center">
              <div className="font-display text-3xl font-bold text-gradient md:text-4xl">
                <Counter to={m.v} suffix={m.suffix} />
              </div>
              <div className="mt-2 text-xs text-muted-foreground md:text-sm">{m.label}</div>
            </div>
          ))}
        </div>
      </Section>
      <Section className="!pt-0">
        <div className="mb-12 max-w-2xl">
          <Eyebrow>Evidence pillars</Eyebrow>
          <h2 className="mt-5 text-4xl font-bold md:text-5xl">Four pillars of clinical trust</h2>
        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {pillars.map((p) => (
            <div
              key={p.title}
              className="group rounded-2xl glass p-8 transition-all hover:-translate-y-1"
            >
              <div className="grid size-12 place-items-center rounded-xl bg-gradient-to-br from-blue-glow/20 to-cyan-glow/20 ring-1 ring-foreground/10">
                <p.icon className="size-5 text-cyan-glow" />
              </div>
              <h3 className="mt-5 text-xl font-semibold">{p.title}</h3>
              <p className="mt-2 text-muted-foreground">{p.desc}</p>
              <Link
                to="/contact"
                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-cyan-glow"
              >
                Request details{" "}
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          ))}
        </div>
      </Section>
    </main>
  );
}
