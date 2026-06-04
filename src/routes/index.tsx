import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  Activity,
  Upload,
  Cpu,
  Search,
  UserCheck,
  FileText,
  ShieldCheck,
  Cloud,
  Code2,
  Zap,
  Database,
  Sparkles,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import heroImg from "@/assets/hero-dashboard.jpg";
import neuralBg from "@/assets/neural-bg.jpg";
import chestImg from "@/assets/disease-chest.jpg";
import brainImg from "@/assets/disease-brain.jpg";
import ctImg from "@/assets/disease-ct.jpg";
import boneImg from "@/assets/disease-bone.jpg";
import { Particles } from "@/components/Particles";
import { Section, Eyebrow, Counter, fadeUp } from "@/components/site/shared";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "DecXpert AI - Medical Imaging AI for Radiology & Diagnostics" },
      {
        name: "description",
        content:
          "DecXpert AI delivers advanced AI for chest X-ray, CT, MRI, and musculoskeletal imaging - faster, more accurate diagnostics for healthcare providers.",
      },
      { property: "og:title", content: "DecXpert AI - Medical Imaging AI" },
      {
        property: "og:description",
        content: "AI-powered disease detection and clinical decision support for radiologists.",
      },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Landing,
});

function Hero() {
  return (
    <section className="relative overflow-hidden pb-20 pt-40 md:pt-48">
      <div className="absolute inset-0 -z-10" style={{ background: "var(--gradient-hero)" }} />
      <div className="absolute inset-0 -z-10 bg-grid opacity-40 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />
      <img
        src={neuralBg}
        alt=""
        aria-hidden
        className="absolute inset-0 -z-20 size-full object-cover opacity-30"
      />
      <Particles count={50} />
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-6 lg:grid-cols-12">
        <motion.div initial="hidden" animate="show" variants={fadeUp} className="lg:col-span-6">
          <Eyebrow>Medical AI Platform</Eyebrow>
          <h1 className="mt-6 font-display text-5xl font-bold leading-[1.05] md:text-6xl lg:text-7xl">
            Transforming <span className="text-gradient">Medical Imaging</span> with Artificial
            Intelligence
          </h1>
          <p className="mt-6 max-w-xl text-lg text-muted-foreground">
            Advanced AI solutions for radiology, diagnostics, and clinical decision support that
            improve healthcare outcomes.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              to="/contact"
              className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-glow to-cyan-glow px-6 py-3 text-sm font-semibold text-background glow transition-transform hover:scale-[1.03]"
            >
              Request Demo{" "}
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link
              to="/products"
              className="inline-flex items-center gap-2 rounded-xl glass px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-white/5"
            >
              Explore Products
            </Link>
          </div>
          <div className="mt-10 flex flex-wrap gap-6 text-sm text-muted-foreground">
            {["HIPAA-ready", "DICOM Compatible", "FDA-aligned process"].map((x) => (
              <div key={x} className="flex items-center gap-2">
                <CheckCircle2 className="size-4 text-cyan-glow" />
                {x}
              </div>
            ))}
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative lg:col-span-6"
        >
          <div className="relative animate-float">
            <div className="absolute -inset-6 rounded-3xl bg-gradient-to-br from-blue-glow/30 to-cyan-glow/30 blur-3xl" />
            <div className="relative overflow-hidden rounded-2xl glass-strong shadow-[var(--shadow-card)]">
              <img
                src={heroImg}
                alt="DecXpert AI medical imaging dashboard"
                width={1280}
                height={1024}
                className="w-full"
              />
            </div>
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute -left-6 top-10 hidden rounded-xl glass-strong p-4 md:block"
            >
              <div className="text-xs text-muted-foreground">Confidence</div>
              <div className="mt-1 font-display text-2xl font-semibold text-cyan-glow">98.4%</div>
            </motion.div>
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 4.5, repeat: Infinity }}
              className="absolute -right-4 bottom-10 hidden rounded-xl glass-strong p-4 md:block"
            >
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <Activity className="size-3" /> Inference
              </div>
              <div className="mt-1 font-display text-2xl font-semibold">0.8s</div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Trust() {
  const stats = [
    { v: 1, suffix: "M+", label: "Medical Images Processed" },
    { v: 50, suffix: "+", label: "Healthcare Partners" },
    { v: 99.9, suffix: "%", label: "Platform Uptime" },
    { v: 3, suffix: "s", label: "Avg AI Result Time" },
  ];
  return (
    <Section className="!py-16">
      <div className="rounded-3xl glass p-8 md:p-12">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <div className="font-display text-4xl font-bold text-gradient md:text-5xl">
                {s.v % 1 === 0 ? (
                  <Counter to={s.v} suffix={s.suffix} />
                ) : (
                  <>
                    <span>{s.v}</span>
                    {s.suffix}
                  </>
                )}
              </div>
              <div className="mt-2 text-sm text-muted-foreground">{s.label}</div>
            </div>
          ))}
        </div>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-x-12 gap-y-4 opacity-60">
          {["MedCore", "RadioNet", "HealthLink", "BioScan", "NovaCare", "PulseDx"].map((l) => (
            <span
              key={l}
              className="font-display text-xl font-semibold tracking-wide text-muted-foreground"
            >
              {l}
            </span>
          ))}
        </div>
      </div>
    </Section>
  );
}

