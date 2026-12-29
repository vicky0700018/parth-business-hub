import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { AlertTriangle, Boxes, IndianRupee, Layers, Plus } from "lucide-react";
import {
  Badge, Button, ConfirmDialog, DataTable, DetailGrid, Modal, PageHeader, RecordForm, SelectInput, StatCard,
  type Column, type FieldDef, type Values,
} from "@/components/erp/ui";
import { materialUsage, nextId, stockLedger, stockStatus } from "@/lib/erp/calc";
import { fmtDate, inr, inrCompact, num, qty, todayISO } from "@/lib/erp/format";
import type { Material } from "@/lib/erp/types";
import { opt, useErp } from "@/lib/erp/use-erp";

export const Route = createFileRoute("/admin/inventory")({ component: Inventory });

const UNITS = ["Nos", "Set", "Mtr", "Km", "Kg", "Ltr", "Box", "Pair"];

function Inventory() {
  const { d, stock, opts, save, toast, pageSize, catName, supName, projName } = useErp();
  const [cat, setCat] = useState("");
  const [status, setStatus] = useState("");
  const [form, setForm] = useState<Material | "new" | null>(null);
  const [view, setView] = useState<Material | null>(null);
  const [del, setDel] = useState<Material | null>(null);

  const avail = (m: Material) => stock[m.id] ?? 0;
  const rows = d.materials.filter(
    (m) => (!cat || m.categoryId === cat) && (!status || stockStatus(avail(m), m.minQty) === status),
  );
  const value = rows.reduce((s, m) => s + avail(m) * m.purchasePrice, 0);
  const low = d.materials.filter((m) => avail(m) <= m.minQty).length;

  const columns: Column<Material>[] = [
    { key: "id", header: "Material ID", cell: (m) => <span className="font-mono text-xs font-semibold text-primary">{m.id}</span>, sort: (m) => m.id },
    { key: "name", header: "Material", cell: (m) => <div className="max-w-64"><p className="truncate font-semibold text-foreground">{m.name}</p><p className="truncate text-xs text-muted-foreground">{supName(m.supplierId)}</p></div>, sort: (m) => m.name },
    { key: "cat", header: "Category", cell: (m) => catName(m.categoryId), sort: (m) => catName(m.categoryId) },
    { key: "qty", header: "Available", align: "right", cell: (m) => <span className="font-semibold">{qty(avail(m))} <span className="text-xs font-normal text-muted-foreground">{m.unit}</span></span>, sort: avail },
    { key: "min", header: "Min", align: "right", cell: (m) => qty(m.minQty), sort: (m) => m.minQty },
    { key: "pp", header: "Purchase ₹", align: "right", cell: (m) => inr(m.purchasePrice), sort: (m) => m.purchasePrice },
    { key: "ip", header: "Issue ₹", align: "right", cell: (m) => inr(m.issuePrice), sort: (m) => m.issuePrice },
    { key: "val", header: "Stock Value", align: "right", cell: (m) => inr(avail(m) * m.purchasePrice), sort: (m) => avail(m) * m.purchasePrice },
    { key: "status", header: "Status", cell: (m) => <Badge>{stockStatus(avail(m), m.minQty)}</Badge>, sort: (m) => stockStatus(avail(m), m.minQty) },
  ];

  const fields: FieldDef[] = [
    { name: "name", label: "Material name", required: true, wide: true },
    { name: "categoryId", label: "Category", type: "select", options: opts.categories, required: true },
    { name: "supplierId", label: "Supplier", type: "select", options: opts.suppliers, required: true },
    { name: "unit", label: "Unit", type: "select", options: opt(UNITS), required: true },
    { name: "available", label: "Available quantity", type: "number", required: true, hint: "Purchases and stock movements adjust this automatically." },
    { name: "minQty", label: "Minimum stock quantity", type: "number", required: true },
    { name: "dateAdded", label: "Date added", type: "date", required: true },
    { name: "purchasePrice", label: "Purchase price (₹)", type: "number", required: true },
    { name: "issuePrice", label: "Selling / issue price (₹)", type: "number", required: true },
    { name: "description", label: "Description", type: "textarea" },
  ];

  const editing = form && form !== "new" ? form : null;
  const initial: Values = editing
    ? {
        name: editing.name, categoryId: editing.categoryId, supplierId: editing.supplierId, unit: editing.unit,
        available: String(avail(editing)), minQty: String(editing.minQty), dateAdded: editing.dateAdded,
        purchasePrice: String(editing.purchasePrice), issuePrice: String(editing.issuePrice), description: editing.description,
      }
    : { name: "", categoryId: "", supplierId: "", unit: "Nos", available: "0", minQty: "0", dateAdded: todayISO(), purchasePrice: "", issuePrice: "", description: "" };

  const submit = (v: Values) => {
    const base = {
      name: (v["name"] ?? "").trim(), categoryId: v["categoryId"] ?? "", supplierId: v["supplierId"] ?? "", unit: v["unit"] ?? "Nos",
      minQty: num(v["minQty"]), dateAdded: v["dateAdded"] ?? todayISO(), purchasePrice: num(v["purchasePrice"]),
      issuePrice: num(v["issuePrice"]), description: (v["description"] ?? "").trim(),
    };
    const ok = editing
      ? save((x) => ({
          ...x,
          // keep the movement history: only the directly entered quantity changes
          materials: x.materials.map((m) => (m.id === editing.id ? { ...m, ...base, openingQty: m.openingQty + num(v["available"]) - avail(editing) } : m)),
        }), `${base.name} updated.`)
      : save((x) => ({
          ...x,
          materials: [...x.materials, { ...base, id: nextId("MAT", x.materials.map((m) => m.id)), openingQty: num(v["available"]) }],
        }), `${base.name} added to inventory.`);
    if (ok) setForm(null);
  };

  const history = useMemo(() => (view ? stockLedger(d).filter((r) => r.materialId === view.id).sort((a, b) => b.date.localeCompare(a.date)) : []), [view, d]);

  return (
    <>
      <PageHeader title="Inventory" subtitle="Electrical materials and Farm DP equipment with live stock and valuation.">
        <Button onClick={() => setForm("new")}><Plus className="size-4" /> Add Material</Button>
      </PageHeader>

      <div className="mb-6 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        <StatCard icon={Boxes} label="Materials" value={String(rows.length)} sub={cat || status ? "Matching filters" : "All materials"} />
        <StatCard icon={Layers} label="Stock Quantity" value={qty(rows.reduce((s, m) => s + avail(m), 0))} sub="Units in store" tone="navy" />
        <StatCard icon={IndianRupee} label="Stock Valuation" value={inrCompact(value)} sub={inr(value)} tone="green" />
        <StatCard icon={AlertTriangle} label="Low-Stock Items" value={String(low)} sub="At or below minimum" tone={low ? "orange" : "green"} />
      </div>

      <DataTable
        rows={rows}
        columns={columns}
        rowKey={(m) => m.id}
        pageSize={pageSize}
        noun="material"
        search={(m) => `${m.id} ${m.name} ${catName(m.categoryId)} ${supName(m.supplierId)} ${m.description}`}
        searchPlaceholder="Search materials"
        emptyTitle="No materials yet"
        emptyHint="Add your first electrical material to start tracking stock."
        filters={
          <>
            <SelectInput ariaLabel="Filter by category" value={cat} onChange={setCat} options={opts.categories} placeholder="All categories" className="w-full sm:w-60" />
            <SelectInput ariaLabel="Filter by stock status" value={status} onChange={setStatus} options={opt(["In Stock", "Low Stock", "Out of Stock"])} placeholder="All stock statuses" className="w-full sm:w-48" />
          </>
        }
        onView={setView}
        onEdit={setForm}
        onDelete={(m) => {
          const used = materialUsage(d, m.id);
          if (used) toast.error(`${m.name} cannot be deleted because it is used in ${used}. Remove those records first.`);
          else setDel(m);
        }}
      />

      {form ? (
        <Modal title={editing ? "Edit Material" : "Add New Material"} subtitle={editing?.id} onClose={() => setForm(null)}>
          <RecordForm fields={fields} initial={initial} onSubmit={submit} onCancel={() => setForm(null)} submitLabel={editing ? "Save Changes" : "Add Material"} />
        </Modal>
      ) : null}

      {view ? (
        <Modal title={view.name} subtitle={`${view.id} · ${catName(view.categoryId)}`} onClose={() => setView(null)} size="lg">
          <DetailGrid
            items={[
              ["Material ID", view.id], ["Category", catName(view.categoryId)], ["Unit", view.unit],
              ["Stock status", <Badge key="s">{stockStatus(avail(view), view.minQty)}</Badge>],
              ["Available quantity", `${qty(avail(view))} ${view.unit}`], ["Minimum stock quantity", `${qty(view.minQty)} ${view.unit}`],
              ["Purchase price", inr(view.purchasePrice)], ["Selling / issue price", inr(view.issuePrice)],
              ["Stock value", inr(avail(view) * view.purchasePrice)], ["Supplier", supName(view.supplierId)],
              ["Date added", fmtDate(view.dateAdded)], ["Description", view.description],
            ]}
          />
          <h3 className="mt-6 text-sm font-bold text-navy">Stock history</h3>
          {history.length === 0 ? <p className="mt-2 text-sm text-muted-foreground">No purchases or movements recorded for this material.</p> : (
            <ul className="mt-2 divide-y rounded-xl border">
              {history.slice(0, 8).map((h) => (
                <li key={h.id} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-4 py-2.5 text-sm">
                  <div className="min-w-0">
                    <p className="truncate font-medium text-foreground">{h.reason}</p>
                    <p className="truncate text-xs text-muted-foreground">{fmtDate(h.date)} · {h.type}{h.projectId ? ` · ${projName(h.projectId)}` : ""}</p>
                  </div>
                  <span className={`font-semibold tabular-nums ${h.signed > 0 ? "text-success-strong" : h.signed < 0 ? "text-destructive" : "text-muted-foreground"}`}>{h.signed > 0 ? "+" : h.signed < 0 ? "-" : ""}{qty(h.qty)} {view.unit}</span>
                </li>
              ))}
            </ul>
          )}
        </Modal>
      ) : null}

      {del ? (
        <ConfirmDialog
          title="Delete material?"
          message={`${del.name} (${del.id}) will be permanently removed from inventory.`}
          onCancel={() => setDel(null)}
          onConfirm={() => {
            save((x) => ({ ...x, materials: x.materials.filter((m) => m.id !== del.id) }), `${del.name} deleted.`);
            setDel(null);
          }}
        />
      ) : null}
    </>
  );
}
