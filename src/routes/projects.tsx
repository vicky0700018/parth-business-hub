import { createFileRoute } from "@tanstack/react-router";
import { CalendarDays, MapPin, Building2 } from "lucide-react";
import { Badge } from "@/components/erp/ui";
import { CtaBand, IMG, PageHero, Section, SectionHeading, SiteLayout } from "@/components/site/layout";
import { SmartImage } from "@/components/site/media";
import { fmtDate } from "@/lib/erp/format";
import { pageMeta } from "@/lib/seo";
import { useStore } from "@/lib/erp/store";
import { PROJECT_STATUSES } from "@/lib/erp/types";

export const Route = createFileRoute("/projects")({
  head: () => pageMeta("Projects", "Electrical infrastructure projects by Parth and Multiservices LLP for MSEDCL across Osmanabad district: Farm DP, feeder and LT line works."),
  component: Projects,
});

const PHOTOS = [IMG.farmDp, IMG.project, IMG.fieldwork, IMG.transformer, IMG.substation, IMG.hero];

function Projects() {
  const { data } = useStore();
  const list = data.projects.filter((p) => p.status !== "Cancelled");
  return (
    <SiteLayout>
      <PageHero eyebrow="Projects" title="Electrical works across Osmanabad district" text="A selection of MSEDCL projects the company has completed or is executing. The list comes straight from the project module of the software." image={IMG.farmDp} />
      <Section>
        <div className="flex flex-wrap gap-3">
          {PROJECT_STATUSES.filter((s) => s !== "Cancelled").map((s) => (
            <div key={s} className="rounded-xl border bg-card px-4 py-3 shadow-card">
              <span className="font-display text-xl font-extrabold text-navy">{list.filter((p) => p.status === s).length}</span>
              <span className="ml-2 text-sm text-muted-foreground">{s}</span>
            </div>
          ))}
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {list.map((p, i) => (
            <article key={p.id} className="group flex flex-col overflow-hidden rounded-2xl border bg-card shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-elegant">
              <div className="relative">
                <SmartImage src={PHOTOS[i % PHOTOS.length] ?? IMG.project} alt={`Site photograph for ${p.name}`} className="aspect-16/10 transition-transform duration-500 group-hover:scale-105" />
                <div className="absolute left-3 top-3 rounded-full bg-card px-1 py-0.5 shadow-card"><Badge>{p.status}</Badge></div>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <p className="text-xs font-semibold text-primary">{p.id}</p>
                <h2 className="mt-1 text-lg font-bold leading-snug text-navy">{p.name}</h2>
                <p className="mt-2 flex-1 text-sm text-muted-foreground">{p.description}</p>
                <ul className="mt-4 space-y-1.5 border-t pt-4 text-sm text-foreground">
                  <li className="flex gap-2"><Building2 className="mt-0.5 size-4 shrink-0 text-muted-foreground" />{p.client}</li>
                  <li className="flex gap-2"><MapPin className="mt-0.5 size-4 shrink-0 text-muted-foreground" />{p.location}</li>
                  <li className="flex gap-2"><CalendarDays className="mt-0.5 size-4 shrink-0 text-muted-foreground" />{fmtDate(p.startDate)} to {fmtDate(p.actualDate || p.expectedDate)}</li>
                </ul>
              </div>
            </article>
          ))}
        </div>
        {list.length === 0 ? <SectionHeading center eyebrow="Projects" title="No projects to show yet" text="Projects added in the admin panel appear here." /> : null}
      </Section>
      <CtaBand />
    </SiteLayout>
  );
}
