import { purchaseTotals } from "./calc";
import type {
  AppData,
  Category,
  Material,
  MoneyEntry,
  MovementType,
  Project,
  ProjectStatus,
  Purchase,
  ServiceRecord,
  ServiceStatus,
  StockMovement,
  Supplier,
  SupplierPayment,
} from "./types";

const E = "Electrical Materials" as const;
const F = "Farm DP Equipment" as const;

const categories: Category[] = [
  ["Electrical Cables", E], ["Conductors", E], ["Insulators", E], ["Switches", E],
  ["Electrical Poles", E], ["Distribution Equipment", E], ["Connectors", E], ["Fuses", E],
  ["Other Electrical Accessories", E], ["Distribution Transformers", F], ["Transformer Accessories", F],
  ["DP Structures", F], ["Earthing Materials", F], ["Electrical Protection Equipment", F],
  ["Supporting Installation Materials", F],
].map(([name, group], i) => ({ id: `C${String(i + 1).padStart(2, "0")}`, name, group }) as Category);

const suppliers: Supplier[] = [
  ["Solapur Cables & Conductors", "Imran Shaikh", "Plot 42, MIDC Chincholi, Solapur 413255", "9822045117", "sales@solapurcables.in", "27AAKCS4521M1Z6"],
  ["Marathwada Transformers Pvt Ltd", "Sanjay Deshmukh", "Gut No. 118, Waluj MIDC, Chhatrapati Sambhajinagar 431136", "9422710384", "orders@marathwadatransformers.com", "27AAFCM7718P1ZK"],
  ["Shree Ganesh Electricals", "Mahesh Kulkarni", "Ganj Golai, Main Road, Latur 413512", "9890336271", "ganeshelectricals.latur@gmail.com", "27ABGFS2290R1Z3"],
  ["Tuljai Steel & Fabrication", "Ramesh Jadhav", "Tuljapur Road, Near MSEB Colony, Osmanabad 413501", "9765218840", "tuljaisteel@gmail.com", "27AAQFT6634H1ZV"],
  ["Sahyadri Insulators", "Anita Joshi", "S. No. 71, Bhosari Industrial Estate, Pune 411026", "9881157206", "accounts@sahyadriinsulators.in", "27AARCS9052K1Z1"],
  ["Balaji Earthing Solutions", "Vijay Pawar", "Shivaji Nagar, Station Road, Nanded 431602", "9850664193", "balajiearthing@gmail.com", "27AALFB3817D1ZT"],
  ["Dharashiv Hardware & Electricals", "Sunil More", "Samarth Nagar, Barshi Naka, Osmanabad 413501", "9423376612", "dharashivhardware@gmail.com", "27AAUFD1146N1Z8"],
  ["Om Sai Switchgear", "Prakash Gaikwad", "Satpur MIDC, Trimbak Road, Nashik 422007", "9011482235", "omsaiswitchgear@gmail.com", ""],
].map(([company, contact, address, phone, email, gst], i) => ({
  id: `SUP-${String(i + 1).padStart(3, "0")}`, company, contact, address, phone, email, gst,
}) as Supplier);

