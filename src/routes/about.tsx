import { createFileRoute } from "@tanstack/react-router";
import { Star } from "lucide-react";
import { Section, Eyebrow, PageHero } from "@/components/site/shared";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About - DecXpert AI" },
      {
        name: "description",
        content:
          "DecXpert AI is on a mission to make accurate medical imaging diagnostics accessible everywhere.",
      },
      { property: "og:title", content: "About DecXpert AI" },
      {
        property: "og:description",
        content: "Our mission: AI-powered diagnostics, accessible everywhere.",
      },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: AboutPage,
});

const tests = [
  {
    name: "Dr. Aarav Mehta",
    role: "Chief Radiologist, MedCore Hospital",
    quote:
      "DecXpert cut our turnaround time in half while raising confidence in chest X-ray reads.",
    initials: "AM",
  },
  {
    name: "Dr. Sara Lin",
    role: "Director, BioScan Diagnostics",
    quote: "Seamless PACS integration and the most accurate nodule detection we've evaluated.",
    initials: "SL",
  },
  {
    name: "Rohan Verma",
    role: "COO, NovaCare Network",
    quote: "Scaling teleradiology across regions became viable thanks to DecXpert's AI triage.",
    initials: "RV",
  },
];

function AboutPage() {
  return (
    <main>
      <PageHero
        eyebrow="Our Mission"
        title={
          <>
            Making <span className="text-gradient">accurate diagnostics</span> accessible everywhere
          </>
        }
        subtitle="DecXpert AI was founded by clinicians and engineers to bring trustworthy medical AI into every imaging workflow - from leading academic hospitals to rural screening programs."
      />
      <Section className="!pt-4">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {[
            {
              title: "Clinician-led",
              desc: "Built with radiologists at every step - from dataset curation to UI design.",
            },
            {
              title: "Globally validated",
              desc: "Models tested across continents, ethnicities, scanner vendors, and care settings.",
            },
            {
              title: "Responsibly deployed",
              desc: "Transparent performance reports, continuous monitoring, and human-in-the-loop.",
            },
          ].map((c) => (
            <div key={c.title} className="rounded-2xl glass p-8">
              <h3 className="text-xl font-semibold">{c.title}</h3>
              <p className="mt-3 text-muted-foreground">{c.desc}</p>
            </div>
          ))}
        </div>
      </Section>
      <Section>
        <div className="mb-14 max-w-2xl">
          <Eyebrow>Voices from the field</Eyebrow>
          <h2 className="mt-5 text-4xl font-bold md:text-5xl">
            Trusted by clinicians and operators
          </h2>
        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {tests.map((t) => (
            <div key={t.name} className="rounded-2xl glass p-7">
              <div className="flex gap-1 text-cyan-glow">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="size-4 fill-current" />
                ))}
              </div>
              <p className="mt-5 text-foreground/90">"{t.quote}"</p>
              <div className="mt-6 flex items-center gap-3">
                <div className="grid size-11 place-items-center rounded-full bg-gradient-to-br from-blue-glow to-cyan-glow font-semibold text-background">
                  {t.initials}
                </div>
                <div>
                  <div className="text-sm font-semibold">{t.name}</div>
                  <div className="text-xs text-muted-foreground">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Section>
    </main>
  );
}
