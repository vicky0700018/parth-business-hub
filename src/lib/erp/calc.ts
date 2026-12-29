import type {
  AppData,
  Material,
  MovementType,
  PaymentStatus,
  Purchase,
} from "./types";

/* ---------- ids ---------- */
export function nextId(prefix: string, ids: string[], pad = 4): string {
  let max = 0;
  for (const id of ids) {
    const m = /(\d+)$/.exec(id);
    if (m?.[1]) max = Math.max(max, parseInt(m[1], 10));
  }
  return `${prefix}-${String(max + 1).padStart(pad, "0")}`;
}

/* ---------- purchases ---------- */
export function purchaseTotals(p: Pick<Purchase, "items" | "taxPercent" | "otherCharges">) {
  const subtotal = p.items.reduce((s, i) => s + i.qty * i.unitPrice, 0);
  const tax = Math.round((subtotal * p.taxPercent) / 100);
  return { subtotal, tax, total: subtotal + tax + p.otherCharges };
}

export function purchaseStatus(total: number, paid: number): PaymentStatus {
  if (paid <= 0) return "Unpaid";
  return paid >= total ? "Paid" : "Partially Paid";
}

/**
 * Amount settled against each purchase invoice: payments linked to the invoice,
 * plus "on account" payments applied to the supplier's oldest unpaid invoices first.
 */
export function paidByPurchase(d: AppData): Record<string, number> {
  const paid: Record<string, number> = {};
  const pool: Record<string, number> = {};
  for (const p of d.purchases) paid[p.id] = 0;
  for (const pay of d.payments) {
    if (pay.purchaseId && pay.purchaseId in paid) {
      paid[pay.purchaseId] = (paid[pay.purchaseId] ?? 0) + pay.amount;
    } else {
      pool[pay.supplierId] = (pool[pay.supplierId] ?? 0) + pay.amount;
    }
  }
  const byDate = [...d.purchases].sort((a, b) => a.date.localeCompare(b.date));
  for (const p of byDate) {
    const available = pool[p.supplierId] ?? 0;
    if (available <= 0) continue;
    const due = purchaseTotals(p).total - (paid[p.id] ?? 0);
    const take = Math.max(0, Math.min(due, available));
    paid[p.id] = (paid[p.id] ?? 0) + take;
    pool[p.supplierId] = available - take;
  }
  return paid;
}

export interface SupplierSummary {
  invoices: number;
  purchased: number;
  paid: number;
  outstanding: number;
}

export function supplierSummaries(d: AppData): Record<string, SupplierSummary> {
  const out: Record<string, SupplierSummary> = {};
  for (const s of d.suppliers) out[s.id] = { invoices: 0, purchased: 0, paid: 0, outstanding: 0 };
  for (const p of d.purchases) {
    const s = out[p.supplierId];
    if (!s) continue;
    s.invoices += 1;
    s.purchased += purchaseTotals(p).total;
  }
  for (const pay of d.payments) {
    const s = out[pay.supplierId];
    if (s) s.paid += pay.amount;
  }
  for (const s of Object.values(out)) s.outstanding = s.purchased - s.paid;
  return out;
}

/* ---------- stock ---------- */
export const MOVEMENT_SIGN: Record<MovementType, number> = {
  "Stock In": 1,
  Returned: 1,
  "Stock Out": -1,
  "Material Usage": -1,
  Damaged: -1,
  Transfer: 0,
};

export interface StockRow {
  id: string;
  source: "Manual" | "Purchase" | "Service";
  refId: string;
  materialId: string;
  type: MovementType;
  qty: number;
  signed: number;
  date: string;
  projectId: string;
  reason: string;
  recordedBy: string;
}

/** Every stock movement in one list: manual entries, purchase receipts and service consumption. */
export function stockLedger(d: AppData): StockRow[] {
  const rows: StockRow[] = d.movements.map((m) => ({
    ...m,
    source: "Manual",
    refId: m.id,
    signed: m.qty * MOVEMENT_SIGN[m.type],
  }));
  for (const p of d.purchases) {
    p.items.forEach((it, i) => {
      rows.push({
        id: `${p.id}/${i + 1}`,
        source: "Purchase",
        refId: p.id,
        materialId: it.materialId,
        type: "Stock In",
        qty: it.qty,
        signed: it.qty,
        date: p.date,
        projectId: "",
        reason: `Purchase invoice ${p.invoiceNo}`,
        recordedBy: "Purchase entry",
      });
    });
  }
  for (const s of d.services) {
    s.materials.forEach((it, i) => {
      rows.push({
        id: `${s.id}/${i + 1}`,
        source: "Service",
        refId: s.id,
        materialId: it.materialId,
        type: "Material Usage",
        qty: it.qty,
        signed: -it.qty,
        date: s.date,
        projectId: s.projectId,
        reason: `Service ${s.id}: ${s.description}`,
        recordedBy: "Service entry",
      });
    });
  }
  return rows;
}