type M = [string, number, string, string, number, number, number, number, number, string];
// name, category#, unit, description, opening, min, purchase ₹, issue ₹, supplier#, date added
const materialRows: M[] = [
  ["ACSR Weasel Conductor 30 sq.mm", 2, "Km", "Aluminium conductor steel reinforced, for 11kV and LT lines", 12, 5, 28500, 31000, 1, "2025-08-04"],
  ["ACSR Rabbit Conductor 50 sq.mm", 2, "Km", "Higher capacity conductor for 11kV feeders", 8, 4, 46500, 50500, 1, "2025-08-04"],
  ["LT AB Cable 3x35+1x16+1x25 sq.mm", 1, "Km", "Aerial bunched cable for LT line conversion", 6, 3, 142000, 154000, 1, "2025-08-04"],
  ["XLPE Armoured Cable 3.5C x 70 sq.mm", 1, "Mtr", "LT armoured cable from transformer to distribution box", 400, 200, 620, 690, 1, "2025-08-06"],
  ["11kV Pin Insulator with GI Pin", 3, "Nos", "Porcelain pin insulator complete with pin", 180, 100, 185, 215, 5, "2025-08-06"],
  ["11kV Disc Insulator 45kN", 3, "Nos", "Ball and socket disc insulator for dead-end poles", 120, 80, 340, 390, 5, "2025-08-06"],
  ["LT Shackle Insulator", 3, "Nos", "Shackle insulator with strap and bolt", 250, 150, 42, 55, 5, "2025-08-06"],
  ["11kV AB Switch 200A (3 Pole)", 4, "Set", "Gang operated air break switch", 10, 6, 7800, 8600, 3, "2025-08-11"],
  ["PCC Pole 8 Mtr 140 Kg", 5, "Nos", "Pre-stressed cement concrete pole for LT lines", 40, 25, 2950, 3300, 4, "2025-08-11"],
  ["PCC Pole 9 Mtr 200 Kg", 5, "Nos", "Pre-stressed cement concrete pole for 11kV lines", 30, 20, 4150, 4600, 4, "2025-08-11"],
  ["LT Distribution Box 100 kVA", 6, "Nos", "SMC distribution box with MCCB and bus bars", 6, 4, 18500, 20500, 3, "2025-08-18"],
  ["PG Clamp (Rabbit/Weasel)", 7, "Nos", "Parallel groove clamp for jumpers", 300, 150, 68, 85, 7, "2025-08-18"],
  ["Aluminium Lugs 70 sq.mm", 7, "Nos", "Crimping type cable lugs", 200, 100, 38, 48, 7, "2025-08-18"],
  ["11kV DO Fuse Set", 8, "Set", "Drop-out fuse unit with barrel, 3 phase set", 14, 8, 3250, 3650, 3, "2025-08-20"],
  ["HRC Fuse 200A", 8, "Nos", "LT HRC fuse link", 40, 30, 410, 470, 3, "2025-08-20"],
  ["GI Stay Set Complete", 9, "Set", "Stay rod, wire, turn buckle and anchor plate", 60, 30, 720, 820, 7, "2025-08-20"],
  ["Danger Board (11kV)", 9, "Nos", "Enamelled danger plate with clamp", 80, 40, 95, 120, 7, "2025-08-25"],
  ["Distribution Transformer 63 kVA 11/0.433kV", 10, "Nos", "BIS level-2, copper wound, MSEDCL approved make", 3, 2, 112000, 124000, 2, "2025-09-01"],
  ["Distribution Transformer 100 kVA 11/0.433kV", 10, "Nos", "BIS level-2, copper wound, for DP augmentation", 2, 2, 158000, 174000, 2, "2025-09-01"],
  ["Distribution Transformer 25 kVA 11/0.433kV", 10, "Nos", "For HVDS single farm connections", 2, 2, 68000, 75500, 2, "2025-09-01"],
  ["Transformer Oil (EHV Grade)", 11, "Ltr", "Uninhibited mineral insulating oil, IS 335", 400, 200, 118, 135, 2, "2025-09-01"],
  ["Transformer Bushing 11kV", 11, "Nos", "HT porcelain bushing with stud", 20, 12, 640, 730, 2, "2025-09-03"],
  ["DP Structure Channel 100x50 mm", 12, "Nos", "MS channel set for double pole structure", 30, 16, 3400, 3800, 4, "2025-09-03"],
  ["V Cross Arm 11kV", 12, "Nos", "Galvanised V type cross arm with clamp", 50, 30, 880, 990, 4, "2025-09-03"],
  ["GI Earthing Pipe 40mm x 2.5 Mtr", 13, "Nos", "Perforated GI pipe electrode", 40, 20, 1150, 1300, 6, "2025-09-08"],
  ["GI Earthing Strip 25x3 mm", 13, "Kg", "Galvanised flat for transformer and neutral earthing", 300, 150, 92, 108, 6, "2025-09-08"],
  ["11kV Lightning Arrester 9kV 5kA", 14, "Nos", "Polymer housed metal oxide surge arrester", 18, 12, 1480, 1680, 3, "2025-09-08"],
  ["MS Nut Bolts Assorted", 15, "Kg", "Galvanised nut bolts, M12 to M16", 150, 80, 98, 118, 7, "2025-09-10"],
  ["Barbed Wire (Anti-climbing)", 15, "Kg", "GI barbed wire for pole anti-climbing device", 80, 50, 86, 102, 7, "2025-09-10"],
  ["LT Kit Kat Fuse 100A", 8, "Nos", "Porcelain rewireable fuse unit", 25, 30, 165, 195, 3, "2026-11-02"],
];
const mid = (n: number) => `MAT-${String(n).padStart(4, "0")}`;
const cid = (n: number) => `C${String(n).padStart(2, "0")}`;
const sid = (n: number) => `SUP-${String(n).padStart(3, "0")}`;
const pid = (n: number) => (n ? `PRJ-${String(n).padStart(3, "0")}` : "");

