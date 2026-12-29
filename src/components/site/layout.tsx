import { useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Lock, Mail, MapPin, Menu, Phone, X } from "lucide-react";
import { useStore } from "@/lib/erp/store";
import { cn } from "@/lib/utils";
import { IMG, Logo, SmartImage } from "./media";

const NAV = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About Company" },
  { to: "/services", label: "Services" },
  { to: "/features", label: "Software Features" },
  { to: "/projects", label: "Projects" },
  { to: "/contact", label: "Contact" },
] as const;

const MODULES = [
  "Inventory Management", "Purchase Management", "Supplier Management", "Stock Management",
  "Projects & Service History", "Accounts", "Profit & Loss", "Reports & Analytics",
];

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
    </svg>
  );
}
function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M12.04 2a9.9 9.9 0 0 0-8.4 15.1L2 22l5.05-1.6A9.9 9.9 0 1 0 12.04 2Zm0 1.8a8.1 8.1 0 1 1-4.2 15.03l-.3-.18-2.95.93.96-2.86-.2-.31A8.1 8.1 0 0 1 12.04 3.8Zm-3.3 3.9c-.17 0-.45.06-.69.32-.24.26-.9.88-.9 2.15 0 1.27.92 2.5 1.05 2.67.13.17 1.8 2.86 4.44 3.9 2.2.86 2.64.69 3.12.65.48-.05 1.54-.63 1.76-1.24.22-.6.22-1.12.15-1.23-.06-.11-.24-.17-.5-.3-.26-.13-1.54-.76-1.78-.85-.24-.09-.41-.13-.59.13-.17.26-.67.85-.82 1.02-.15.17-.3.2-.56.07-.26-.13-1.1-.4-2.1-1.3-.77-.69-1.3-1.54-1.45-1.8-.15-.26-.02-.4.11-.53.12-.12.26-.3.39-.45.13-.15.17-.26.26-.43.09-.17.04-.32-.02-.45-.07-.13-.58-1.43-.8-1.95-.2-.5-.42-.44-.58-.45l-.49-.03Z" />
    </svg>
  );
}

export function contactLinks(c: { phone: string; whatsapp: string; instagram: string }) {
  return {
    call: `tel:${c.phone.replace(/[^0-9+]/g, "")}`,
    whatsapp: `https://wa.me/${c.whatsapp.replace(/[^0-9]/g, "")}`,
    instagram: c.instagram,
  };
}

