import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { Section, PageHero } from "@/components/site/shared";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact - DecXpert AI" },
      {
        name: "description",
        content:
          "Talk to the DecXpert AI team about deploying medical imaging AI in your organization.",
      },
      { property: "og:title", content: "Contact DecXpert AI" },
      { property: "og:description", content: "Schedule a demo or speak with our team." },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [sent, setSent] = useState(false);
  return (
    <main>
      <PageHero
        eyebrow="Get in touch"
        title={
          <>
            Let's bring <span className="text-gradient">AI diagnostics</span> to your team
          </>
        }
        subtitle="Tell us about your organization and we'll set up a personalized demo within 48 hours."
      />
      <Section className="!pt-4">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-5">
          <div className="lg:col-span-2 space-y-6">
            {[
              { icon: Mail, label: "Email", value: "hello@decxpert.ai" },
              { icon: Phone, label: "Phone", value: "+1 (555) 123-4567" },
              { icon: MapPin, label: "Headquarters", value: "San Francisco, CA" },
            ].map((c) => (
              <div key={c.label} className="flex items-start gap-4 rounded-2xl glass p-6">
                <div className="grid size-11 place-items-center rounded-xl bg-gradient-to-br from-blue-glow/30 to-cyan-glow/30">
                  <c.icon className="size-5 text-cyan-glow" />
                </div>
                <div>
                  <div className="text-sm text-muted-foreground">{c.label}</div>
                  <div className="mt-1 font-semibold">{c.value}</div>
                </div>
              </div>
            ))}
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
            }}
            className="lg:col-span-3 rounded-3xl glass-strong p-8 md:p-10 space-y-5"
          >
            {sent ? (
              <div className="text-center py-12">
                <div className="mx-auto grid size-14 place-items-center rounded-full bg-gradient-to-br from-blue-glow to-cyan-glow text-background">
                  <Send className="size-6" />
                </div>
                <h3 className="mt-6 text-2xl font-semibold">Thanks - we'll be in touch.</h3>
                <p className="mt-2 text-muted-foreground">
                  A member of our team will reach out within 48 hours.
                </p>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                  <Field label="Full name" name="name" required />
                  <Field label="Work email" type="email" name="email" required />
                  <Field label="Organization" name="org" />
                  <Field label="Role" name="role" />
                </div>
                <div>
                  <label className="text-sm font-medium">How can we help?</label>
                  <textarea
                    name="message"
                    rows={5}
                    required
                    className="mt-2 w-full rounded-xl border border-white/10 bg-background/60 px-4 py-3 text-sm outline-none focus:border-cyan-glow/60"
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-glow to-cyan-glow px-6 py-3 text-sm font-semibold text-background glow transition-transform hover:scale-[1.01]"
                >
                  Send message <Send className="size-4" />
                </button>
              </>
            )}
          </form>
        </div>
      </Section>
    </main>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className="text-sm font-medium">
        {label}
        {required && <span className="text-cyan-glow"> *</span>}
      </label>
      <input
        name={name}
        type={type}
        required={required}
        className="mt-2 w-full rounded-xl border border-white/10 bg-background/60 px-4 py-3 text-sm outline-none focus:border-cyan-glow/60"
      />
    </div>
  );
}
