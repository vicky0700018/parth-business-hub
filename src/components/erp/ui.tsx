import {
  createContext, useCallback, useContext, useEffect, useMemo, useState,
  type ButtonHTMLAttributes, type FormEvent, type ReactNode,
} from "react";
import {
  AlertTriangle, ArrowDown, ArrowUp, ArrowUpDown, CheckCircle2, ChevronLeft, ChevronRight, Eye, Inbox,
  Pencil, Search, Trash2, X, XCircle, type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";

/* ---------------- Button ---------------- */
type Variant = "primary" | "outline" | "ghost" | "danger" | "accent" | "navy";
const VARIANTS: Record<Variant, string> = {
  primary: "bg-gradient-electric text-primary-foreground shadow-glow hover:brightness-110",
  outline: "border border-input bg-card text-foreground hover:bg-accent",
  ghost: "text-muted-foreground hover:bg-accent hover:text-foreground",
  danger: "bg-destructive text-destructive-foreground hover:brightness-110",
  accent: "bg-orange text-orange-foreground hover:brightness-105",
  navy: "bg-navy text-navy-foreground hover:bg-navy-deep",
};

export function Button({
  variant = "primary", size = "md", className, type = "button", ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant; size?: "sm" | "md" | "lg" }) {
  return (
    <button
      type={type}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50",
        size === "sm" && "h-8 px-3 text-xs",
        size === "md" && "h-10 px-4 text-sm",
        size === "lg" && "h-12 px-6 text-base",
        VARIANTS[variant],
        className,
      )}
      {...props}
    />
  );
}

/* ---------------- Card / headers ---------------- */
export function Card({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cn("rounded-2xl border bg-card shadow-card", className)}>{children}</div>;
}

export function CardTitle({ title, hint, right }: { title: string; hint?: string; right?: ReactNode }) {
  return (
    <div className="flex items-start justify-between gap-3 border-b px-5 py-4">
      <div className="min-w-0">
        <h3 className="truncate text-base font-bold text-foreground">{title}</h3>
        {hint ? <p className="mt-0.5 text-xs text-muted-foreground">{hint}</p> : null}
      </div>
      {right}
    </div>
  );
}

export function PageHeader({ title, subtitle, children }: { title: string; subtitle: string; children?: ReactNode }) {
  return (
    <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between print:mb-3">
      <div className="min-w-0">
        <h1 className="text-2xl font-extrabold text-navy sm:text-3xl">{title}</h1>
        <p className="mt-1 text-sm text-muted-foreground">{subtitle}</p>
      </div>
      {children ? <div className="flex flex-wrap items-center gap-2 print:hidden">{children}</div> : null}
    </div>
  );
}

/* ---------------- Badge ---------------- */
export type Tone = "blue" | "green" | "orange" | "red" | "gray" | "navy";
const TONES: Record<Tone, string> = {
  blue: "bg-primary/10 text-primary",
  green: "bg-success/12 text-success-strong",
  orange: "bg-orange/20 text-orange-strong",
  red: "bg-destructive/10 text-destructive",
  gray: "bg-muted text-muted-foreground",
  navy: "bg-navy/10 text-navy",
};
const STATUS_TONE: Record<string, Tone> = {
  "In Stock": "green", "Low Stock": "orange", "Out of Stock": "red",
  Paid: "green", "Partially Paid": "orange", Unpaid: "red",
  Pending: "gray", "In Progress": "blue", "On Hold": "orange", Completed: "green", Cancelled: "red",
  Scheduled: "navy",
  "Stock In": "green", Returned: "blue", "Stock Out": "orange", "Material Usage": "navy", Damaged: "red", Transfer: "gray",
};
export function Badge({ children, tone }: { children: string; tone?: Tone }) {
  const t = tone ?? STATUS_TONE[children] ?? "gray";
  return (
    <span className={cn("inline-flex items-center whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-semibold", TONES[t])}>
      {children}
    </span>
  );
}