function FloatingButtons() {
  const { data } = useStore();
  const links = contactLinks(data.company);
  const base =
    "group relative grid size-12 place-items-center rounded-full text-primary-foreground shadow-elegant transition-all duration-300 hover:-translate-y-1 hover:scale-110 sm:size-14";
  const tip =
    "pointer-events-none absolute right-full mr-3 hidden whitespace-nowrap rounded-md bg-navy px-2 py-1 text-xs font-semibold text-navy-foreground opacity-0 transition-opacity group-hover:opacity-100 sm:block";
  return (
    <div className="fixed bottom-4 right-4 z-40 flex flex-col gap-3 sm:bottom-6 sm:right-6 print:hidden">
      <a href={links.instagram} target="_blank" rel="noopener noreferrer" aria-label="Open our Instagram profile" className={cn(base, "bg-linear-to-tr from-orange via-destructive to-chart-4")}>
        <InstagramIcon className="size-6" />
        <span className={tip}>Instagram</span>
      </a>
      <a href={links.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="Chat with us on WhatsApp" className={cn(base, "bg-success")}>
        <WhatsAppIcon className="size-7" />
        <span className={tip}>WhatsApp</span>
      </a>
      <a href={links.call} aria-label="Call us" className={cn(base, "bg-primary")}>
        <Phone className="size-6" />
        <span className={tip}>Call now</span>
      </a>
    </div>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  const { data } = useStore();
  return (
    <header className="sticky top-0 z-30 border-b bg-card/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:h-18">
        <Link to="/" className="flex min-w-0 items-center gap-3">
          <Logo />
          <span className="min-w-0 leading-tight">
            <span className="block truncate font-display text-base font-extrabold text-navy sm:text-lg">{data.company.name}</span>
            <span className="hidden truncate text-[11px] font-medium uppercase tracking-wider text-muted-foreground sm:block">Electrical Infrastructure · Osmanabad</span>
          </span>
        </Link>
        <nav className="hidden items-center gap-1 xl:flex" aria-label="Main">
          {NAV.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              activeOptions={{ exact: true }}
              className="rounded-lg px-3 py-2 text-sm font-semibold text-muted-foreground transition-colors hover:bg-accent hover:text-navy"
              activeProps={{ className: "bg-primary/10 text-primary" }}
            >
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Link to="/login" className="hidden h-10 items-center gap-2 rounded-lg bg-navy px-4 text-sm font-semibold text-navy-foreground transition-colors hover:bg-navy-deep sm:inline-flex">
            <Lock className="size-4" /> Admin Login
          </Link>
          <button type="button" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)} className="grid size-10 place-items-center rounded-lg border text-navy xl:hidden">
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>
      {open ? (
        <nav className="border-t bg-card px-4 py-3 xl:hidden" aria-label="Mobile">
          {NAV.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              activeOptions={{ exact: true }}
              onClick={() => setOpen(false)}
              className="block rounded-lg px-3 py-2.5 text-sm font-semibold text-muted-foreground"
              activeProps={{ className: "bg-primary/10 text-primary" }}
            >
              {n.label}
            </Link>
          ))}
          <Link to="/login" onClick={() => setOpen(false)} className="mt-2 flex h-11 items-center justify-center gap-2 rounded-lg bg-navy text-sm font-semibold text-navy-foreground">
            <Lock className="size-4" /> Admin Login
          </Link>
        </nav>
      ) : null}
    </header>
  );
}

function Footer() {
  const { data } = useStore();
  const c = data.company;
  const links = contactLinks(c);
  return (
    <footer className="bg-gradient-navy text-navy-foreground">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div>
          <div className="flex items-center gap-3">
            <Logo />
            <span className="font-display text-lg font-extrabold">{c.name}</span>
          </div>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-navy-foreground/70">
            Founded by {c.founder}, we execute electrical infrastructure works for Maharashtra Mahavitaran (MSEDCL) and
            run our materials, purchases, projects and accounts on one management system.
          </p>
          <div className="mt-5 flex gap-2">
            <a href={links.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="grid size-10 place-items-center rounded-full bg-navy-foreground/10 transition-colors hover:bg-orange hover:text-orange-foreground"><InstagramIcon className="size-5" /></a>
            <a href={links.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="grid size-10 place-items-center rounded-full bg-navy-foreground/10 transition-colors hover:bg-success"><WhatsAppIcon className="size-5" /></a>
            <a href={links.call} aria-label="Call" className="grid size-10 place-items-center rounded-full bg-navy-foreground/10 transition-colors hover:bg-primary"><Phone className="size-5" /></a>
          </div>
        </div>
        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-orange">Quick Links</h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {NAV.map((n) => (
              <li key={n.to}><Link to={n.to} className="text-navy-foreground/75 transition-colors hover:text-navy-foreground">{n.label}</Link></li>
            ))}
            <li><Link to="/login" className="inline-flex items-center gap-1.5 font-semibold text-orange hover:underline"><Lock className="size-3.5" /> Admin Login</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-orange">Software Modules</h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {MODULES.map((m) => (
              <li key={m}><Link to="/features" className="text-navy-foreground/75 transition-colors hover:text-navy-foreground">{m}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-orange">Contact Information</h3>
          <ul className="mt-4 space-y-3 text-sm text-navy-foreground/80">
            <li className="flex gap-3"><MapPin className="mt-0.5 size-4 shrink-0 text-orange" /><span>{c.address}</span></li>
            <li className="flex gap-3"><Phone className="mt-0.5 size-4 shrink-0 text-orange" /><a href={links.call} className="hover:text-navy-foreground">{c.phone}</a></li>
            <li className="flex gap-3"><Mail className="mt-0.5 size-4 shrink-0 text-orange" /><a href={`mailto:${c.email}`} className="break-all hover:text-navy-foreground">{c.email}</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-navy-foreground/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-5 text-xs text-navy-foreground/65 sm:px-6 md:flex-row">
          <p>© 2026 {c.name}. All rights reserved.</p>
          <p className="font-medium text-navy-foreground/85">Designed and development by SOSynch Ai Tech</p>
          <Link to="/login" className="font-semibold text-orange hover:underline">Admin Login</Link>
        </div>
      </div>
    </footer>
  );
}