/** Available quantity per material = opening + every signed movement. Never stored, always derived. */
export function stockMap(d: AppData): Record<string, number> {
  const map: Record<string, number> = {};
  for (const m of d.materials) map[m.id] = m.openingQty;
  for (const r of stockLedger(d)) {
    if (r.materialId in map) map[r.materialId] = (map[r.materialId] ?? 0) + r.signed;
  }
  return map;
}

export type StockStatus = "In Stock" | "Low Stock" | "Out of Stock";
export function stockStatus(available: number, min: number): StockStatus {
  if (available <= 0) return "Out of Stock";
  return available <= min ? "Low Stock" : "In Stock";
}

export function lowStock(d: AppData): { material: Material; available: number }[] {
  const stock = stockMap(d);
  return d.materials
    .map((material) => ({ material, available: stock[material.id] ?? 0 }))
    .filter((x) => x.available <= x.material.minQty)
    .sort((a, b) => a.available / (a.material.minQty || 1) - b.available / (b.material.minQty || 1));
}

export function inventoryValue(d: AppData): number {
  const stock = stockMap(d);
  return d.materials.reduce((s, m) => s + (stock[m.id] ?? 0) * m.purchasePrice, 0);
}

/* ---------- finance ---------- */
export type CostGroup = "Material Costs" | "Labour" | "Transportation" | "Other Expenses";

export function costGroup(category: string): CostGroup {
  if (category === "Material Purchases") return "Material Costs";
  if (category === "Labour Charges") return "Labour";
  if (category === "Transportation") return "Transportation";
  return "Other Expenses";
}

export interface LedgerEntry {
  id: string;
  date: string;
  kind: "income" | "expense";
  category: string;
  amount: number;
  projectId: string;
  supplierId: string;
  source: "Income" | "Expense" | "Purchase Invoice" | "Service";
  method: string;
  description: string;
}

/**
 * The single source for revenue and expenses.
 * - Purchase invoices are booked as material cost on the invoice date (a liability until paid).
 * - Supplier payments are NOT expenses: they only settle that liability, so nothing is counted twice.
 * - Service labour and additional costs are booked from the service record.
 */
export function ledger(d: AppData): LedgerEntry[] {
  const out: LedgerEntry[] = [];
  for (const i of d.income) {
    out.push({ ...i, kind: "income", supplierId: "", source: "Income" });
  }
  for (const e of d.expenses) {
    out.push({ ...e, kind: "expense", supplierId: "", source: "Expense" });
  }
  for (const p of d.purchases) {
    out.push({
      id: p.id,
      date: p.date,
      kind: "expense",
      category: "Material Purchases",
      amount: purchaseTotals(p).total,
      projectId: "",
      supplierId: p.supplierId,
      source: "Purchase Invoice",
      method: p.paymentMethod,
      description: `Purchase invoice ${p.invoiceNo}`,
    });
  }
  for (const s of d.services) {
    if (s.labourExpense > 0) {
      out.push({
        id: `${s.id}-L`,
        date: s.date,
        kind: "expense",
        category: "Labour Charges",
        amount: s.labourExpense,
        projectId: s.projectId,
        supplierId: "",
        source: "Service",
        method: "—",
        description: `Service labour: ${s.description}`,
      });
    }
    if (s.additionalExpense > 0) {
      out.push({
        id: `${s.id}-A`,
        date: s.date,
        kind: "expense",
        category: "Other Expenses",
        amount: s.additionalExpense,
        projectId: s.projectId,
        supplierId: "",
        source: "Service",
        method: "—",
        description: `Service additional cost: ${s.description}`,
      });
    }
  }
  return out.sort((a, b) => b.date.localeCompare(a.date));
}

export interface Totals {
  revenue: number;
  material: number;
  labour: number;
  transport: number;
  other: number;
  expenses: number;
  net: number;
}

export function totalsOf(entries: LedgerEntry[]): Totals {
  const t: Totals = { revenue: 0, material: 0, labour: 0, transport: 0, other: 0, expenses: 0, net: 0 };
  for (const e of entries) {
    if (e.kind === "income") {
      t.revenue += e.amount;
      continue;
    }
    const g = costGroup(e.category);
    if (g === "Material Costs") t.material += e.amount;
    else if (g === "Labour") t.labour += e.amount;
    else if (g === "Transportation") t.transport += e.amount;
    else t.other += e.amount;
  }
  t.expenses = t.material + t.labour + t.transport + t.other;
  t.net = t.revenue - t.expenses;
  return t;
}

export function inRange(date: string, from: string, to: string): boolean {
  return (!from || date >= from) && (!to || date <= to);
}

export interface Bucket {
  key: string;
  revenue: number;
  expenses: number;
  net: number;
}

