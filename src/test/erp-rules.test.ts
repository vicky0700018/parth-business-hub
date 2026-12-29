import { describe, expect, it } from "vitest";
import {
  ledger, paidByPurchase, projectFinancials, purchaseStatus, purchaseTotals, stockMap,
  supplierSummaries, totalsOf, validateData,
} from "@/lib/erp/calc";
import { fmtDate, inr } from "@/lib/erp/format";
import { seedData } from "@/lib/erp/seed";

describe("business rules", () => {
  it("seed data is consistent: no negative stock, no overpaid supplier", () => {
    expect(validateData(seedData())).toBeNull();
  });

  it("a purchase increases stock by the purchased quantity", () => {
    const d = seedData();
    const before = stockMap(d)["MAT-0001"] ?? 0;
    d.purchases.push({
      id: "PUR-9999", invoiceNo: "T/1", supplierId: "SUP-001", date: "2026-12-20",
      items: [{ materialId: "MAT-0001", qty: 3, unitPrice: 1000 }], taxPercent: 18, otherCharges: 50,
      paymentMethod: "Cash", notes: "",
    });
    expect(stockMap(d)["MAT-0001"]).toBe(before + 3);
  });

  it("purchase total = subtotal + tax + other charges", () => {
    expect(
      purchaseTotals({ items: [{ materialId: "x", qty: 3, unitPrice: 1000 }], taxPercent: 18, otherCharges: 50 }),
    ).toEqual({ subtotal: 3000, tax: 540, total: 3590 });
  });

  it("stock-in adds, stock-out subtracts, and issuing more than available is refused", () => {
    const d = seedData();
    const before = stockMap(d)["MAT-0020"] ?? 0;
    const mv = { id: "STK-9001", materialId: "MAT-0020", date: "2026-12-20", projectId: "", reason: "t", recordedBy: "t" };
    d.movements.push({ ...mv, type: "Stock In", qty: 2 });
    expect(stockMap(d)["MAT-0020"]).toBe(before + 2);
    d.movements.push({ ...mv, id: "STK-9002", type: "Stock Out", qty: 3 });
    expect(stockMap(d)["MAT-0020"]).toBe(before - 1);
    d.movements.push({ ...mv, id: "STK-9003", type: "Material Usage", qty: before + 50 });
    expect(validateData(d)).toMatch(/Not enough stock/);
  });

  it("editing a movement does not deduct twice", () => {
    const d = seedData();
    const before = stockMap(d)["MAT-0009"] ?? 0;
    const m = d.movements.find((x) => x.materialId === "MAT-0009" && x.type === "Material Usage");
    if (!m) throw new Error("seed movement missing");
    const old = m.qty;
    m.qty = old + 5;
    expect(stockMap(d)["MAT-0009"]).toBe(before - 5);
  });

  it("payment status and supplier outstanding follow the payments", () => {
    expect(purchaseStatus(1000, 0)).toBe("Unpaid");
    expect(purchaseStatus(1000, 400)).toBe("Partially Paid");
    expect(purchaseStatus(1000, 1000)).toBe("Paid");
    const d = seedData();
    const s = supplierSummaries(d)["SUP-002"];
    expect(s?.outstanding).toBe((s?.purchased ?? 0) - (s?.paid ?? 0));
    const before = s?.outstanding ?? 0;
    d.payments.push({ id: "PAY-9999", supplierId: "SUP-002", purchaseId: "", amount: 10000, date: "2026-12-21", method: "UPI", reference: "", remarks: "" });
    expect(supplierSummaries(d)["SUP-002"]?.outstanding).toBe(before - 10000);
    // on-account money settles the oldest unpaid invoice first
    const paid = paidByPurchase(d);
    const oldestUnpaid = d.purchases.find((p) => p.id === "PUR-0011");
    if (!oldestUnpaid) throw new Error("seed purchase missing");
    expect(paid["PUR-0011"]).toBe(Math.round(purchaseTotals(oldestUnpaid).total * 0.6) + 10000);
  });

  it("supplier payments are not counted as expenses", () => {
    const d = seedData();
    const before = totalsOf(ledger(d)).expenses;
    d.payments.push({ id: "PAY-9998", supplierId: "SUP-002", purchaseId: "", amount: 5000, date: "2026-12-21", method: "UPI", reference: "", remarks: "" });
    expect(totalsOf(ledger(d)).expenses).toBe(before);
  });

  it("net profit = revenue - (material + labour + transport + other)", () => {
    const t = totalsOf(ledger(seedData()));
    expect(t.expenses).toBe(t.material + t.labour + t.transport + t.other);
    expect(t.net).toBe(t.revenue - t.expenses);
  });

  it("project profit = project revenue - project expenses", () => {
    const d = seedData();
    const f = projectFinancials(d, "PRJ-001");
    expect(f.income).toBe(630000 + 945000 + 945000 + 630000);
    expect(f.profit).toBe(f.income - f.expenses);
    expect(f.expenses).toBe(f.materialCost + f.labour + f.transport + f.other);
  });

  it("formats rupees with Indian grouping and dates as DD-MM-YYYY", () => {
    expect(inr(1234567)).toBe("₹12,34,567");
    expect(fmtDate("2026-12-29")).toBe("29-12-2026");
  });
});
