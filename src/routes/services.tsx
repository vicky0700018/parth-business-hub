import { createFileRoute } from "@tanstack/react-router";
import { Cable, ClipboardCheck, PackageSearch, ShieldCheck, UtilityPole, Wrench, Zap } from "lucide-react";
import { CtaBand, FeatureCard, IMG, PageHero, Section, SectionHeading, SiteLayout } from "@/components/site/layout";
import { SmartImage } from "@/components/site/media";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/services")({
  head: () => pageMeta("Services", "Electrical infrastructure services: Farm DP installation, 11kV and LT lines, material supply, procurement, project execution and transformer maintenance."),
  component: Services,
});

const SERVICES = [
  { icon: Zap, title: "Farm DP Installation", text: "Complete farm distribution transformer points for agricultural pump connections.", points: ["25, 63 and 100 kVA transformers", "DP structure, earthing and protection", "HVDS and RDSS scheme works"] },
  { icon: UtilityPole, title: "11kV & LT Line Construction", text: "New overhead lines, feeder bifurcation and network strengthening.", points: ["Pole erection and stringing", "AB switches and DO fuses", "Feeder separation"] },
  { icon: Cable, title: "AB Cable Conversion", text: "Conversion of bare LT conductor to aerial bunched cable.", points: ["Lower line losses", "Safer village networks", "Service connection shifting"] },
  { icon: PackageSearch, title: "Material Procurement & Supply", text: "Approved electrical material sourced, inspected and stored for each project.", points: ["Conductors, cables and insulators", "Transformers and accessories", "Poles and fabricated structures"] },
  { icon: ClipboardCheck, title: "Project Execution", text: "Survey, estimation, execution, joint measurement and billing for MSEDCL works.", points: ["Site survey and planning", "Labour and equipment deployment", "Testing and commissioning"] },
  { icon: Wrench, title: "Repair & Maintenance", text: "Keeping transformers and lines healthy through the year.", points: ["Oil filtration and top-up", "Bushing and fuse replacement", "Annual maintenance contracts"] },
];

const STEPS = [
  ["Work order", "We receive the MSEDCL work order and create the project with budget and contract value."],
  ["Procurement", "Material is purchased from approved suppliers and received into the store."],
  ["Execution", "Material is issued to site, gangs erect and string, and every issue is recorded."],
  ["Commissioning", "Testing, charging and joint measurement with the department."],
  ["Billing & service", "Bills are raised, income recorded and defect-liability service visits tracked."],
];

function Services() {
  return (
    <SiteLayout>
      <PageHero eyebrow="Services" title="Electrical infrastructure services for MSEDCL" text="From a single farm transformer to a complete 11kV feeder, with material supply, execution and maintenance under one roof." image={IMG.project} />
      <Section>
        <SectionHeading center eyebrow="What we offer" title="Our services" />
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s) => <FeatureCard key={s.title} {...s} />)}
        </div>
      </Section>
      <Section tone="white">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <SmartImage src={IMG.farmDp} alt="Farm distribution transformer at the edge of a sugarcane field" className="aspect-4/3 rounded-3xl shadow-elegant" />
          <div>
            <SectionHeading eyebrow="Farm DP equipment" title="Reliable power for agricultural pumps" text="We supply and install the full Farm DP package and keep every component in stock." />
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {["Distribution transformers", "Transformer accessories", "DP structures", "Earthing materials", "Electrical protection equipment", "Supporting installation materials"].map((p) => (
                <li key={p} className="flex items-center gap-2.5 rounded-xl border bg-background px-3 py-2.5 text-sm font-medium text-foreground">
                  <ShieldCheck className="size-4 shrink-0 text-success" /> {p}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>
      <Section>
        <SectionHeading center eyebrow="How we work" title="From work order to final bill" />
        <ol className="mt-10 grid gap-4 md:grid-cols-5">
          {STEPS.map(([title, text], i) => (
            <li key={title} className="relative rounded-2xl border bg-card p-5 shadow-card">
              <span className="grid size-9 place-items-center rounded-full bg-gradient-electric text-sm font-bold text-primary-foreground">{i + 1}</span>
              <h3 className="mt-3 font-bold text-navy">{title}</h3>
              <p className="mt-1.5 text-sm text-muted-foreground">{text}</p>
            </li>
          ))}
        </ol>
      </Section>
      <CtaBand />
    </SiteLayout>
  );
}