/* ---------------- Stat card ---------------- */
export function StatCard({
  icon: Icon, label, value, sub, tone = "blue",
}: { icon: LucideIcon; label: string; value: string; sub?: string; tone?: Tone }) {
  return (
    <div className="group rounded-2xl border bg-card p-4 shadow-card transition-all duration-300 hover:-translate-y-0.5 hover:shadow-elegant">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="truncate text-xs font-semibold uppercase tracking-wide text-muted-foreground">{label}</p>
          <p className="mt-2 truncate font-display text-xl font-extrabold text-navy sm:text-2xl">{value}</p>
        </div>
        <span className={cn("grid size-10 shrink-0 place-items-center rounded-xl transition-transform group-hover:scale-110", TONES[tone])}>
          <Icon className="size-5" />
        </span>
      </div>
      {sub ? <p className="mt-2 truncate text-xs text-muted-foreground">{sub}</p> : null}
    </div>
  );
}

/* ---------------- Empty state ---------------- */
export function EmptyState({ title, hint }: { title: string; hint: string }) {
  return (
    <div className="flex flex-col items-center justify-center px-6 py-14 text-center">
      <span className="grid size-14 place-items-center rounded-2xl bg-muted text-muted-foreground">
        <Inbox className="size-7" />
      </span>
      <p className="mt-4 font-semibold text-foreground">{title}</p>
      <p className="mt-1 max-w-sm text-sm text-muted-foreground">{hint}</p>
    </div>
  );
}

/* ---------------- Toasts ---------------- */
interface ToastItem { id: number; kind: "success" | "error"; text: string }
interface ToastApi { success: (text: string) => void; error: (text: string) => void }
const ToastCtx = createContext<ToastApi | null>(null);

export function ToastProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<ToastItem[]>([]);
  const push = useCallback((kind: ToastItem["kind"], text: string) => {
    const id = Date.now() + Math.random();
    setItems((x) => [...x.slice(-3), { id, kind, text }]);
    window.setTimeout(() => setItems((x) => x.filter((t) => t.id !== id)), kind === "error" ? 6000 : 3500);
  }, []);
  const api = useMemo<ToastApi>(
    () => ({ success: (t) => push("success", t), error: (t) => push("error", t) }),
    [push],
  );
  return (
    <ToastCtx.Provider value={api}>
      {children}
      <div className="pointer-events-none fixed inset-x-0 top-4 z-[100] flex flex-col items-center gap-2 px-4 sm:inset-x-auto sm:right-4 sm:items-end print:hidden">
        {items.map((t) => (
          <div
            key={t.id}
            role={t.kind === "error" ? "alert" : "status"}
            className="pointer-events-auto flex w-full max-w-sm animate-pop items-start gap-3 rounded-xl border bg-card p-3.5 shadow-elegant"
          >
            {t.kind === "success" ? (
              <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-success" />
            ) : (
              <XCircle className="mt-0.5 size-5 shrink-0 text-destructive" />
            )}
            <p className="min-w-0 flex-1 text-sm font-medium text-foreground">{t.text}</p>
            <button
              type="button"
              aria-label="Dismiss message"
              className="shrink-0 text-muted-foreground hover:text-foreground"
              onClick={() => setItems((x) => x.filter((i) => i.id !== t.id))}
            >
              <X className="size-4" />
            </button>
          </div>
        ))}
      </div>
    </ToastCtx.Provider>
  );
}
export function useToast(): ToastApi {
  const v = useContext(ToastCtx);
  if (!v) throw new Error("useToast must be used inside ToastProvider");
  return v;
}