export function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
      <FloatingButtons />
    </div>
  );
}

/* ---------- shared public-page pieces ---------- */
export function PageHero({ eyebrow, title, text, image }: { eyebrow: string; title: string; text: string; image: string }) {
  return (
    <section className="relative isolate overflow-hidden bg-navy text-navy-foreground">
      <SmartImage src={image} alt="" priority className="absolute inset-0 -z-20 size-full" />
      <div className="absolute inset-0 -z-10 bg-gradient-hero" />
      <div className="absolute inset-0 -z-10 bg-grid" />
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24">
        <p className="animate-rise text-xs font-bold uppercase tracking-[0.2em] text-orange">{eyebrow}</p>
        <h1 className="mt-3 max-w-3xl animate-rise text-3xl font-extrabold leading-tight sm:text-5xl">{title}</h1>
        <p className="mt-4 max-w-2xl animate-rise text-base text-navy-foreground/80 sm:text-lg">{text}</p>
      </div>
    </section>
  );
}

export function Section({ children, className, tone = "plain" }: { children: ReactNode; className?: string; tone?: "plain" | "white" | "navy" }) {
  return (
    <section className={cn(tone === "white" && "bg-card", tone === "navy" && "bg-gradient-navy text-navy-foreground", className)}>
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-20">{children}</div>
    </section>
  );
}

export function SectionHeading({ eyebrow, title, text, center = false, light = false }: { eyebrow: string; title: string; text?: string; center?: boolean; light?: boolean }) {
  return (
    <div className={cn("max-w-3xl", center && "mx-auto text-center")}>
      <p className={cn("text-xs font-bold uppercase tracking-[0.2em]", light ? "text-orange" : "text-primary")}>{eyebrow}</p>
      <h2 className={cn("mt-2 text-2xl font-extrabold sm:text-4xl", light ? "text-navy-foreground" : "text-navy")}>{title}</h2>
      {text ? <p className={cn("mt-3 text-base leading-relaxed", light ? "text-navy-foreground/75" : "text-muted-foreground")}>{text}</p> : null}
    </div>
  );
}

export function FeatureCard({ icon: Icon, title, text, points }: { icon: React.ComponentType<{ className?: string }>; title: string; text: string; points?: string[] }) {
  return (
    <div className="group h-full rounded-2xl border bg-card p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-elegant">
      <span className="grid size-12 place-items-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-gradient-electric group-hover:text-primary-foreground">
        <Icon className="size-6" />
      </span>
      <h3 className="mt-4 text-lg font-bold text-navy">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
      {points ? (
        <ul className="mt-4 space-y-1.5 text-sm text-foreground">
          {points.map((p) => (
            <li key={p} className="flex gap-2"><span className="mt-2 size-1.5 shrink-0 rounded-full bg-orange" />{p}</li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}

export function CtaBand() {
  return (
    <Section tone="navy">
      <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-extrabold sm:text-3xl">See the management software in action</h2>
          <p className="mt-2 text-navy-foreground/75">Sign in with the demo credentials and explore inventory, purchases, projects, accounts and reports with realistic data.</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link to="/login" className="inline-flex h-12 items-center gap-2 rounded-lg bg-orange px-6 font-semibold text-orange-foreground transition-all hover:brightness-105">Explore Software Demo <ArrowRight className="size-4" /></Link>
          <Link to="/contact" className="inline-flex h-12 items-center rounded-lg border border-navy-foreground/30 px-6 font-semibold transition-colors hover:bg-navy-foreground/10">Contact Us</Link>
        </div>
      </div>
    </Section>
  );
}

export { IMG };
