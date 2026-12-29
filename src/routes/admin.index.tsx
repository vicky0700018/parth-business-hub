import { useMemo, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  AlertTriangle, ArrowDownRight, ArrowUpRight, Boxes, CheckCircle2, FolderKanban, IndianRupee, Layers,
  ShoppingCart, TrendingDown, TrendingUp, Truck, Wallet,
} from "lucide-react";
import { BarChart, CHART, Donut } from "@/components/erp/charts";
import { Badge, Card, CardTitle, EmptyState, PageHeader, SelectInput, StatCard } from "@/components/erp/ui";
import { inventoryValue, ledger, lowStock, monthsOfYear, purchaseTotals, stockLedger, totalsOf } from "@/lib/erp/calc";
import { fmtDate, inr, inrCompact, MONTHS, qty } from "@/lib/erp/format";
import { MOVEMENT_TYPES, PROJECT_STATUSES } from "@/lib/erp/types";
import { useErp } from "@/lib/erp/use-erp";

export const Route = createFileRoute("/admin/")({ component: Dashboard });

const STATUS_COLOR = [CHART.gray, CHART.blue, CHART.orange, CHART.green, CHART.red];
const MOVE_COLOR = [CHART.green, CHART.orange, CHART.navy, CHART.gray, CHART.red, CHART.blue];