/* ---------------- Modal ---------------- */
export function Modal({
  title, subtitle, onClose, children, size = "md",
}: { title: string; subtitle?: string | undefined; onClose: () => void; children: ReactNode; size?: "sm" | "md" | "lg" | "xl" }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center p-0 sm:items-center sm:p-4 print:hidden">
      <div className="absolute inset-0 bg-navy/60 backdrop-blur-sm" onClick={onClose} aria-hidden />
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className={cn(
          "relative flex max-h-[92vh] w-full animate-pop flex-col overflow-hidden rounded-t-2xl bg-card shadow-elegant sm:rounded-2xl",
          size === "sm" && "sm:max-w-md",
          size === "md" && "sm:max-w-2xl",
          size === "lg" && "sm:max-w-4xl",
          size === "xl" && "sm:max-w-6xl",
        )}
      >
        <div className="flex items-start justify-between gap-4 border-b bg-gradient-navy px-5 py-4 text-navy-foreground">
          <div className="min-w-0">
            <h2 className="truncate text-lg font-bold">{title}</h2>
            {subtitle ? <p className="mt-0.5 truncate text-xs text-navy-foreground/70">{subtitle}</p> : null}
          </div>
          <button
            type="button"
            aria-label="Close"
            onClick={onClose}
            className="grid size-8 shrink-0 place-items-center rounded-lg text-navy-foreground/80 transition-colors hover:bg-navy-foreground/10 hover:text-navy-foreground"
          >
            <X className="size-5" />
          </button>
        </div>
        <div className="overflow-y-auto p-5">{children}</div>
      </div>
    </div>
  );
}

export function ConfirmDialog({
  title, message, confirmLabel = "Delete", onConfirm, onCancel,
}: { title: string; message: string; confirmLabel?: string; onConfirm: () => void; onCancel: () => void }) {
  return (
    <Modal title={title} onClose={onCancel} size="sm">
      <div className="flex gap-3">
        <span className="grid size-10 shrink-0 place-items-center rounded-full bg-destructive/10 text-destructive">
          <AlertTriangle className="size-5" />
        </span>
        <p className="text-sm text-foreground">{message}</p>
      </div>
      <div className="mt-6 flex justify-end gap-2">
        <Button variant="outline" onClick={onCancel}>Cancel</Button>
        <Button variant="danger" onClick={onConfirm}>{confirmLabel}</Button>
      </div>
    </Modal>
  );
}

/* ---------------- Form controls ---------------- */
export const inputCls =
  "h-10 w-full rounded-lg border border-input bg-card px-3 text-sm text-foreground shadow-xs transition-colors placeholder:text-muted-foreground/70 focus:border-primary focus:outline-hidden focus:ring-3 focus:ring-primary/15 disabled:bg-muted disabled:text-muted-foreground";

export function Field({
  label, error, hint, required, children, className,
}: { label: string; error?: string | undefined; hint?: string | undefined; required?: boolean | undefined; children: ReactNode; className?: string }) {
  return (
    <label className={cn("block", className)}>
      <span className="mb-1.5 block text-xs font-semibold text-foreground">
        {label}
        {required ? <span className="text-destructive"> *</span> : null}
      </span>
      {children}
      {error ? (
        <span className="mt-1 block text-xs font-medium text-destructive">{error}</span>
      ) : hint ? (
        <span className="mt-1 block text-xs text-muted-foreground">{hint}</span>
      ) : null}
    </label>
  );
}

export interface Opt { value: string; label: string; group?: string }

