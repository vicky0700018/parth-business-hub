import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowLeftRight, ArrowRight, BarChart3, Boxes, Cable, CheckCircle2, ClipboardList, FolderKanban, Gauge,
  HardHat, Layers, Mail, MapPin, Phone, Receipt, ShieldCheck, ShoppingCart, TrendingUp, Truck, UtilityPole,
  Wallet, Wrench, Zap,
} from "lucide-react";
import { contactLinks, CtaBand, FeatureCard, IMG, Section, SectionHeading, SiteLayout } from "@/components/site/layout";
import { SmartImage } from "@/components/site/media";
import { inventoryValue, ledger, totalsOf } from "@/lib/erp/calc";
import { inrCompact } from "@/lib/erp/format";
import { pageMeta } from "@/lib/seo";
import { useStore } from "@/lib/erp/store";

export const Route = createFileRoute("/")({
  head: () =>
    pageMeta(
      "Smart Inventory & Business Management for Electrical Infrastructure",
      "Parth and Multiservices LLP, Osmanabad: MSEDCL electrical contractor managing materials, Farm DP equipment, purchases, projects and finances in one software.",
    ),
  component: Home,
});

const ACTIVITIES = [
  { icon: UtilityPole, title: "11kV & LT Line Works", text: "Erection of HT and LT overhead lines, feeder bifurcation and AB cable conversion for MSEDCL." },
  { icon: Zap, title: "Farm DP Installation", text: "Supply, erection and commissioning of farm distribution transformers under HVDS and RDSS schemes." },
  { icon: Cable, title: "Electrical Material Supply", text: "Conductors, cables, insulators, poles, fuses and switchgear procured from approved manufacturers." },
  { icon: Wrench, title: "Repair & Maintenance", text: "Transformer oil filtration, bushing and fuse replacement, earthing and annual maintenance contracts." },
];

const SOLUTIONS = [
  { icon: Boxes, title: "Inventory", text: "Every material with live quantity, minimum level, price and stock value." },
  { icon: ShoppingCart, title: "Purchases", text: "Multi-item invoices with tax, charges and payment tracking that add stock automatically." },
  { icon: Truck, title: "Suppliers", text: "Supplier ledger with total purchases, payments made and outstanding balance." },
  { icon: ArrowLeftRight, title: "Stock Movements", text: "Stock in, stock out, site usage, transfers, damaged and returned material." },
  { icon: FolderKanban, title: "Projects & Services", text: "Budgets, contract value, material issued, expenses, service history and timelines." },
  { icon: Wallet, title: "Accounts", text: "Income, expenses and supplier payments with search, date and category filters." },
  { icon: TrendingUp, title: "Profit & Loss", text: "Overall, monthly, yearly and project-wise profitability from real records." },
  { icon: BarChart3, title: "Reports", text: "Twelve printable reports with date range, project, supplier and category filters." },
];