function Dashboard() {
  const { d, stock, projName, matName, unit } = useErp();
  const entries = useMemo(() => ledger(d), [d]);
  const years = useMemo(() => [...new Set(entries.map((e) => e.date.slice(0, 4)))].sort().reverse(), [entries]);
  const [yearSel, setYear] = useState("");
  const year = yearSel || years[0] || String(new Date().getFullYear());

  const t = totalsOf(entries);
  const months = monthsOfYear(entries, year);
  const purchasesByMonth = MONTHS.map((label, i) => ({
    label,
    values: [
      d.purchases.filter((p) => p.date.startsWith(`${year}-${String(i + 1).padStart(2, "0")}`)).reduce((s, p) => s + purchaseTotals(p).total, 0),
    ],
  }));
  const moves = useMemo(() => stockLedger(d), [d]);
  const low = lowStock(d);
  const totalQty = Object.values(stock).reduce((a, b) => a + b, 0);
  const active = d.projects.filter((p) => p.status === "In Progress").length;
  const completed = d.projects.filter((p) => p.status === "Completed").length;
  const purchaseTotal = d.purchases.reduce((s, p) => s + purchaseTotals(p).total, 0);

  const activity = useMemo(() => {
    const rows = [
      ...moves.filter((m) => m.projectId).map((m) => ({ date: m.date, projectId: m.projectId, text: `${m.type}: ${qty(m.qty)} ${unit(m.materialId)} ${matName(m.materialId)}` })),
      ...d.services.map((s) => ({ date: s.date, projectId: s.projectId, text: `Service (${s.status}): ${s.description}` })),
      ...d.income.filter((i) => i.projectId).map((i) => ({ date: i.date, projectId: i.projectId, text: `Income ${inr(i.amount)}: ${i.description}` })),
    ];
    return rows.sort((a, b) => b.date.localeCompare(a.date)).slice(0, 7);
  }, [moves, d, matName, unit]);

  return (
    <>
      <PageHeader title="Dashboard" subtitle="Live overview of inventory, purchases, projects and finances.">
        <SelectInput ariaLabel="Chart year" value={year} onChange={setYear} options={years.map((y) => ({ value: y, label: `Year ${y}` }))} className="w-32" />
      </PageHeader>

      <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 xl:grid-cols-5">
        <StatCard icon={Boxes} label="Total Inventory Items" value={String(d.materials.length)} sub={`${d.categories.length} categories`} />
        <StatCard icon={Layers} label="Total Stock Quantity" value={qty(totalQty)} sub="Units across all materials" tone="navy" />
        <StatCard icon={IndianRupee} label="Total Inventory Value" value={inrCompact(inventoryValue(d))} sub="At purchase price" tone="green" />
        <StatCard icon={ShoppingCart} label="Total Purchases" value={inrCompact(purchaseTotal)} sub={`${d.purchases.length} invoices`} tone="orange" />
        <StatCard icon={Truck} label="Total Suppliers" value={String(d.suppliers.length)} sub="Registered suppliers" />
        <StatCard icon={FolderKanban} label="Active Projects" value={String(active)} sub="In progress" tone="blue" />
        <StatCard icon={CheckCircle2} label="Completed Projects" value={String(completed)} sub={`of ${d.projects.length} projects`} tone="green" />
        <StatCard icon={ArrowUpRight} label="Total Income" value={inrCompact(t.revenue)} sub="All recorded income" tone="green" />
        <StatCard icon={ArrowDownRight} label="Total Expenses" value={inrCompact(t.expenses)} sub="Materials, labour and others" tone="red" />
        <StatCard icon={t.net >= 0 ? TrendingUp : TrendingDown} label={t.net >= 0 ? "Net Profit" : "Net Loss"} value={inrCompact(Math.abs(t.net))} sub="Income minus expenses" tone={t.net >= 0 ? "green" : "red"} />
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-3">
        <Card className="xl:col-span-2">
          <CardTitle title="Monthly Income vs Expenses" hint={`January to December ${year}`} />
          <div className="p-5">
            <BarChart data={months.map((m, i) => ({ label: MONTHS[i] ?? "", values: [m.revenue, m.expenses] }))} series={[{ name: "Income", color: CHART.blue }, { name: "Expenses", color: CHART.orange }]} />
          </div>
        </Card>
        <Card>
          <CardTitle title="Project Status Distribution" hint="All projects" />
          <div className="p-5">
            <Donut centerLabel="Projects" data={PROJECT_STATUSES.map((s, i) => ({ label: s, value: d.projects.filter((p) => p.status === s).length, color: STATUS_COLOR[i] ?? CHART.gray }))} />
          </div>
        </Card>
        <Card className="xl:col-span-2">
          <CardTitle title="Purchase Overview" hint={`Invoice value by month, ${year}`} />
          <div className="p-5">
            <BarChart height={220} data={purchasesByMonth} series={[{ name: "Purchases", color: CHART.navy }]} />
          </div>
        </Card>
        <Card>
          <CardTitle title="Stock Movement Overview" hint="Entries by movement type" />
          <div className="p-5">
            <Donut centerLabel="Movements" data={MOVEMENT_TYPES.map((s, i) => ({ label: s, value: moves.filter((m) => m.type === s).length, color: MOVE_COLOR[i] ?? CHART.gray }))} />
          </div>
        </Card>
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-3">
        <Card>
          <CardTitle title="Recent Transactions" hint="Latest income and expenses" right={<Link to="/admin/accounts" className="text-xs font-semibold text-primary hover:underline">View all</Link>} />
          {entries.length === 0 ? <EmptyState title="No transactions" hint="Income and expenses will appear here." /> : (
            <ul className="divide-y">
              {entries.slice(0, 7).map((e) => (
                <li key={`${e.source}${e.id}`} className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 px-5 py-3">
                  <span className={`grid size-9 place-items-center rounded-full ${e.kind === "income" ? "bg-success/12 text-success-strong" : "bg-destructive/10 text-destructive"}`}>
                    {e.kind === "income" ? <ArrowUpRight className="size-4" /> : <ArrowDownRight className="size-4" />}
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-foreground">{e.description}</p>
                    <p className="truncate text-xs text-muted-foreground">{fmtDate(e.date)} · {e.category}</p>
                  </div>
                  <span className={`text-sm font-bold tabular-nums ${e.kind === "income" ? "text-success-strong" : "text-destructive"}`}>{e.kind === "income" ? "+" : "-"}{inr(e.amount)}</span>
                </li>
              ))}
            </ul>
          )}
        </Card>
        <Card>
          <CardTitle title="Low-Stock Alerts" hint="At or below minimum level" right={<Link to="/admin/inventory" className="text-xs font-semibold text-primary hover:underline">Inventory</Link>} />
          {low.length === 0 ? <EmptyState title="Stock levels are healthy" hint="No material is at or below its minimum level." /> : (
            <ul className="divide-y">
              {low.slice(0, 7).map(({ material, available }) => (
                <li key={material.id} className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 px-5 py-3">
                  <span className="grid size-9 place-items-center rounded-full bg-orange/20 text-orange-strong"><AlertTriangle className="size-4" /></span>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-foreground">{material.name}</p>
                    <p className="text-xs text-muted-foreground">Minimum {qty(material.minQty)} {material.unit}</p>
                  </div>
                  <Badge tone={available <= 0 ? "red" : "orange"}>{`${qty(available)} ${material.unit}`}</Badge>
                </li>
              ))}
            </ul>
          )}
        </Card>
        <Card>
          <CardTitle title="Recent Project Activities" hint="Material, service and billing events" right={<Link to="/admin/projects" className="text-xs font-semibold text-primary hover:underline">Projects</Link>} />
          {activity.length === 0 ? <EmptyState title="No project activity" hint="Issue material or add a service to see activity." /> : (
            <ol className="space-y-4 p-5">
              {activity.map((a, i) => (
                <li key={i} className="relative pl-6">
                  <span className="absolute left-0 top-1.5 size-2.5 rounded-full bg-primary ring-4 ring-primary/15" />
                  <p className="text-sm font-medium text-foreground">{a.text}</p>
                  <p className="mt-0.5 truncate text-xs text-muted-foreground">{fmtDate(a.date)} · {projName(a.projectId)}</p>
                </li>
              ))}
            </ol>
          )}
        </Card>
      </div>

      <Card className="mt-6">
        <div className="flex flex-col items-start justify-between gap-3 p-5 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <span className="grid size-10 place-items-center rounded-xl bg-primary/10 text-primary"><Wallet className="size-5" /></span>
            <p className="text-sm text-muted-foreground">Every figure on this page is calculated from the records in the modules. Add, edit or delete a record and it updates here immediately.</p>
          </div>
          <Link to="/admin/reports" className="shrink-0 text-sm font-semibold text-primary hover:underline">Open reports</Link>
        </div>
      </Card>
    </>
  );
}