const materials: Material[] = materialRows.map((r, i) => ({
  id: mid(i + 1), name: r[0], categoryId: cid(r[1]), unit: r[2], description: r[3],
  openingQty: r[4], minQty: r[5], purchasePrice: r[6], issuePrice: r[7], supplierId: sid(r[8]), dateAdded: r[9],
}));
const price = (n: number) => materials[n - 1]?.purchasePrice ?? 0;

type P = [string, string, string, string, string, number, number, number, ProjectStatus, string];
const projects: Project[] = (
  [
    ["HVDS Farm DP Installation – Tuljapur Circle", "MSEDCL, Osmanabad Division", "Tuljapur, Dist. Osmanabad", "2026-01-12", "2026-06-30", 2400000, 3150000, 0, "Completed", "2026-06-22"],
    ["11kV Feeder Bifurcation – Kalamb", "MSEDCL, Kalamb Sub-Division", "Kalamb, Dist. Osmanabad", "2026-03-02", "2026-08-31", 1650000, 2100000, 0, "Completed", "2026-09-10"],
    ["Saur Krushi Vahini LT Line – Paranda", "MSEDCL, Paranda Sub-Division", "Paranda, Dist. Osmanabad", "2026-06-15", "2027-01-31", 2800000, 3600000, 0, "In Progress", ""],
    ["Farm DP Augmentation 63 to 100 kVA – Omerga", "MSEDCL, Omerga Sub-Division", "Omerga, Dist. Osmanabad", "2026-08-04", "2027-02-15", 1900000, 2450000, 0, "In Progress", ""],
    ["LT Line Conversion to AB Cable – Bhoom", "MSEDCL, Bhoom Sub-Division", "Bhoom, Dist. Osmanabad", "2026-09-20", "2027-03-31", 1400000, 1850000, 0, "In Progress", ""],
    ["New Agricultural Connections (RDSS) – Washi", "MSEDCL, Osmanabad Circle", "Washi, Dist. Osmanabad", "2026-11-10", "2027-05-30", 2200000, 2900000, 0, "Pending", ""],
    ["Transformer Repair & Maintenance AMC – Lohara", "MSEDCL, Lohara Section", "Lohara, Dist. Osmanabad", "2026-04-01", "2027-03-31", 600000, 780000, 0, "On Hold", ""],
    ["DP Shifting & Pole Replacement – Dharashiv City", "MSEDCL, Osmanabad Urban Sub-Division", "Osmanabad (Dharashiv) City", "2025-09-08", "2025-12-20", 700000, 920000, 0, "Completed", "2025-12-18"],
    ["Street Light Feeder Separation – Naldurg", "Naldurg Municipal Council", "Naldurg, Dist. Osmanabad", "2026-05-01", "2026-08-15", 450000, 560000, 0, "Cancelled", ""],
  ] as P[]
).map((r, i) => ({
  id: pid(i + 1), name: r[0], client: r[1], location: r[2], startDate: r[3], expectedDate: r[4],
  budget: r[5], contractValue: r[6], status: r[8], actualDate: r[9],
  description: [
    "Supply, erection and commissioning of 25 kVA and 63 kVA HVDS transformers for agricultural pump connections.",
    "Bifurcation of the overloaded 11kV Kalamb rural feeder with new 4.2 km line and AB switches.",
    "LT line and evacuation works linked to the solar agriculture feeder scheme.",
    "Replacement of overloaded 63 kVA farm DPs with 100 kVA units including new LT distribution boxes.",
    "Conversion of bare LT conductor to aerial bunched cable to reduce losses and theft.",
    "Release of new agricultural pump connections under the RDSS scheme.",
    "Annual maintenance contract for transformer oil filtration, bushing and fuse replacement.",
    "Shifting of road-widening affected DPs and replacement of damaged poles.",
    "Separation of street light load on a dedicated feeder. Work order withdrawn by the council.",
  ][i] ?? "",
}));