const steps = [
  {
    icon: Upload,
    title: "Upload Medical Scan",
    desc: "DICOM, JPEG, PNG via PACS, API, or drag-and-drop.",
  },
  { icon: Cpu, title: "AI Processing", desc: "Deep learning models analyze the study in seconds." },
  {
    icon: Search,
    title: "Disease Detection",
    desc: "Findings, localizations, and confidence scores generated.",
  },
  {
    icon: UserCheck,
    title: "Radiologist Review",
    desc: "Augmented worklist with AI-assisted prioritization.",
  },
  {
    icon: FileText,
    title: "Clinical Report",
    desc: "Structured report delivered into your reporting system.",
  },
];
function How() {
  return (
    <Section>
      <div className="mb-14 max-w-2xl">
        <Eyebrow>How it works</Eyebrow>
        <h2 className="mt-5 text-4xl font-bold md:text-5xl">
          From scan to clinical report in seconds
        </h2>
      </div>
      <div className="relative grid grid-cols-1 gap-6 md:grid-cols-5">
        <div className="pointer-events-none absolute left-0 right-0 top-10 hidden h-px bg-gradient-to-r from-transparent via-cyan-glow/40 to-transparent md:block" />
        {steps.map((s, i) => (
          <motion.div
            key={s.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="relative rounded-2xl glass p-6"
          >
            <div className="grid size-12 place-items-center rounded-full bg-gradient-to-br from-blue-glow to-cyan-glow text-background glow">
              <s.icon className="size-5" />
            </div>
            <div className="mt-4 text-xs font-semibold uppercase tracking-wider text-cyan-glow">
              Step {i + 1}
            </div>
            <h3 className="mt-1 text-lg font-semibold">{s.title}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{s.desc}</p>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

const diseases = [
  {
    name: "Tuberculosis",
    confidence: 97,
    img: chestImg,
    blurb: "Active TB pattern detected in upper lobes.",
  },
  {
    name: "Pneumonia",
    confidence: 95,
    img: chestImg,
    blurb: "Consolidation suggestive of pneumonia.",
  },
  { name: "COPD", confidence: 92, img: ctImg, blurb: "Hyperinflation and air trapping noted." },
  {
    name: "Lung Cancer",
    confidence: 96,
    img: ctImg,
    blurb: "Suspicious nodule with spiculated margins.",
  },
  { name: "ILD", confidence: 93, img: ctImg, blurb: "Reticular pattern consistent with ILD." },
  {
    name: "Pneumothorax",
    confidence: 98,
    img: chestImg,
    blurb: "Right-side apical pneumothorax detected.",
  },
  {
    name: "Fractures",
    confidence: 96,
    img: boneImg,
    blurb: "Mid-shaft displaced fracture identified.",
  },
  {
    name: "Brain Lesions",
    confidence: 94,
    img: brainImg,
    blurb: "Hyperintense lesion in occipital region.",
  },
];
function Diseases() {
  return (
    <Section>
      <div className="mb-14 max-w-2xl">
        <Eyebrow>Detection Showcase</Eyebrow>
        <h2 className="mt-5 text-4xl font-bold md:text-5xl">
          10+ detectable conditions, validated for clinical use
        </h2>
      </div>
      <div className="grid grid-cols-2 gap-5 md:grid-cols-4">
        {diseases.map((d) => (
          <div key={d.name} className="group relative overflow-hidden rounded-2xl glass">
            <div className="relative aspect-square overflow-hidden">
              <img
                src={d.img}
                alt={d.name}
                loading="lazy"
                className="size-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
              <div className="absolute inset-0 bg-cyan-glow/0 mix-blend-overlay transition-all group-hover:bg-cyan-glow/20" />
              <div className="absolute right-3 top-3 rounded-full glass-strong px-2.5 py-1 text-xs font-semibold text-cyan-glow">
                {d.confidence}%
              </div>
            </div>
            <div className="absolute inset-x-0 bottom-0 p-4">
              <div className="font-semibold">{d.name}</div>
              <div className="mt-1 max-h-0 overflow-hidden text-xs text-muted-foreground transition-all duration-500 group-hover:max-h-20">
                {d.blurb}
              </div>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}

const features = [
  {
    icon: Sparkles,
    title: "AI-Powered Analysis",
    desc: "Advanced deep learning trained on millions of studies.",
  },
  {
    icon: Database,
    title: "DICOM Compatible",
    desc: "Drop-in integration with existing PACS and RIS systems.",
  },
  {
    icon: Cloud,
    title: "Cloud and On-Premise",
    desc: "Flexible deployment models for any IT environment.",
  },
  {
    icon: Code2,
    title: "API Integration",
    desc: "Modern REST and FHIR APIs with developer-first docs.",
  },
  {
    icon: ShieldCheck,
    title: "Secure and Compliant",
    desc: "HIPAA-ready architecture with end-to-end encryption.",
  },
  {
    icon: Zap,
    title: "Fast Processing",
    desc: "Sub-second inference for time-critical workflows.",
  },
];
function Features() {
  return (
    <Section>
      <div className="mb-14 max-w-2xl">
        <Eyebrow>Platform</Eyebrow>
        <h2 className="mt-5 text-4xl font-bold md:text-5xl">Built for clinical scale</h2>
      </div>
      <div className="grid grid-cols-1 gap-px overflow-hidden rounded-3xl bg-white/[0.06] md:grid-cols-2 lg:grid-cols-3">
        {features.map((f) => (
          <div key={f.title} className="bg-background/80 p-8 transition-colors hover:bg-background">
            <div className="grid size-12 place-items-center rounded-xl bg-gradient-to-br from-blue-glow/20 to-cyan-glow/20 ring-1 ring-white/10">
              <f.icon className="size-5 text-cyan-glow" />
            </div>
            <h3 className="mt-5 text-lg font-semibold">{f.title}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{f.desc}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}

function CTA() {
  return (
    <Section>
      <div className="relative overflow-hidden rounded-3xl p-10 text-center md:p-20">
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-blue-glow/30 via-background to-cyan-glow/30" />
        <div className="absolute inset-0 -z-10 bg-grid opacity-40" />
        <Particles count={30} />
        <h2 className="mx-auto max-w-3xl text-4xl font-bold md:text-6xl">
          Bring <span className="text-gradient">AI-Powered Diagnostics</span> to Your Organization
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-muted-foreground">
          Talk to our team about deploying DecXpert AI in your hospital, diagnostic center, or
          screening program.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            to="/contact"
            className="rounded-xl bg-gradient-to-r from-blue-glow to-cyan-glow px-6 py-3 text-sm font-semibold text-background glow transition-transform hover:scale-[1.03]"
          >
            Schedule Demo
          </Link>
          <Link to="/contact" className="rounded-xl glass px-6 py-3 text-sm font-semibold">
            Contact Sales
          </Link>
        </div>
      </div>
    </Section>
  );
}

const quotes = [
  {
    quote:
      "DecXpert has cut our chest X-ray turnaround dramatically. Critical findings reach the right radiologist first - every shift.",
    name: "Dr. Anjali Mehta",
    role: "Lead Radiologist, Metro Imaging",
  },
  {
    quote:
      "Integration into our PACS took days, not months. It now feels like a second pair of eyes on every study.",
    name: "Rahul Verma",
    role: "Imaging Director, City Hospital Network",
  },
  {
    quote:
      "For a teleradiology operation at our scale, AI-driven triage is no longer optional. DecXpert sets the bar.",
    name: "Dr. Sara Khan",
    role: "CEO, NorthStar Teleradiology",
  },
];
function Testimonials() {
  return (
    <Section>
      <div className="mb-14 max-w-2xl">
        <Eyebrow>Voices from the field</Eyebrow>
        <h2 className="mt-5 text-4xl font-bold md:text-5xl">
          Trusted by radiologists and imaging leaders
        </h2>
      </div>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {quotes.map((q, i) => (
          <motion.figure
            key={q.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="flex h-full flex-col rounded-2xl glass p-8"
          >
            <div className="text-3xl leading-none text-cyan-glow">"</div>
            <blockquote className="mt-2 text-base leading-relaxed text-foreground/90">
              {q.quote}
            </blockquote>
            <figcaption className="mt-6 border-t border-foreground/10 pt-4">
              <div className="font-semibold">{q.name}</div>
              <div className="text-sm text-muted-foreground">{q.role}</div>
            </figcaption>
          </motion.figure>
        ))}
      </div>
    </Section>
  );
}

function Landing() {
  return (
    <main>
      <Hero />
      <Trust />
      <How />
      <Diseases />
      <Features />
      <Testimonials />
      <CTA />
    </main>
  );
}
