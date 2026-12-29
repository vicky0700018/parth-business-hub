import { createFileRoute } from "@tanstack/react-router";
import { Award, Eye, HardHat, Handshake, ShieldCheck, Target, Users } from "lucide-react";
import { CtaBand, FeatureCard, IMG, PageHero, Section, SectionHeading, SiteLayout } from "@/components/site/layout";
import { SmartImage } from "@/components/site/media";
import { pageMeta } from "@/lib/seo";
import { useStore } from "@/lib/erp/store";

export const Route = createFileRoute("/about")({
  head: () => pageMeta("About Company", "About Parth and Multiservices LLP, founded by Nanasaheb Patil in Osmanabad: an MSEDCL contractor for electrical infrastructure and Farm DP works."),
  component: About,
});

function About() {
  const { data } = useStore();
  const c = data.company;
  const completed = data.projects.filter((p) => p.status === "Completed").length;
  return (
    <SiteLayout>
      <PageHero eyebrow="About Company" title={c.name} text={`${c.tagline}. Founded by ${c.founder} and based in Osmanabad, Maharashtra.`} image={IMG.substation} />
      <Section>
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Who we are" title="Building the power network that farms and towns rely on" />
            <div className="mt-5 space-y-4 text-base leading-relaxed text-muted-foreground">
              <p>{c.name} works as a contractor for Maharashtra Mahavitaran (MSEDCL). We handle electrical infrastructure projects end to end: survey, material procurement, erection, testing and commissioning.</p>
              <p>Our core work is Farm Distribution Transformer (Farm DP) installation, 11kV and LT line construction, feeder bifurcation, AB cable conversion and transformer maintenance across Osmanabad district.</p>
              <p>To keep that work on time and on budget, the company runs a single management system for inventory, purchases, suppliers, stock movements, projects, accounts and reports.</p>
            </div>
            <dl className="mt-8 grid grid-cols-3 gap-4">
              {[
                [String(data.projects.length), "Projects handled"],
                [String(completed), "Projects completed"],
                [String(data.suppliers.length), "Supplier partners"],
              ].map(([v, l]) => (
                <div key={l} className="rounded-2xl border bg-card p-4 text-center shadow-card">
                  <dd className="font-display text-3xl font-extrabold text-primary">{v}</dd>
                  <dt className="mt-1 text-xs font-medium text-muted-foreground">{l}</dt>
                </div>
              ))}
            </dl>
          </div>
          <SmartImage src={IMG.fieldwork} alt="Linemen fitting an insulator on an 11kV pole" className="aspect-4/3 rounded-3xl shadow-elegant" />
        </div>
      </Section>
      <Section tone="white">
        <div className="grid gap-6 md:grid-cols-3">
          <FeatureCard icon={Users} title={`Founder: ${c.founder}`} text="Leads the company's field execution and MSEDCL coordination, with hands-on involvement in every project from work order to final bill." />
          <FeatureCard icon={Target} title="Our mission" text="Deliver safe, reliable electrical infrastructure to rural Maharashtra on time, with transparent accounting of every material and rupee." />
          <FeatureCard icon={Eye} title="Our vision" text="To be the most dependable electrical contracting partner in Marathwada, run on accurate data rather than guesswork." />
        </div>
      </Section>
      <Section>
        <SectionHeading center eyebrow="Our values" title="How we work" />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <FeatureCard icon={ShieldCheck} title="Safety first" text="Shutdown permits, earthing and protective gear on every site." />
          <FeatureCard icon={Award} title="Quality material" text="Only approved makes and tested equipment go on the line." />
          <FeatureCard icon={Handshake} title="Fair dealing" text="Clear records with suppliers, labour and the department." />
          <FeatureCard icon={HardHat} title="Skilled teams" text="Experienced line gangs and technicians for every type of work." />
        </div>
      </Section>
      <CtaBand />
    </SiteLayout>
  );
}