type PU = [string, number, string, [number, number][], number, string, [string, number, string][]];
// invoice, supplier#, date, items [material#, qty], other charges, method, payments [date, share of total, method]
const purchaseRows: PU[] = [
  ["SCC/25-26/0412", 1, "2025-09-15", [[1, 6], [2, 4]], 3500, "NEFT/RTGS", [["2025-09-20", 1, "NEFT/RTGS"]]],
  ["TSF/25-26/118", 4, "2025-10-08", [[9, 30], [24, 40]], 6000, "Cheque", [["2025-10-25", 1, "Cheque"]]],
  ["MTPL/25-26/0931", 2, "2026-01-18", [[18, 4], [21, 600]], 12000, "NEFT/RTGS", [["2026-01-20", 0.5, "NEFT/RTGS"], ["2026-02-28", 0.5, "NEFT/RTGS"]]],
  ["SI/25-26/2207", 5, "2026-01-24", [[5, 300], [6, 200], [7, 400]], 2500, "NEFT/RTGS", [["2026-02-05", 1, "NEFT/RTGS"]]],
  ["TSF/25-26/204", 4, "2026-02-10", [[10, 40], [23, 24], [24, 60]], 9500, "Cheque", [["2026-02-15", 0.6, "Cheque"], ["2026-04-10", 0.4, "Cheque"]]],
  ["SCC/25-26/0788", 1, "2026-03-06", [[2, 6], [1, 5]], 4000, "NEFT/RTGS", [["2026-03-30", 1, "NEFT/RTGS"]]],
  ["SGE/26-27/0056", 3, "2026-04-14", [[8, 12], [14, 20], [27, 30]], 1800, "UPI", [["2026-05-02", 1, "NEFT/RTGS"]]],
  ["BES/26-27/041", 6, "2026-05-22", [[25, 60], [26, 500]], 2200, "NEFT/RTGS", [["2026-06-01", 1, "NEFT/RTGS"]]],
  ["SCC/26-27/0173", 1, "2026-06-20", [[3, 4], [4, 400]], 8000, "NEFT/RTGS", [["2026-06-25", 0.5, "NEFT/RTGS"], ["2026-08-12", 0.3, "Cheque"]]],
  ["DHE/26-27/312", 7, "2026-07-11", [[12, 500], [13, 300], [16, 80], [28, 200]], 0, "Cash", [["2026-07-11", 1, "Cash"]]],
  ["MTPL/26-27/0344", 2, "2026-08-09", [[19, 4], [22, 24]], 15000, "NEFT/RTGS", [["2026-08-14", 0.6, "NEFT/RTGS"]]],
  ["SCC/26-27/0390", 1, "2026-09-25", [[3, 3]], 3000, "NEFT/RTGS", [["2026-10-05", 0.5, "NEFT/RTGS"]]],
  ["SGE/26-27/0421", 3, "2026-10-18", [[11, 8], [15, 60]], 2400, "UPI", [["2026-11-03", 1, "UPI"]]],
  ["TSF/26-27/167", 4, "2026-11-14", [[9, 40], [10, 20]], 7000, "Cheque", [["2026-11-20", 0.4, "Cheque"]]],
  ["MTPL/26-27/0602", 2, "2026-12-05", [[20, 4], [18, 2]], 14000, "NEFT/RTGS", []],
  ["SI/26-27/1489", 5, "2026-12-16", [[5, 200], [6, 150]], 1800, "NEFT/RTGS", []],
];

