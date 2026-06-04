import { Link } from "@tanstack/react-router";
import { Sparkles } from "lucide-react";

export function Footer() {
  const cols = [
    {
      title: "Products",
      links: [
        { label: "Chest AI", to: "/products" as const },
        { label: "CT AI", to: "/products" as const },
        { label: "MRI AI", to: "/products" as const },
        { label: "Musculoskeletal AI", to: "/products" as const },
        { label: "Emergency AI", to: "/products" as const },
      ],
    },
    {
      title: "Solutions",
      links: [
        { label: "Hospitals", to: "/solutions" as const },
        { label: "Diagnostic Centers", to: "/solutions" as const },
        { label: "Teleradiology", to: "/solutions" as const },
        { label: "Government", to: "/solutions" as const },
      ],
    },
    {
      title: "Evidence",
      links: [
        { label: "Clinical Validation", to: "/evidence" as const },
        { label: "Publications", to: "/research" as const },
        { label: "Regulatory", to: "/evidence" as const },
        { label: "Case Studies", to: "/evidence" as const },
      ],
    },
    {
      title: "Resources",
      links: [
        { label: "Whitepapers", to: "/resources" as const },
        { label: "Webinars", to: "/resources" as const },
        { label: "Guides", to: "/resources" as const },
      ],
    },
    {
      title: "Company",
      links: [
        { label: "About", to: "/about" as const },
        { label: "Contact", to: "/contact" as const },
      ],
    },
  ];
  return (
    <footer className="relative border-t border-foreground/10 pt-20">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-10 px-6 md:grid-cols-6">
        <div className="col-span-2 md:col-span-2">
          <div className="flex items-center gap-2">
            <div className="grid size-8 place-items-center rounded-lg bg-gradient-to-br from-blue-glow to-cyan-glow">
              <Sparkles className="size-4 text-background" />
            </div>
            <span className="font-display text-lg font-semibold">
              DecXpert<span className="text-cyan-glow">AI</span>
            </span>
          </div>
          <p className="mt-4 max-w-xs text-sm text-muted-foreground">
            Medical imaging AI for faster, more accurate diagnostics.
          </p>
          <div className="mt-6 flex gap-3">
            {["X", "in", "GH"].map((label, i) => (
              <a
                key={i}
                href="#"
                aria-label="Social link"
                className="grid size-10 place-items-center rounded-lg glass text-xs font-semibold transition-colors hover:text-cyan-glow"
              >
                {label}
              </a>
            ))}
          </div>
        </div>
        {cols.map((c) => (
          <div key={c.title}>
            <div className="text-sm font-semibold">{c.title}</div>
            <ul className="mt-4 space-y-2">
              {c.links.map((i) => (
                <li key={i.label}>
                  <Link to={i.to} className="text-sm text-muted-foreground hover:text-foreground">
                    {i.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="mx-auto mt-16 max-w-7xl border-t border-foreground/10 px-6 py-8">
        <p className="text-xs text-muted-foreground">
          For use by qualified healthcare professionals. DecXpert AI is intended to assist, not
          replace, clinical judgment. Product availability and regulatory status vary by region.
        </p>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-4 text-xs text-muted-foreground">
          <div>&copy; {new Date().getFullYear()} DecXpert AI. All rights reserved.</div>
          <div className="flex gap-5">
            <a href="#" className="hover:text-foreground">
              Privacy
            </a>
            <a href="#" className="hover:text-foreground">
              Terms
            </a>
            <a href="#" className="hover:text-foreground">
              Security
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