export function SelectInput({
  value, onChange, options, placeholder, className, disabled, ariaLabel,
}: {
  value: string; onChange: (v: string) => void; options: Opt[]; placeholder?: string | undefined;
  className?: string; disabled?: boolean; ariaLabel?: string;
}) {
  const groups = [...new Set(options.map((o) => o.group ?? ""))];
  return (
    <select
      value={value}
      disabled={disabled}
      aria-label={ariaLabel}
      onChange={(e) => onChange(e.target.value)}
      className={cn(inputCls, "cursor-pointer pr-8", className)}
    >
      {placeholder !== undefined ? <option value="">{placeholder}</option> : null}
      {groups.map((g) =>
        g ? (
          <optgroup key={g} label={g}>
            {options.filter((o) => o.group === g).map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
          </optgroup>
        ) : (
          options.filter((o) => !o.group).map((o) => <option key={o.value} value={o.value}>{o.label}</option>)
        ),
      )}
    </select>
  );
}

export interface FieldDef {
  name: string;
  label: string;
  type?: "text" | "number" | "date" | "select" | "textarea" | "email" | "tel";
  options?: Opt[];
  required?: boolean;
  min?: number;
  step?: string;
  placeholder?: string;
  hint?: string;
  wide?: boolean;
  disabled?: boolean;
}
export type Values = Record<string, string>;

export function validateFields(fields: FieldDef[], v: Values): Values {
  const errors: Values = {};
  for (const f of fields) {
    const raw = (v[f.name] ?? "").trim();
    if (f.required && !raw) {
      errors[f.name] = `${f.label} is required`;
      continue;
    }
    if (!raw) continue;
    if (f.type === "number") {
      const n = Number(raw);
      const min = f.min ?? 0;
      if (!Number.isFinite(n)) errors[f.name] = "Enter a valid number";
      else if (n < min) errors[f.name] = `Must be ${min} or more`;
    }
    if (f.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(raw)) errors[f.name] = "Enter a valid email address";
    if (f.type === "tel" && !/^[0-9+\-\s]{7,15}$/.test(raw)) errors[f.name] = "Enter a valid phone number";
  }
  return errors;
}

export function RecordForm({
  fields, initial, onSubmit, onCancel, submitLabel = "Save", validate, children,
}: {
  fields: FieldDef[] | ((v: Values) => FieldDef[]);
  initial: Values;
  onSubmit: (v: Values) => void;
  onCancel: () => void;
  submitLabel?: string;
  validate?: (v: Values) => Values;
  children?: (v: Values) => ReactNode;
}) {
  const [values, setValues] = useState<Values>(initial);
  const [errors, setErrors] = useState<Values>({});
  const defs = typeof fields === "function" ? fields(values) : fields;
  const set = (name: string, value: string) => {
    setValues((x) => ({ ...x, [name]: value }));
    setErrors((x) => {
      const { [name]: _removed, ...rest } = x;
      return rest;
    });
  };
  const submit = (e: FormEvent) => {
    e.preventDefault();
    const errs = { ...validateFields(defs, values), ...(validate ? validate(values) : {}) };
    setErrors(errs);
    if (Object.keys(errs).length === 0) onSubmit(values);
  };
  return (
    <form onSubmit={submit} noValidate>
      <div className="grid gap-4 sm:grid-cols-2">
        {defs.map((f) => {
          const value = values[f.name] ?? "";
          return (
            <Field
              key={f.name}
              label={f.label}
              required={f.required}
              error={errors[f.name]}
              hint={f.hint}
              className={f.wide || f.type === "textarea" ? "sm:col-span-2" : ""}
            >
              {f.type === "select" ? (
                <SelectInput
                  value={value}
                  onChange={(v) => set(f.name, v)}
                  options={f.options ?? []}
                  placeholder={f.placeholder ?? "Select…"}
                  disabled={f.disabled ?? false}
                />
              ) : f.type === "textarea" ? (
                <textarea
                  value={value}
                  rows={3}
                  placeholder={f.placeholder}
                  onChange={(e) => set(f.name, e.target.value)}
                  className={cn(inputCls, "h-auto py-2")}
                />
              ) : (
                <input
                  type={f.type ?? "text"}
                  value={value}
                  min={f.type === "number" ? (f.min ?? 0) : undefined}
                  step={f.type === "number" ? (f.step ?? "any") : undefined}
                  placeholder={f.placeholder}
                  disabled={f.disabled}
                  onChange={(e) => set(f.name, e.target.value)}
                  className={inputCls}
                />
              )}
            </Field>
          );
        })}
      </div>
      {children ? children(values) : null}
      <div className="mt-6 flex justify-end gap-2 border-t pt-4">
        <Button variant="outline" onClick={onCancel}>Cancel</Button>
        <Button type="submit">{submitLabel}</Button>
      </div>
    </form>
  );
}

/* ---------------- Details ---------------- */
export function DetailGrid({ items }: { items: [string, ReactNode][] }) {
  return (
    <dl className="grid gap-x-6 gap-y-4 sm:grid-cols-2">
      {items.map(([k, v]) => (
        <div key={k} className="min-w-0">
          <dt className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">{k}</dt>
          <dd className="mt-1 break-words text-sm font-medium text-foreground">{v === "" ? "—" : v}</dd>
        </div>
      ))}
    </dl>
  );
}

/* ---------------- Data table ---------------- */
export interface Column<T> {
  key: string;
  header: string;
  cell: (row: T) => ReactNode;
  sort?: (row: T) => string | number;
  align?: "right";
  className?: string;
}

export function DataTable<T>({
  rows, columns, rowKey, search, searchPlaceholder = "Search…", filters, pageSize = 10, emptyTitle, emptyHint,
  onView, onEdit, onDelete, locked, initialSort, footer, noun = "record",
}: {
  rows: T[];
  columns: Column<T>[];
  rowKey: (row: T) => string;
  search?: (row: T) => string;
  searchPlaceholder?: string;
  filters?: ReactNode;
  pageSize?: number;
  emptyTitle: string;
  emptyHint: string;
  onView?: (row: T) => void;
  onEdit?: (row: T) => void;
  onDelete?: (row: T) => void;
  /** Rows created by another module (for example a purchase receipt): shown without edit and delete. */
  locked?: (row: T) => boolean;
  initialSort?: { key: string; dir: "asc" | "desc" };
  footer?: ReactNode;
  noun?: string;
}) {
  const [q, setQ] = useState("");
  const [sort, setSort] = useState(initialSort ?? null);
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    const needle = q.trim().toLowerCase();
    let out = needle && search ? rows.filter((r) => search(r).toLowerCase().includes(needle)) : rows;
    const col = sort ? columns.find((c) => c.key === sort.key) : undefined;
    if (col?.sort && sort) {
      const get = col.sort;
      const dir = sort.dir === "asc" ? 1 : -1;
      out = [...out].sort((a, b) => {
        const x = get(a);
        const y = get(b);
        return (typeof x === "number" && typeof y === "number" ? x - y : String(x).localeCompare(String(y))) * dir;
      });
    }
    return out;
  }, [rows, q, sort, columns, search]);

  const pages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const current = Math.min(page, pages);
  const visible = filtered.slice((current - 1) * pageSize, current * pageSize);
  const hasActions = Boolean(onView || onEdit || onDelete);

  return (
    <Card>
      {search || filters ? (
        <div className="flex flex-col gap-3 border-b p-4 lg:flex-row lg:items-center print:hidden">
          {search ? (
            <div className="relative w-full lg:max-w-xs">
              <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <input
                type="search"
                value={q}
                aria-label={searchPlaceholder}
                placeholder={searchPlaceholder}
                onChange={(e) => {
                  setQ(e.target.value);
                  setPage(1);
                }}
                className={cn(inputCls, "pl-9")}
              />
            </div>
          ) : null}
          {filters ? <div className="flex flex-1 flex-wrap items-center gap-2">{filters}</div> : null}
        </div>
      ) : null}

      {filtered.length === 0 ? (
        <EmptyState title={emptyTitle} hint={rows.length === 0 ? emptyHint : "No records match your search or filters. Try clearing them."} />
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-max text-left text-sm">
            <thead>
              <tr className="border-b bg-muted/60 text-xs uppercase tracking-wide text-muted-foreground">
                {columns.map((c) => {
                  const active = sort?.key === c.key;
                  return (
                    <th key={c.key} scope="col" className={cn("px-4 py-3 font-semibold", c.align === "right" && "text-right")}>
                      {c.sort ? (
                        <button
                          type="button"
                          onClick={() => setSort(active && sort?.dir === "asc" ? { key: c.key, dir: "desc" } : { key: c.key, dir: "asc" })}
                          className={cn("inline-flex items-center gap-1 uppercase tracking-wide hover:text-foreground", active && "text-primary")}
                        >
                          {c.header}
                          {active ? (sort?.dir === "asc" ? <ArrowUp className="size-3" /> : <ArrowDown className="size-3" />) : <ArrowUpDown className="size-3 opacity-40" />}
                        </button>
                      ) : (
                        c.header
                      )}
                    </th>
                  );
                })}
                {hasActions ? <th scope="col" className="px-4 py-3 text-right font-semibold print:hidden">Actions</th> : null}
              </tr>
            </thead>
            <tbody className="divide-y">
              {visible.map((row) => {
                const isLocked = locked ? locked(row) : false;
                return (
                  <tr key={rowKey(row)} className="transition-colors hover:bg-accent/50">
                    {columns.map((c) => (
                      <td key={c.key} className={cn("px-4 py-3 align-middle", c.align === "right" && "text-right tabular-nums", c.className)}>
                        {c.cell(row)}
                      </td>
                    ))}
                    {hasActions ? (
                      <td className="px-4 py-3 print:hidden">
                        <div className="flex justify-end gap-1">
                          {onView ? <IconButton icon={Eye} label="View" onClick={() => onView(row)} /> : null}
                          {onEdit && !isLocked ? <IconButton icon={Pencil} label="Edit" tone="orange" onClick={() => onEdit(row)} /> : null}
                          {onDelete && !isLocked ? <IconButton icon={Trash2} label="Delete" tone="red" onClick={() => onDelete(row)} /> : null}
                        </div>
                      </td>
                    ) : null}
                  </tr>
                );
              })}
            </tbody>
            {footer ? <tfoot className="border-t-2 bg-muted/60 text-sm font-bold text-navy">{footer}</tfoot> : null}
          </table>
        </div>
      )}

      {filtered.length > 0 ? (
        <div className="flex flex-col items-center justify-between gap-3 border-t px-4 py-3 text-xs text-muted-foreground sm:flex-row print:hidden">
          <span>
            Showing {(current - 1) * pageSize + 1}–{Math.min(current * pageSize, filtered.length)} of {filtered.length} {noun}
            {filtered.length === 1 ? "" : "s"}
          </span>
          {pages > 1 ? (
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" disabled={current === 1} onClick={() => setPage(current - 1)}>
                <ChevronLeft className="size-4" /> Prev
              </Button>
              <span className="font-semibold text-foreground">Page {current} of {pages}</span>
              <Button variant="outline" size="sm" disabled={current === pages} onClick={() => setPage(current + 1)}>
                Next <ChevronRight className="size-4" />
              </Button>
            </div>
          ) : null}
        </div>
      ) : null}
    </Card>
  );
}