const purchases: Purchase[] = [];
const payments: SupplierPayment[] = [];
purchaseRows.forEach((r, i) => {
  const p: Purchase = {
    id: `PUR-${String(i + 1).padStart(4, "0")}`, invoiceNo: r[0], supplierId: sid(r[1]), date: r[2],
    items: r[3].map(([m, q]) => ({ materialId: mid(m), qty: q, unitPrice: price(m) })),
    taxPercent: 18, otherCharges: r[4], paymentMethod: r[5], notes: "",
  };
  purchases.push(p);
  const total = purchaseTotals(p).total;
  r[6].forEach(([date, share, method]) => {
    const n = payments.length + 1;
    payments.push({
      id: `PAY-${String(n).padStart(4, "0")}`, supplierId: p.supplierId, purchaseId: p.id,
      amount: Math.round(total * share), date, method,
      reference: method === "Cheque" ? `CHQ ${418200 + n * 7}` : method === "Cash" ? "Cash voucher" : `UTR SBIN${52600418 + n * 913}`,
      remarks: share === 1 ? "Full payment against invoice" : "Part payment against invoice",
    });
  });
});

type MV = [number, MovementType, number, string, number, string];
// material#, type, qty, date, project#, reason
const movementRows: MV[] = [
  [9, "Material Usage", 28, "2025-10-12", 8, "Pole replacement on Samarth Nagar and Barshi Naka roads"],
  [1, "Material Usage", 5, "2025-10-20", 8, "Re-stringing after DP shifting"],
  [24, "Material Usage", 30, "2025-11-02", 8, "Cross arms for replaced poles"],
  [18, "Material Usage", 4, "2026-02-02", 1, "63 kVA transformers erected at Apsinga and Kakramba"],
  [23, "Material Usage", 16, "2026-02-04", 1, "DP structure channels for 8 new DPs"],
  [25, "Material Usage", 24, "2026-02-10", 1, "Transformer and neutral earthing pits"],
  [5, "Material Usage", 120, "2026-02-18", 1, "11kV tapping line insulators"],
  [6, "Material Usage", 90, "2026-03-05", 1, "Dead-end and angle locations"],
  [1, "Material Usage", 6, "2026-03-12", 1, "11kV tapping line stringing"],
  [2, "Material Usage", 9, "2026-03-15", 2, "New feeder stringing, section 1 and 2"],
  [14, "Material Usage", 8, "2026-03-20", 1, "DO fuse sets on new DPs"],
  [10, "Material Usage", 32, "2026-03-22", 2, "9 Mtr poles for bifurcated feeder"],
  [24, "Material Usage", 48, "2026-04-02", 2, "V cross arms on new feeder"],
  [17, "Stock In", 60, "2026-04-05", 0, "Opening stock correction after physical count"],
  [5, "Material Usage", 150, "2026-04-18", 2, "Pin insulators on new feeder"],
  [27, "Material Usage", 12, "2026-04-22", 1, "Lightning arresters on new DPs"],
  [8, "Material Usage", 6, "2026-04-25", 2, "AB switches at bifurcation and sectionalising points"],
  [6, "Material Usage", 110, "2026-05-10", 2, "Disc insulators at tension points"],
  [21, "Material Usage", 260, "2026-05-18", 7, "Oil top-up for 14 transformers under AMC"],
  [15, "Stock Out", 50, "2026-05-28", 0, "Issued to MSEDCL section office against challan no. 118"],
  [22, "Material Usage", 10, "2026-06-02", 7, "Bushing replacement under AMC"],
  [5, "Returned", 22, "2026-06-25", 1, "Surplus insulators returned from site after completion"],
  [3, "Material Usage", 5, "2026-06-28", 3, "AB cable for LT evacuation line"],
  [9, "Material Usage", 35, "2026-07-06", 3, "8 Mtr poles for LT line"],
  [5, "Damaged", 18, "2026-07-14", 0, "Cracked during unloading at main store"],
  [7, "Material Usage", 300, "2026-07-20", 3, "Shackle insulators for LT line"],
  [12, "Material Usage", 260, "2026-08-01", 3, "PG clamps for jumpering"],
  [9, "Transfer", 12, "2026-08-12", 3, "Main store Osmanabad → Paranda site store"],
  [19, "Material Usage", 4, "2026-08-20", 4, "100 kVA transformers installed in place of 63 kVA"],
  [21, "Material Usage", 480, "2026-08-25", 4, "Oil filling for augmented transformers"],
  [16, "Material Usage", 70, "2026-09-02", 3, "Stay sets at angle and dead-end poles"],
  [22, "Material Usage", 18, "2026-09-05", 4, "HT bushings for augmented DPs"],
  [11, "Material Usage", 4, "2026-09-12", 4, "New LT distribution boxes"],
  [24, "Returned", 10, "2026-09-14", 2, "Unused cross arms returned to store"],
  [21, "Damaged", 40, "2026-09-18", 0, "Drum leakage found in store"],
  [26, "Material Usage", 420, "2026-10-02", 4, "Earthing strip for augmented DPs"],
  [3, "Material Usage", 4, "2026-10-08", 5, "AB cable for Bhoom town LT conversion"],
  [25, "Material Usage", 40, "2026-10-10", 4, "Additional earthing pits"],
  [4, "Material Usage", 450, "2026-10-15", 5, "Armoured cable from DP to distribution boxes"],
  [26, "Transfer", 100, "2026-10-20", 4, "Main store Osmanabad → Omerga site store"],
  [13, "Material Usage", 280, "2026-10-28", 5, "Lugs for cable terminations"],
  [10, "Material Usage", 28, "2026-11-12", 5, "Intermediate poles for AB cable spans"],
  [6, "Damaged", 12, "2026-11-22", 0, "Chipped discs rejected in inspection"],
  [28, "Stock Out", 90, "2026-12-10", 0, "Issued to fabrication vendor for DP structure assembly"],
  [14, "Stock Out", 20, "2026-12-12", 6, "Advance issue to Washi site store"],
];
const movements: StockMovement[] = movementRows.map((r, i) => ({
  id: `STK-${String(i + 1).padStart(4, "0")}`, materialId: mid(r[0]), type: r[1], qty: r[2], date: r[3],
  projectId: pid(r[4]), reason: r[5], recordedBy: i % 3 === 0 ? "Nanasaheb Patil" : "Ganesh Shinde (Store Keeper)",
}));

