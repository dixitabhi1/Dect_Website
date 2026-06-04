import { Link } from "@tanstack/react-router";
import { Sparkles, Menu, X } from "lucide-react";
import { useState } from "react";

export function Header() {
  const [open, setOpen] = useState(false);
  const links = [
    { to: "/products", label: "Products" },
    { to: "/solutions", label: "Solutions" },
    { to: "/evidence", label: "Evidence" },
    { to: "/resources", label: "Resources" },
    { to: "/about", label: "Company" },
    { to: "/contact", label: "Contact" },
  ] as const;
  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="mx-auto mt-4 max-w-7xl px-4 md:px-6">
        <div className="flex items-center justify-between rounded-2xl glass-strong px-4 py-3 md:px-5">
          <Link to="/" className="flex items-center gap-2" onClick={() => setOpen(false)}>
            <div className="relative grid size-8 place-items-center rounded-lg bg-gradient-to-br from-blue-glow to-cyan-glow">
              <Sparkles className="size-4 text-background" />
              <div className="absolute inset-0 rounded-lg blur-md bg-gradient-to-br from-blue-glow to-cyan-glow opacity-50" />
            </div>
            <span className="font-display text-lg font-semibold tracking-tight">
              DecXpert<span className="text-cyan-glow">AI</span>
            </span>
          </Link>
          <nav className="hidden items-center gap-7 lg:flex">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                activeProps={{ className: "text-foreground" }}
              >
                {l.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <Link
              to="/contact"
              className="hidden rounded-lg bg-gradient-to-r from-blue-glow to-cyan-glow px-4 py-2 text-sm font-medium text-background transition-transform hover:scale-[1.03] md:inline-block"
            >
              Book a Demo
            </Link>
            <button
              aria-label="Toggle menu"
              onClick={() => setOpen((o) => !o)}
              className="grid size-9 place-items-center rounded-lg glass lg:hidden"
            >
              {open ? <X className="size-4" /> : <Menu className="size-4" />}
            </button>
          </div>
        </div>
        {open && (
          <div className="mt-2 rounded-2xl glass-strong p-4 lg:hidden">
            <nav className="flex flex-col gap-1">
              {links.map((l) => (
                <Link
                  key={l.to}
                  to={l.to}
                  onClick={() => setOpen(false)}
                  className="rounded-lg px-3 py-2 text-sm text-muted-foreground hover:bg-foreground/5 hover:text-foreground"
                  activeProps={{ className: "text-foreground" }}
                >
                  {l.label}
                </Link>
              ))}
              <Link
                to="/contact"
                onClick={() => setOpen(false)}
                className="mt-2 rounded-lg bg-gradient-to-r from-blue-glow to-cyan-glow px-4 py-2 text-center text-sm font-medium text-background"
              >
                Book a Demo
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
