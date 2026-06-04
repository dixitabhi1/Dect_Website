import { createFileRoute, Link } from "@tanstack/react-router";
import { Hospital, Building2, Globe2, Stethoscope, ArrowRight } from "lucide-react";
import { Section, PageHero } from "@/components/site/shared";

export const Route = createFileRoute("/solutions")({
  head: () => ({
    meta: [
      { title: "Solutions - DecXpert AI for Healthcare Providers" },
      {
        name: "description",
        content:
          "DecXpert AI solutions for hospitals, diagnostic centers, teleradiology providers, and government screening programs.",
      },
      { property: "og:title", content: "DecXpert AI Solutions" },
      { property: "og:description", content: "AI for every healthcare setting." },
    ],
    links: [{ rel: "canonical", href: "/solutions" }],
  }),
  component: SolutionsPage,
});

const solutions = [
  {
    icon: Hospital,
    title: "Hospitals",
    desc: "Improve diagnostic efficiency across departments with AI-augmented worklists, prioritization, and reporting acceleration.",
  },
  {
    icon: Building2,
    title: "Diagnostic Centers",
    desc: "Increase reporting speed and throughput with sub-second AI inference integrated directly into your PACS.",
  },
  {
    icon: Globe2,
    title: "Teleradiology Providers",
    desc: "Scale operations across regions with AI triage that surfaces critical cases first and balances radiologist workload.",
  },
  {
    icon: Stethoscope,
    title: "Government Screening",
    desc: "Enable population-scale disease detection programs with reliable, validated AI for tuberculosis, lung cancer, and more.",
  },
];

function SolutionsPage() {
  return (
    <main>
      <PageHero
        eyebrow="Solutions"
        title={
          <>
            For every <span className="text-gradient">healthcare setting</span>
          </>
        }
        subtitle="Whether you operate a single clinic or a national screening program, DecXpert AI deploys into your workflow."
      />
      <Section className="!pt-4">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {solutions.map((s) => (
            <div
              key={s.title}
              className="group relative overflow-hidden rounded-2xl glass p-8 transition-all hover:-translate-y-1"
            >
              <s.icon className="size-8 text-cyan-glow" />
              <h3 className="mt-5 text-2xl font-semibold">{s.title}</h3>
              <p className="mt-3 text-muted-foreground">{s.desc}</p>
              <Link
                to="/contact"
                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-cyan-glow"
              >
                Talk to sales{" "}
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          ))}
        </div>
      </Section>
    </main>
  );
}