export function IconButton({
  icon: Icon, label, onClick, tone = "blue",
}: { icon: LucideIcon; label: string; onClick: () => void; tone?: "blue" | "orange" | "red" }) {
  return (
    <button
      type="button"
      title={label}
      aria-label={label}
      onClick={onClick}
      className={cn(
        "grid size-8 place-items-center rounded-lg transition-all hover:scale-110",
        tone === "blue" && "text-primary hover:bg-primary/10",
        tone === "orange" && "text-orange-strong hover:bg-orange/20",
        tone === "red" && "text-destructive hover:bg-destructive/10",
      )}
    >
      <Icon className="size-4" />
    </button>
  );
}

/* ---------------- Tabs ---------------- */
export function Tabs<T extends string>({
  tabs, value, onChange,
}: { tabs: { id: T; label: string; count?: number }[]; value: T; onChange: (id: T) => void }) {
  return (
    <div role="tablist" className="mb-5 flex gap-1 overflow-x-auto rounded-xl border bg-card p-1 shadow-card print:hidden">
      {tabs.map((t) => (
        <button
          key={t.id}
          type="button"
          role="tab"
          aria-selected={value === t.id}
          onClick={() => onChange(t.id)}
          className={cn(
            "flex shrink-0 items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition-all",
            value === t.id ? "bg-navy text-navy-foreground shadow-card" : "text-muted-foreground hover:bg-accent hover:text-foreground",
          )}
        >
          {t.label}
          {t.count !== undefined ? (
            <span className={cn("rounded-full px-1.5 text-xs", value === t.id ? "bg-navy-foreground/20" : "bg-muted")}>{t.count}</span>
          ) : null}
        </button>
      ))}
    </div>
  );
}