type SV = [number, string, string, string, [number, number][], number, number, ServiceStatus, string];
const services: ServiceRecord[] = (
  [
    [7, "Transformer oil filtration and top-up at Lohara Gaothan DP", "2026-04-20", "Lohara Gaothan", [[21, 60]], 6500, 1800, "Completed", "BDV improved from 28 kV to 52 kV after filtration."],
    [7, "HT bushing replacement – Jewali feeder DP", "2026-05-30", "Jewali, Lohara", [[22, 3]], 4200, 1200, "Completed", "All three HT bushings replaced, supply restored same day."],
    [1, "Post-commissioning inspection and earth resistance test", "2026-07-08", "Apsinga, Tuljapur", [[25, 2]], 5500, 2200, "Completed", "Two additional earth pits added; resistance now below 2 ohm."],
    [2, "DO fuse replacement after monsoon fault", "2026-10-06", "Kalamb rural feeder", [[14, 2]], 3800, 900, "Completed", "Defect liability period attendance."],
    [3, "Line patrolling and jumper tightening", "2026-11-18", "Paranda section", [[12, 24]], 7200, 1500, "Completed", "Hot spots found at 6 locations and rectified."],
    [4, "Transformer load balancing and LT box servicing", "2026-12-08", "Omerga rural", [[15, 6]], 5200, 1400, "In Progress", "Two DPs pending due to shutdown permission."],
    [5, "AB cable sag correction and tensioning", "2026-12-22", "Bhoom town", [[16, 4]], 4800, 1100, "In Progress", ""],
    [7, "Burnt transformer replacement survey", "2026-12-28", "Makni, Lohara", [], 2500, 800, "Scheduled", "Awaiting MSEDCL joint inspection."],
  ] as SV[]
).map((r, i) => ({
  id: `SRV-${String(i + 1).padStart(3, "0")}`, projectId: pid(r[0]), description: r[1], date: r[2], location: r[3],
  materials: r[4].map(([m, q]) => ({ materialId: mid(m), qty: q })), labourExpense: r[5], additionalExpense: r[6],
  status: r[7], remarks: r[8],
}));

