import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Activity, Brain, Scan, Bone, Siren, CheckCircle2, ArrowRight } from "lucide-react";
import { Section, PageHero, fadeUp } from "@/components/site/shared";

export const Route = createFileRoute("/products")({
  head: () => ({
    meta: [
      { title: "Products - DecXpert AI Medical Imaging Suite" },
      {
        name: "description",
        content:
          "Specialized medical AI for chest X-ray, CT, MRI, musculoskeletal and emergency imaging.",
      },
      { property: "og:title", content: "DecXpert AI Products" },
      { property: "og:description", content: "A medical AI suite built for every modality." },
    ],
    links: [{ rel: "canonical", href: "/products" }],
  }),
  component: ProductsPage,
});

const products = [
  {
    icon: Activity,
    name: "DecXpert Chest AI",
    tag: "X-Ray",
    caps: [
      "Tuberculosis Detection",
      "Pneumonia Detection",
      "COPD Detection",
      "ILD Detection",
      "Pneumothorax Detection",
      "Lung Cancer Screening",
    ],
  },
  {
    icon: Scan,
    name: "DecXpert CT AI",
    tag: "CT",
    caps: [
      "Lung Nodule Detection",
      "Tumor Analysis",
      "CT Chest Interpretation",
      "Disease Quantification",
    ],
  },
  {
    icon: Brain,
    name: "DecXpert MRI AI",
    tag: "MRI",
    caps: [
      "Brain MRI Analysis",
      "Spine MRI Interpretation",
      "Lesion Detection",
      "Tumor Identification",
    ],
  },
  {
    icon: Bone,
    name: "DecXpert Musculoskeletal AI",
    tag: "MSK",
    caps: [
      "Fracture Detection",
      "Bone Abnormality Detection",
      "Joint Assessment",
      "Osteoarthritis Analysis",
    ],
  },
  {
    icon: Siren,
    name: "DecXpert Emergency AI",
    tag: "ER",
    caps: [
      "Critical Case Prioritization",
      "Emergency Alerts",
      "Fast Triage Support",
      "Automated Risk Assessment",
    ],
  },
];

function ProductsPage() {
  return (
    <main>
      <PageHero
        eyebrow="Products"
        title={
          <>
            A suite built for <span className="text-gradient">every modality</span>
          </>
        }
        subtitle="Specialized AI models trained on millions of annotated studies, deployed across modalities and care settings."
      />
      <Section className="!pt-4">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {products.map((p, i) => (
            <motion.div
              key={p.name}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-50px" }}
              variants={fadeUp}
              transition={{ delay: i * 0.06 }}
              className="group relative overflow-hidden rounded-2xl glass p-7 transition-all hover:-translate-y-1 hover:border-cyan-glow/40"
            >
              <div className="absolute -right-12 -top-12 size-40 rounded-full bg-gradient-to-br from-blue-glow/30 to-cyan-glow/20 blur-3xl opacity-60" />
              <div className="relative">
                <div className="flex items-center gap-3">
                  <div className="grid size-11 place-items-center rounded-xl bg-gradient-to-br from-blue-glow/30 to-cyan-glow/30 ring-1 ring-white/10">
                    <p.icon className="size-5 text-cyan-glow" />
                  </div>
                  <span className="rounded-full bg-white/5 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                    {p.tag}
                  </span>
                </div>
                <h3 className="mt-5 text-xl font-semibold">{p.name}</h3>
                <ul className="mt-4 space-y-2">
                  {p.caps.map((c) => (
                    <li key={c} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <CheckCircle2 className="size-3.5 text-cyan-glow/80" /> {c}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
        <div className="mt-16 flex justify-center">
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-glow to-cyan-glow px-6 py-3 text-sm font-semibold text-background glow"
          >
            Request a Demo <ArrowRight className="size-4" />
          </Link>
        </div>
      </Section>
    </main>
  );
}
