import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowLeftRight, BarChart3, Boxes, FolderKanban, LayoutDashboard, Settings, ShoppingCart, TrendingUp, Truck,
  Wallet, Wrench,
} from "lucide-react";
import { CtaBand, FeatureCard, IMG, PageHero, Section, SectionHeading, SiteLayout } from "@/components/site/layout";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/features")({
  head: () => pageMeta("Software Features", "Software modules for inventory, purchases, suppliers, stock movements, projects, service history, accounts, profit and loss, and reports."),
  component: Features,
});

const MODULES = [
  { icon: LayoutDashboard, title: "Dashboard", text: "Ten live summary cards and charts for the whole business.", points: ["Income vs expenses by month", "Low-stock alerts", "Recent transactions and project activity"] },
  { icon: Boxes, title: "Inventory Management", text: "Electrical materials and Farm DP equipment with full records.", points: ["15 material categories", "Minimum level and stock status", "Total stock valuation"] },
  { icon: ShoppingCart, title: "Purchase Management", text: "Supplier invoices with any number of materials.", points: ["Tax and additional charges", "Paid, Partially Paid, Unpaid", "Stock increases automatically"] },
  { icon: Truck, title: "Supplier Management", text: "Contacts, GST details and a running balance per supplier.", points: ["Total purchases and payments", "Outstanding balance", "Purchase and payment history"] },
  { icon: ArrowLeftRight, title: "Stock Management", text: "Every movement of material in and out of the store.", points: ["Stock in, out, usage, transfer", "Damaged and returned stock", "Negative stock is blocked"] },
  { icon: FolderKanban, title: "Project Management", text: "Projects with budget, contract value and status.", points: ["Material issued to each project", "Project income and expenses", "Activity timeline"] },
  { icon: Wrench, title: "Service History", text: "Service visits with materials, labour and remarks.", points: ["Linked to projects", "Labour and additional cost", "Service status tracking"] },
  { icon: Wallet, title: "Accounts", text: "Income, expenses and supplier payments.", points: ["Category and date filters", "Payment method and reference", "Full transaction history"] },
  { icon: TrendingUp, title: "Profit & Loss", text: "Profitability calculated from the records, never typed in.", points: ["Monthly and yearly view", "Project-wise comparison", "Liabilities vs cash paid"] },
  { icon: BarChart3, title: "Reports & Analytics", text: "Twelve reports with filters and totals.", points: ["Daily, monthly, yearly", "Project, supplier, category filters", "Print-friendly layout"] },
  { icon: Settings, title: "Settings", text: "Company profile, categories and software options.", points: ["Material category management", "Contact links for the website", "Reset demo data"] },
];

const LINKS = [
  ["Purchase recorded", "Stock rises, supplier balance rises, material cost is booked"],
  ["Material issued to site", "Stock falls, project material cost rises"],
  ["Supplier payment made", "Outstanding balance falls, expenses stay unchanged"],
  ["Income or expense added", "Dashboard, profit and loss and reports update at once"],
];

function Features() {
  return (
    <SiteLayout>
      <PageHero eyebrow="Software Features" title="Eleven modules, one connected system" text="Each module does its own job and feeds the others, so numbers always agree across the dashboard, accounts and reports." image={IMG.store} />
      <Section>
        <SectionHeading center eyebrow="Modules" title="Everything the admin can manage" />
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {MODULES.map((m) => <FeatureCard key={m.title} {...m} />)}
        </div>
      </Section>
      <Section tone="white">
        <SectionHeading center eyebrow="Connected data" title="One entry updates everything it should" />
        <div className="mx-auto mt-10 max-w-4xl overflow-hidden rounded-2xl border shadow-card">
          {LINKS.map(([a, b], i) => (
            <div key={a} className={`grid gap-1 px-5 py-4 sm:grid-cols-[14rem_1fr] sm:gap-6 ${i % 2 ? "bg-background" : "bg-card"}`}>
              <p className="font-bold text-navy">{a}</p>
              <p className="text-sm text-muted-foreground">{b}</p>
            </div>
          ))}
        </div>
      </Section>
      <CtaBand />
    </SiteLayout>
  );
}
