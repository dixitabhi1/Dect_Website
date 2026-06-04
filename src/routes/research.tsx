import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import neuralBg from "@/assets/neural-bg.jpg";
import { Section, Eyebrow, Counter, PageHero } from "@/components/site/shared";

export const Route = createFileRoute("/research")({
  head: () => ({
    meta: [
      { title: "Research & Validation - DecXpert AI" },
      {
        name: "description",
        content:
          "Peer-reviewed research, multi-site clinical validation, and regulatory readiness for DecXpert AI.",
      },
      { property: "og:title", content: "DecXpert AI Research" },
      { property: "og:description", content: "Evidence-based, peer-reviewed medical AI." },
    ],
    links: [{ rel: "canonical", href: "/research" }],
  }),
  component: ResearchPage,
});

const research = [
  {
    year: "2022",
    title: "Clinical Validation",
    desc: "Multi-site validation studies across 12 hospitals.",
  },
  {
    year: "2023",
    title: "Research Publications",
    desc: "Peer-reviewed papers in leading radiology journals.",
  },
  {
    year: "2024",
    title: "AI Performance Benchmarks",
    desc: "State-of-the-art results on public benchmarks.",
  },
  {
    year: "2025",
    title: "Regulatory Readiness",
    desc: "CE-marked products and FDA pathway in progress.",
  },
];

function ResearchPage() {
  const items = [
    { v: 95, suffix: "%+", label: "Detection Accuracy" },
    { v: 10, suffix: "+", label: "Detectable Diseases" },
    { v: 1, suffix: "M+", label: "Images Processed" },
    { v: 2, suffix: "s", label: "Seconds-Level Analysis" },
  ];
  return (
    <main>
      <PageHero
        eyebrow="Research & Validation"
        title={
          <>
            Evidence-based, <span className="text-gradient">peer-reviewed</span>
          </>
        }
        subtitle="Rigorously validated across diverse demographics, equipment vendors, and clinical sites - continuously monitored in production."
      />
      <Section className="!pt-4">
        <div className="relative overflow-hidden rounded-3xl glass-strong p-10 md:p-16">
          <div className="absolute inset-0 -z-10 opacity-50">
            <img src={neuralBg} alt="" aria-hidden className="size-full object-cover" />
          </div>
          <div className="grid grid-cols-2 gap-6">
            {items.map((i) => (
              <div key={i.label} className="rounded-2xl glass p-6">
                <div className="font-display text-4xl font-bold text-gradient md:text-5xl">
                  <Counter to={i.v} suffix={i.suffix} />
                </div>
                <div className="mt-2 text-sm text-muted-foreground">{i.label}</div>
              </div>
            ))}
          </div>
        </div>
      </Section>
      <Section>
        <div className="mb-14 max-w-2xl">
          <Eyebrow>Timeline</Eyebrow>
          <h2 className="mt-5 text-4xl font-bold md:text-5xl">
            A track record of validated progress
          </h2>
        </div>
        <div className="relative">
          <div className="absolute left-4 top-0 h-full w-px bg-gradient-to-b from-cyan-glow/60 to-transparent md:left-1/2" />
          <div className="space-y-10">
            {research.map((r, i) => (
              <motion.div
                key={r.title}
                initial={{ opacity: 0, x: i % 2 ? 30 : -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className={`relative grid grid-cols-1 gap-4 md:grid-cols-2 ${i % 2 ? "md:[&>*:first-child]:order-2" : ""}`}
              >
                <div className={`pl-12 md:pl-0 ${i % 2 ? "md:pl-12" : "md:pr-12 md:text-right"}`}>
                  <div className="text-sm font-semibold text-cyan-glow">{r.year}</div>
                  <h3 className="mt-1 text-2xl font-semibold">{r.title}</h3>
                  <p className="mt-2 text-muted-foreground">{r.desc}</p>
                </div>
                <div />
                <div className="absolute left-2.5 top-2 size-3 rounded-full bg-cyan-glow shadow-[0_0_16px_var(--cyan-glow)] md:left-[calc(50%-6px)]" />
              </motion.div>
            ))}
          </div>
        </div>
      </Section>
    </main>
  );
}