function Split({ image, alt, eyebrow, title, text, points, flip = false }: { image: string; alt: string; eyebrow: string; title: string; text: string; points: string[]; flip?: boolean }) {
  return (
    <div className="grid items-center gap-10 lg:grid-cols-2">
      <SmartImage src={image} alt={alt} className={`aspect-4/3 rounded-3xl shadow-elegant ${flip ? "lg:order-2" : ""}`} />
      <div>
        <SectionHeading eyebrow={eyebrow} title={title} text={text} />
        <ul className="mt-6 grid gap-3 sm:grid-cols-2">
          {points.map((p) => (
            <li key={p} className="flex gap-2.5 text-sm font-medium text-foreground">
              <CheckCircle2 className="mt-0.5 size-4.5 shrink-0 text-success" />
              {p}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function Home() {
  const { data } = useStore();
  const c = data.company;
  const links = contactLinks(c);
  const t = totalsOf(ledger(data));
  const stats = [
    { label: "Materials tracked", value: String(data.materials.length) },
    { label: "Inventory value", value: inrCompact(inventoryValue(data)) },
    { label: "Projects handled", value: String(data.projects.length) },
    { label: "Active suppliers", value: String(data.suppliers.length) },
    { label: "Purchase invoices", value: String(data.purchases.length) },
    { label: "Revenue recorded", value: inrCompact(t.revenue) },
  ];

  return (
    <SiteLayout>
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-navy text-navy-foreground">
        <SmartImage src={IMG.hero} alt="Distribution transformer and 11kV power lines across farmland at sunset" priority width={1792} height={1008} className="absolute inset-0 -z-20 size-full" />
        <div className="absolute inset-0 -z-10 bg-gradient-hero" />
        <div className="absolute inset-0 -z-10 bg-grid" />
        <div className="mx-auto max-w-7xl px-4 pb-24 pt-20 sm:px-6 sm:pb-32 sm:pt-28 lg:pb-40 lg:pt-36">
          <p className="inline-flex animate-rise items-center gap-2 rounded-full border border-navy-foreground/20 bg-navy-foreground/10 px-3 py-1 text-xs font-semibold backdrop-blur-sm">
            <span className="size-2 rounded-full bg-orange" /> MSEDCL Contractor · Osmanabad, Maharashtra
          </p>
          <h1 className="mt-5 max-w-4xl animate-rise text-4xl font-extrabold leading-[1.08] sm:text-5xl lg:text-6xl">
            Smart Inventory &amp; Business Management for <span className="text-orange">Electrical Infrastructure</span>
          </h1>
          <p className="mt-5 max-w-2xl animate-rise text-base leading-relaxed text-navy-foreground/85 sm:text-lg">
            {c.name} manages electrical materials, Farm DP equipment, purchases, projects and business finances from
            one professional dashboard, so every pole, transformer and rupee is accounted for.
          </p>
          <div className="mt-8 flex animate-rise flex-wrap gap-3">
            <Link to="/login" className="inline-flex h-12 items-center gap-2 rounded-lg bg-orange px-6 font-semibold text-orange-foreground shadow-elegant transition-all hover:-translate-y-0.5 hover:brightness-105">
              Explore Software Demo <ArrowRight className="size-4" />
            </Link>
            <Link to="/contact" className="inline-flex h-12 items-center rounded-lg border border-navy-foreground/40 bg-navy-foreground/5 px-6 font-semibold backdrop-blur-sm transition-colors hover:bg-navy-foreground/15">
              Contact Us
            </Link>
          </div>
        </div>
      </section>

      {/* Stats strip */}
      <div className="relative z-10 mx-auto -mt-14 max-w-7xl px-4 sm:px-6">
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border bg-border shadow-elegant md:grid-cols-3 lg:grid-cols-6">
          {stats.map((s) => (
            <div key={s.label} className="bg-card p-5 text-center">
              <p className="font-display text-2xl font-extrabold text-navy">{s.value}</p>
              <p className="mt-1 text-xs font-medium text-muted-foreground">{s.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* 1. Company introduction */}
      <Section>
        <Split
          image={IMG.transformer}
          alt="Distribution transformer mounted on a double-pole structure"
          eyebrow="Company Introduction"
          title="A trusted electrical contractor for Maharashtra Mahavitaran"
          text={`Founded by ${c.founder} and based in Osmanabad, ${c.name} executes electrical infrastructure projects for MSEDCL: from farm distribution transformers to 11kV feeders, with complete material procurement and site execution.`}
          points={["Registered MSEDCL contractor", "Farm DP and HVDS specialists", "Own material store and procurement", "Experienced line and erection gangs"]}
        />
        <Link to="/about" className="mt-8 inline-flex items-center gap-2 font-semibold text-primary hover:underline">More about the company <ArrowRight className="size-4" /></Link>
      </Section>

      {/* 2. Business activities */}
      <Section tone="white">
        <SectionHeading center eyebrow="Our Business Activities" title="What we do on the ground" text="Electrical infrastructure, material supply and maintenance across Osmanabad district." />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {ACTIVITIES.map((a) => <FeatureCard key={a.title} {...a} />)}
        </div>
      </Section>

      {/* 3. Software solutions */}
      <Section>
        <SectionHeading center eyebrow="Software Management Solutions" title="One system for the whole business" text="Eight connected modules. A purchase updates stock, a site issue updates project cost, and every figure flows into profit and loss." />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SOLUTIONS.map((a) => <FeatureCard key={a.title} {...a} />)}
        </div>
      </Section>

      {/* 4. Inventory */}
      <Section tone="white">
        <Split
          flip
          image={IMG.store}
          alt="Material store with cable drums, insulators and poles"
          eyebrow="Inventory Management Features"
          title="Know exactly what is in the store"
          text="Electrical materials and Farm DP equipment are organised by category with live quantities, minimum levels and stock valuation."
          points={["Add, edit, view and delete materials", "Category and status filters", "Minimum stock and low-stock alerts", "Purchase and issue pricing", "Total stock valuation", "Supplier linked to each material"]}
        />
      </Section>

      {/* 5. Purchase & supplier */}
      <Section>
        <SectionHeading eyebrow="Purchase & Supplier Management" title="From invoice to payment, without a spreadsheet" text="Record supplier invoices with multiple materials, tax and charges. Stock rises automatically and the supplier balance is always current." />
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          <FeatureCard icon={Receipt} title="Purchase invoices" text="Subtotal, tax, additional charges and final amount are calculated as you type." points={["Multiple materials per invoice", "Paid, Partially Paid and Unpaid status", "Automatic stock increase"]} />
          <FeatureCard icon={Truck} title="Supplier ledger" text="Each supplier shows total purchases, amount paid and outstanding balance." points={["Contact and GST details", "Purchase history", "Payment history"]} />
          <FeatureCard icon={Wallet} title="Supplier payments" text="Payments settle the invoice liability and are never counted twice as an expense." points={["Against invoice or on account", "Reference number and remarks", "Over-payment is blocked"]} />
        </div>
      </Section>

      {/* 6. Project & service */}
      <Section tone="white">
        <Split
          image={IMG.project}
          alt="Crew erecting a concrete electricity pole with a tractor crane"
          eyebrow="Project & Service Management"
          title="Every project, from work order to final bill"
          text="Track budget, contract value, material issued to site, expenses, income and service visits with a clear activity timeline for each project."
          points={["Five project statuses", "Material issue history and cost", "Project income and expenses", "Service records with labour cost", "Project-wise profit or loss", "Activity timeline"]}
        />
      </Section>

      {/* 7. Accounts */}
      <Section>
        <SectionHeading eyebrow="Accounts & Financial Management" title="Clear books, honest numbers" text="Income, expenses and supplier payments are kept separate, so profit is calculated correctly." />
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          <FeatureCard icon={TrendingUp} title="Income" text="Project billing, advances, service charges and other income by project." />
          <FeatureCard icon={ClipboardList} title="Expenses" text="Labour, transportation, equipment, maintenance, office and other expenses." />
          <FeatureCard icon={Layers} title="Profit & Loss" text="Revenue minus material, labour, transport and other costs, by month, year and project." />
          <FeatureCard icon={BarChart3} title="Reports" text="Daily, monthly and yearly business reports ready to print." />
        </div>
      </Section>

      {/* 8. Business statistics */}
      <Section tone="navy">
        <SectionHeading light center eyebrow="Business Statistics" title="The demo runs on realistic business data" text="These figures are calculated live from the demo records inside the software." />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { label: "Total revenue", value: inrCompact(t.revenue) },
            { label: "Total expenses", value: inrCompact(t.expenses) },
            { label: "Net profit", value: inrCompact(t.net) },
            { label: "Stock movements", value: String(data.movements.length + data.purchases.reduce((s, p) => s + p.items.length, 0)) },
          ].map((s) => (
            <div key={s.label} className="rounded-2xl border border-navy-foreground/15 bg-navy-foreground/5 p-6 backdrop-blur-sm">
              <p className="font-display text-3xl font-extrabold text-orange">{s.value}</p>
              <p className="mt-1 text-sm text-navy-foreground/75">{s.label}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* 9. Why choose */}
      <Section tone="white">
        <SectionHeading center eyebrow="Why Choose Our Management System" title="Built around how an electrical contractor works" />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <FeatureCard icon={Gauge} title="Everything in one dashboard" text="Stock, purchases, projects and money on a single screen that updates the moment a record changes." />
          <FeatureCard icon={ShieldCheck} title="Stock you can trust" text="Material can never be issued beyond what is available, and edits never deduct stock twice." />
          <FeatureCard icon={HardHat} title="Made for site work" text="Material usage, transfers to site stores, damaged and returned stock are all first-class records." />
          <FeatureCard icon={TrendingUp} title="Real profitability" text="See which project earns and which one is running at a loss, before the final bill." />
          <FeatureCard icon={BarChart3} title="Reports in one click" text="Filter by date, project, supplier or category and print a clean report." />
          <FeatureCard icon={Layers} title="Indian business format" text="Amounts in rupees with lakh and crore grouping, dates in DD-MM-YYYY." />
        </div>
      </Section>

      {/* 10. Contact */}
      <Section>
        <div className="grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:items-center">
          <div>
            <SectionHeading eyebrow="Contact" title="Talk to us about your electrical work" text="Reach the office for project enquiries, material supply or a walkthrough of the software." />
            <ul className="mt-6 space-y-4">
              <li className="flex items-center gap-4"><span className="grid size-11 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary"><MapPin className="size-5" /></span><span className="text-sm font-medium text-foreground">{c.address}</span></li>
              <li className="flex items-center gap-4"><span className="grid size-11 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary"><Phone className="size-5" /></span><a href={links.call} className="text-sm font-medium text-foreground hover:text-primary">{c.phone}</a></li>
              <li className="flex items-center gap-4"><span className="grid size-11 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary"><Mail className="size-5" /></span><a href={`mailto:${c.email}`} className="break-all text-sm font-medium text-foreground hover:text-primary">{c.email}</a></li>
            </ul>
            <Link to="/contact" className="mt-8 inline-flex h-12 items-center gap-2 rounded-lg bg-gradient-electric px-6 font-semibold text-primary-foreground shadow-glow transition-all hover:brightness-110">Send an enquiry <ArrowRight className="size-4" /></Link>
          </div>
          <SmartImage src={IMG.fieldwork} alt="Linemen working on an 11kV pole" className="aspect-4/3 rounded-3xl shadow-elegant" />
        </div>
      </Section>

      <CtaBand />
    </SiteLayout>
  );
}