type MN = [string, string, number, number, string, string];
// date, category, project#, amount, method, description
const money = (prefix: string, rows: MN[]): MoneyEntry[] =>
  rows.map((r, i) => ({
    id: `${prefix}-${String(i + 1).padStart(4, "0")}`, date: r[0], category: r[1], projectId: pid(r[2]),
    amount: r[3], method: r[4], description: r[5],
  }));

const income = money("INC", [
  ["2025-11-10", "Project Billing", 8, 500000, "NEFT/RTGS", "RA Bill 1 – DP shifting works"],
  ["2026-01-22", "Project Billing", 8, 420000, "NEFT/RTGS", "Final bill – DP shifting works"],
  ["2026-02-06", "Advance Received", 1, 630000, "NEFT/RTGS", "Mobilisation advance (20%)"],
  ["2026-03-28", "Project Billing", 1, 945000, "NEFT/RTGS", "RA Bill 1 – 8 DPs commissioned"],
  ["2026-04-15", "Advance Received", 2, 420000, "NEFT/RTGS", "Mobilisation advance (20%)"],
  ["2026-05-20", "Project Billing", 1, 945000, "NEFT/RTGS", "RA Bill 2"],
  ["2026-06-12", "Project Billing", 2, 840000, "NEFT/RTGS", "RA Bill 1 – line erection"],
  ["2026-07-05", "Service Charges", 7, 195000, "NEFT/RTGS", "AMC billing – Quarter 1"],
  ["2026-07-18", "Project Billing", 1, 630000, "NEFT/RTGS", "Final bill after joint measurement"],
  ["2026-07-30", "Advance Received", 3, 720000, "NEFT/RTGS", "Mobilisation advance (20%)"],
  ["2026-08-22", "Material Sale", 0, 48500, "Cash", "Scrap conductor and damaged pole sale"],
  ["2026-09-18", "Project Billing", 2, 840000, "NEFT/RTGS", "Final bill – feeder charged"],
  ["2026-09-26", "Advance Received", 4, 490000, "NEFT/RTGS", "Mobilisation advance (20%)"],
  ["2026-10-09", "Service Charges", 7, 195000, "NEFT/RTGS", "AMC billing – Quarter 2"],
  ["2026-10-24", "Project Billing", 3, 1280000, "NEFT/RTGS", "RA Bill 1 – LT line 60% complete"],
  ["2026-11-08", "Advance Received", 5, 370000, "NEFT/RTGS", "Mobilisation advance (20%)"],
  ["2026-11-27", "Project Billing", 4, 710000, "NEFT/RTGS", "RA Bill 1 – 4 DPs augmented"],
  ["2026-12-11", "Project Billing", 5, 330000, "NEFT/RTGS", "RA Bill 1"],
  ["2026-12-19", "Other Income", 0, 22000, "UPI", "Crane hire charges recovered from sub-contractor"],
]);

