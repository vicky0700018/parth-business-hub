export type CategoryGroup = "Electrical Materials" | "Farm DP Equipment";
export const CATEGORY_GROUPS: CategoryGroup[] = ["Electrical Materials", "Farm DP Equipment"];

export interface Category {
  id: string;
  name: string;
  group: CategoryGroup;
}

export interface Material {
  id: string;
  name: string;
  categoryId: string;
  description: string;
  unit: string;
  /** Stock entered directly on the material. Purchases and stock movements are added on top. */
  openingQty: number;
  minQty: number;
  purchasePrice: number;
  issuePrice: number;
  supplierId: string;
  dateAdded: string;
}

export interface Supplier {
  id: string;
  company: string;
  contact: string;
  address: string;
  phone: string;
  email: string;
  gst: string;
}

export interface LineItem {
  materialId: string;
  qty: number;
}

export interface PurchaseItem extends LineItem {
  unitPrice: number;
}

export const PAYMENT_METHODS = ["NEFT/RTGS", "Cheque", "UPI", "Cash", "Bank Transfer"] as const;
export type PaymentStatus = "Paid" | "Partially Paid" | "Unpaid";

export interface Purchase {
  id: string;
  invoiceNo: string;
  supplierId: string;
  date: string;
  items: PurchaseItem[];
  taxPercent: number;
  otherCharges: number;
  paymentMethod: string;
  notes: string;
}

export interface SupplierPayment {
  id: string;
  supplierId: string;
  /** Invoice this payment settles. Empty = paid on account (applied to the oldest unpaid invoices). */
  purchaseId: string;
  amount: number;
  date: string;
  method: string;
  reference: string;
  remarks: string;
}

export const MOVEMENT_TYPES = [
  "Stock In",
  "Stock Out",
  "Material Usage",
  "Transfer",
  "Damaged",
  "Returned",
] as const;
export type MovementType = (typeof MOVEMENT_TYPES)[number];

export interface StockMovement {
  id: string;
  materialId: string;
  type: MovementType;
  qty: number;
  date: string;
  projectId: string;
  reason: string;
  recordedBy: string;
}

export const PROJECT_STATUSES = [
  "Pending",
  "In Progress",
  "On Hold",
  "Completed",
  "Cancelled",
] as const;
export type ProjectStatus = (typeof PROJECT_STATUSES)[number];

export interface Project {
  id: string;
  name: string;
  client: string;
  location: string;
  description: string;
  startDate: string;
  expectedDate: string;
  actualDate: string;
  budget: number;
  contractValue: number;
  status: ProjectStatus;
}

export const SERVICE_STATUSES = ["Scheduled", "In Progress", "Completed", "Cancelled"] as const;
export type ServiceStatus = (typeof SERVICE_STATUSES)[number];

export interface ServiceRecord {
  id: string;
  projectId: string;
  description: string;
  date: string;
  location: string;
  materials: LineItem[];
  labourExpense: number;
  additionalExpense: number;
  status: ServiceStatus;
  remarks: string;
}

export const INCOME_CATEGORIES = [
  "Project Billing",
  "Advance Received",
  "Service Charges",
  "Material Sale",
  "Other Income",
] as const;

export const EXPENSE_CATEGORIES = [
  "Material Purchases",
  "Labour Charges",
  "Transportation",
  "Equipment",
  "Maintenance",
  "Office Expenses",
  "Other Expenses",
] as const;

export interface MoneyEntry {
  id: string;
  category: string;
  projectId: string;
  amount: number;
  date: string;
  method: string;
  description: string;
}

export interface Company {
  name: string;
  founder: string;
  tagline: string;
  address: string;
  phone: string;
  whatsapp: string;
  email: string;
  instagram: string;
  gst: string;
}

export interface Settings {
  pageSize: number;
  recordedBy: string;
  lowStockAlerts: boolean;
}

export interface AppData {
  categories: Category[];
  materials: Material[];
  suppliers: Supplier[];
  purchases: Purchase[];
  payments: SupplierPayment[];
  movements: StockMovement[];
  projects: Project[];
  services: ServiceRecord[];
  income: MoneyEntry[];
  expenses: MoneyEntry[];
  company: Company;
  settings: Settings;
}