/** Group ledger entries by month (yyyy-mm) or year (yyyy). */
export function bucketize(entries: LedgerEntry[], by: "month" | "year"): Bucket[] {
  const map = new Map<string, Bucket>();
  for (const e of entries) {
    const key = e.date.slice(0, by === "month" ? 7 : 4);
    const b = map.get(key) ?? { key, revenue: 0, expenses: 0, net: 0 };
    if (e.kind === "income") b.revenue += e.amount;
    else b.expenses += e.amount;
    b.net = b.revenue - b.expenses;
    map.set(key, b);
  }
  return [...map.values()].sort((a, b) => a.key.localeCompare(b.key));
}

export function monthsOfYear(entries: LedgerEntry[], year: string): Bucket[] {
  const found = new Map(bucketize(entries.filter((e) => e.date.startsWith(year)), "month").map((b) => [b.key, b]));
  return Array.from({ length: 12 }, (_, i) => {
    const key = `${year}-${String(i + 1).padStart(2, "0")}`;
    return found.get(key) ?? { key, revenue: 0, expenses: 0, net: 0 };
  });
}

export interface ProjectMaterialLine {
  materialId: string;
  issued: number;
  returned: number;
  net: number;
  cost: number;
}

/** Net material issued to a project (usage and service consumption, less returns) valued at purchase price. */
export function projectMaterials(d: AppData, projectId: string): ProjectMaterialLine[] {
  const price = new Map(d.materials.map((m) => [m.id, m.purchasePrice]));
  const map = new Map<string, ProjectMaterialLine>();
  for (const r of stockLedger(d)) {
    if (r.projectId !== projectId) continue;
    if (r.type !== "Material Usage" && r.type !== "Returned") continue;
    const line = map.get(r.materialId) ?? { materialId: r.materialId, issued: 0, returned: 0, net: 0, cost: 0 };
    if (r.type === "Material Usage") line.issued += r.qty;
    else line.returned += r.qty;
    line.net = line.issued - line.returned;
    line.cost = line.net * (price.get(r.materialId) ?? 0);
    map.set(r.materialId, line);
  }
  return [...map.values()];
}

export interface ProjectFinancials {
  income: number;
  materialCost: number;
  labour: number;
  transport: number;
  other: number;
  expenses: number;
  profit: number;
}

/**
 * Project revenue − project expenses. Project material cost is the value of material issued
 * to the site; any expense entry booked directly against the project is added on top.
 */
export function projectFinancials(d: AppData, projectId: string, entries = ledger(d)): ProjectFinancials {
  const t = totalsOf(entries.filter((e) => e.projectId === projectId));
  const issued = projectMaterials(d, projectId).reduce((s, l) => s + l.cost, 0);
  const materialCost = issued + t.material;
  const expenses = materialCost + t.labour + t.transport + t.other;
  return {
    income: t.revenue,
    materialCost,
    labour: t.labour,
    transport: t.transport,
    other: t.other,
    expenses,
    profit: t.revenue - expenses,
  };
}

/* ---------- integrity ---------- */
/** Returns a readable reason when a change would break the books, otherwise null. */
export function validateData(d: AppData): string | null {
  const stock = stockMap(d);
  for (const m of d.materials) {
    const q = stock[m.id] ?? 0;
    if (q < 0) {
      return `Not enough stock of "${m.name}". This change would leave it ${-q} ${m.unit} short.`;
    }
  }
  const sums = supplierSummaries(d);
  for (const s of d.suppliers) {
    const x = sums[s.id];
    if (x && x.outstanding < -0.5) {
      return `Payments to ${s.company} would exceed the amount invoiced by ₹${Math.round(-x.outstanding)}.`;
    }
  }
  const paid: Record<string, number> = {};
  for (const pay of d.payments) {
    if (pay.purchaseId) paid[pay.purchaseId] = (paid[pay.purchaseId] ?? 0) + pay.amount;
  }
  for (const p of d.purchases) {
    if ((paid[p.id] ?? 0) > purchaseTotals(p).total + 0.5) {
      return `Payments recorded against invoice ${p.invoiceNo} would exceed its total.`;
    }
  }
  return null;
}

export function materialUsage(d: AppData, id: string): string | null {
  if (d.purchases.some((p) => p.items.some((i) => i.materialId === id))) return "purchase invoices";
  if (d.movements.some((m) => m.materialId === id)) return "stock movements";
  if (d.services.some((s) => s.materials.some((i) => i.materialId === id))) return "service records";
  return null;
}

export function supplierUsage(d: AppData, id: string): string | null {
  if (d.purchases.some((p) => p.supplierId === id)) return "purchase invoices";
  if (d.payments.some((p) => p.supplierId === id)) return "payments";
  if (d.materials.some((m) => m.supplierId === id)) return "materials";
  return null;
}

export function projectUsage(d: AppData, id: string): string | null {
  if (d.movements.some((m) => m.projectId === id)) return "stock movements";
  if (d.services.some((s) => s.projectId === id)) return "service records";
  if (d.income.some((i) => i.projectId === id)) return "income entries";
  if (d.expenses.some((e) => e.projectId === id)) return "expense entries";
  return null;
}