const expenses = money("EXP", [
  ["2025-10-14", "Transportation", 8, 38000, "Cash", "Pole transport from Tuljapur Road yard"],
  ["2025-10-30", "Labour Charges", 8, 120000, "Bank Transfer", "Line gang wages – October"],
  ["2025-11-28", "Labour Charges", 8, 90000, "Bank Transfer", "Line gang wages – November"],
  ["2025-12-05", "Office Expenses", 0, 14500, "UPI", "Stationery, printing and tender documents"],
  ["2026-01-31", "Office Expenses", 0, 86000, "Bank Transfer", "Office rent, electricity and staff salaries – Q4"],
  ["2026-02-14", "Transportation", 1, 62000, "Bank Transfer", "Transformer transport, Waluj to Tuljapur (trailer)"],
  ["2026-02-28", "Labour Charges", 1, 240000, "Bank Transfer", "Erection gang wages – February"],
  ["2026-03-31", "Labour Charges", 1, 285000, "Bank Transfer", "Erection gang wages – March"],
  ["2026-04-08", "Equipment", 1, 120000, "Cheque", "Crane and auger hire for pole pits"],
  ["2026-04-30", "Labour Charges", 2, 190000, "Bank Transfer", "Line gang wages – April"],
  ["2026-04-30", "Labour Charges", 1, 255000, "Bank Transfer", "Erection gang wages – April"],
  ["2026-04-30", "Office Expenses", 0, 88500, "Bank Transfer", "Office rent, electricity and staff salaries – Q1"],
  ["2026-05-12", "Transportation", 2, 95000, "Bank Transfer", "Pole and conductor drum transport to Kalamb"],
  ["2026-05-16", "Transportation", 1, 83000, "Cash", "Local tractor trips to farm DP sites"],
  ["2026-05-31", "Labour Charges", 2, 180000, "Bank Transfer", "Line gang wages – May"],
  ["2026-06-10", "Maintenance", 0, 36500, "UPI", "Tractor and company vehicle servicing"],
  ["2026-06-18", "Equipment", 2, 60000, "Cheque", "Tensioner and pulling winch hire"],
  ["2026-06-30", "Labour Charges", 2, 150000, "Bank Transfer", "Line gang wages – June"],
  ["2026-06-30", "Labour Charges", 7, 45000, "Bank Transfer", "AMC technician wages – Quarter 1"],
  ["2026-07-15", "Transportation", 3, 48000, "Cash", "Pole transport to Paranda"],
  ["2026-07-31", "Labour Charges", 3, 160000, "Bank Transfer", "Line gang wages – July"],
  ["2026-07-31", "Office Expenses", 0, 91000, "Bank Transfer", "Office rent, electricity and staff salaries – Q2"],
  ["2026-08-18", "Other Expenses", 0, 18500, "UPI", "Electrical contractor licence renewal and statutory fees"],
  ["2026-08-31", "Labour Charges", 3, 170000, "Bank Transfer", "Line gang wages – August"],
  ["2026-09-10", "Transportation", 4, 64000, "Bank Transfer", "Transformer transport, Waluj to Omerga"],
  ["2026-09-30", "Labour Charges", 4, 150000, "Bank Transfer", "DP erection gang wages – September"],
  ["2026-09-30", "Labour Charges", 3, 150000, "Bank Transfer", "Line gang wages – September"],
  ["2026-10-12", "Material Purchases", 5, 24500, "Cash", "Local cash purchase: binding wire, cement and sundry hardware"],
  ["2026-10-31", "Labour Charges", 4, 160000, "Bank Transfer", "DP erection gang wages – October"],
  ["2026-10-31", "Labour Charges", 5, 110000, "Bank Transfer", "Cable gang wages – October"],
  ["2026-10-31", "Office Expenses", 0, 93500, "Bank Transfer", "Office rent, electricity and staff salaries – Q3"],
  ["2026-11-05", "Transportation", 5, 45000, "Cash", "Cable drum transport to Bhoom"],
  ["2026-11-15", "Transportation", 3, 40000, "Cash", "Material shifting between Paranda sites"],
  ["2026-11-25", "Equipment", 4, 72000, "Cheque", "Hydra crane hire for transformer lifting"],
  ["2026-11-30", "Labour Charges", 5, 110000, "Bank Transfer", "Cable gang wages – November"],
  ["2026-11-30", "Labour Charges", 7, 45000, "Bank Transfer", "AMC technician wages – Quarter 2"],
  ["2026-12-06", "Maintenance", 0, 21500, "UPI", "Oil filtration machine servicing"],
  ["2026-12-15", "Other Expenses", 0, 12800, "UPI", "Safety helmets, belts and gloves for site staff"],
]);

export function seedData(): AppData {
  return structuredClone({
    categories, materials, suppliers, purchases, payments, movements, projects, services, income, expenses,
    company: {
      name: "Parth and Multiservices LLP",
      founder: "Nanasaheb Patil",
      tagline: "Electrical infrastructure contractor for Maharashtra Mahavitaran (MSEDCL)",
      address: "Osmanabad (Dharashiv), Maharashtra 413501",
      phone: "2132153454",
      whatsapp: "912132153454",
      email: "info@parthmultiservices.com",
      instagram: "https://www.instagram.com/parthmultiservices",
      gst: "27AAXFP4410Q1Z2",
    },
    settings: { pageSize: 10, recordedBy: "Nanasaheb Patil", lowStockAlerts: true },
  });
}
