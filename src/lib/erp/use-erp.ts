import { useCallback, useMemo } from "react";
import { useToast, type Opt } from "@/components/erp/ui";
import { stockMap } from "./calc";
import { useStore } from "./store";
import type { AppData } from "./types";

/** Store plus the lookups and select options every admin screen needs. */
export function useErp() {
  const store = useStore();
  const toast = useToast();
  const d = store.data;

  const maps = useMemo(
    () => ({
      material: new Map(d.materials.map((m) => [m.id, m])),
      project: new Map(d.projects.map((p) => [p.id, p])),
      supplier: new Map(d.suppliers.map((s) => [s.id, s])),
      category: new Map(d.categories.map((c) => [c.id, c])),
      purchase: new Map(d.purchases.map((p) => [p.id, p])),
    }),
    [d],
  );
  const stock = useMemo(() => stockMap(d), [d]);

  const opts = useMemo(() => {
    const materials: Opt[] = d.materials.map((m) => ({ value: m.id, label: `${m.name} (${m.id})` }));
    const projects: Opt[] = d.projects.map((p) => ({ value: p.id, label: `${p.id} · ${p.name}` }));
    const suppliers: Opt[] = d.suppliers.map((s) => ({ value: s.id, label: s.company }));
    const categories: Opt[] = d.categories.map((c) => ({ value: c.id, label: c.name, group: c.group }));
    return { materials, projects, suppliers, categories };
  }, [d]);

  const { update } = store;
  /** Applies a change and shows the matching toast. Returns true when it was saved. */
  const save = useCallback(
    (fn: (d: AppData) => AppData, message: string) => {
      const error = update(fn);
      if (error) toast.error(error);
      else toast.success(message);
      return !error;
    },
    [update, toast],
  );

  return {
    ...store,
    d,
    toast,
    maps,
    stock,
    opts,
    save,
    pageSize: d.settings.pageSize,
    matName: (id: string) => maps.material.get(id)?.name ?? "Unknown material",
    unit: (id: string) => maps.material.get(id)?.unit ?? "",
    projName: (id: string) => (id ? (maps.project.get(id)?.name ?? "Unknown project") : "—"),
    supName: (id: string) => maps.supplier.get(id)?.company ?? "Unknown supplier",
    catName: (id: string) => maps.category.get(id)?.name ?? "Uncategorised",
  };
}

export const opt = (values: readonly string[]): Opt[] => values.map((v) => ({ value: v, label: v }));
