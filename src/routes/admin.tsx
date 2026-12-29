import { useEffect, useState } from "react";
import { createFileRoute, Link, Outlet, useNavigate, useRouterState } from "@tanstack/react-router";
import {
  ArrowLeftRight, BarChart3, Bell, Boxes, ExternalLink, FolderKanban, LayoutDashboard, LogOut, Menu,
  PanelLeftClose, PanelLeftOpen, Settings, ShoppingCart, TrendingUp, Truck, Wallet, Wrench, X,
} from "lucide-react";
import { Logo } from "@/components/site/media";
import { useToast } from "@/components/erp/ui";
import { lowStock } from "@/lib/erp/calc";
import { fmtDate, todayISO } from "@/lib/erp/format";
import { pageMeta } from "@/lib/seo";
import { DEMO_USER, useStore } from "@/lib/erp/store";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/admin")({
  head: () => pageMeta("Admin Panel", "Inventory and business management software for Parth and Multiservices LLP.", false),
  component: AdminLayout,
});

const NAV = [
  { to: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { to: "/admin/inventory", label: "Inventory", icon: Boxes },
  { to: "/admin/purchases", label: "Purchases", icon: ShoppingCart },
  { to: "/admin/suppliers", label: "Suppliers", icon: Truck },
  { to: "/admin/stock", label: "Stock Management", icon: ArrowLeftRight },
  { to: "/admin/projects", label: "Projects", icon: FolderKanban },
  { to: "/admin/service-history", label: "Service History", icon: Wrench },
  { to: "/admin/accounts", label: "Accounts", icon: Wallet },
  { to: "/admin/profit-loss", label: "Profit & Loss", icon: TrendingUp },
  { to: "/admin/reports", label: "Reports", icon: BarChart3 },
  { to: "/admin/settings", label: "Settings", icon: Settings },
] as const;

function AdminLayout() {
  const { ready, loggedIn, logout, data } = useStore();
  const navigate = useNavigate();
  const toast = useToast();
  const path = useRouterState({ select: (s) => s.location.pathname });
  const [collapsed, setCollapsed] = useState(false);
  const [mobile, setMobile] = useState(false);

  useEffect(() => {
    if (ready && !loggedIn) void navigate({ to: "/login", replace: true });
  }, [ready, loggedIn, navigate]);
  useEffect(() => setMobile(false), [path]);

  if (!ready || !loggedIn) {
    return (
      <div className="grid min-h-screen place-items-center bg-background">
        <div className="flex flex-col items-center gap-3 text-muted-foreground">
          <span className="size-10 animate-spin rounded-full border-4 border-primary/20 border-t-primary" />
          <p className="text-sm font-medium">{ready ? "Redirecting to login…" : "Loading the software…"}</p>
        </div>
      </div>
    );
  }

  const clean = path.replace(/\/$/, "") || "/admin";
  const current = NAV.find((n) => n.to === clean) ?? NAV[0];
  const alerts = data.settings.lowStockAlerts ? lowStock(data).length : 0;

  const doLogout = () => {
    logout();
    toast.success("You have been logged out.");
    void navigate({ to: "/login" });
  };

  const sidebar = (compact: boolean) => (
    <div className="flex h-full flex-col bg-gradient-navy text-navy-foreground">
      <div className={cn("flex h-16 shrink-0 items-center gap-3 border-b border-navy-foreground/10 px-4", compact && "justify-center px-0")}>
        <Logo className="size-9" />
        {!compact ? (
          <div className="min-w-0 leading-tight">
            <p className="truncate font-display text-sm font-extrabold">Parth &amp; Multiservices</p>
            <p className="truncate text-[11px] text-navy-foreground/60">Business Management</p>
          </div>
        ) : null}
      </div>
      <nav className="flex-1 space-y-1 overflow-y-auto p-3" aria-label="Admin">
        {NAV.map((n) => {
          const active = n.to === current.to;
          return (
            <Link
              key={n.to}
              to={n.to}
              title={compact ? n.label : undefined}
              aria-current={active ? "page" : undefined}
              className={cn(
                "group relative flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-200",
                compact && "justify-center px-0",
                active ? "bg-primary text-primary-foreground shadow-glow" : "text-navy-foreground/70 hover:bg-navy-foreground/10 hover:text-navy-foreground",
              )}
            >
              <n.icon className="size-5 shrink-0" />
              {!compact ? <span className="truncate">{n.label}</span> : null}
              {active && !compact ? <span className="absolute right-2 size-1.5 rounded-full bg-orange" /> : null}
            </Link>
          );
        })}
      </nav>
      <div className="space-y-1 border-t border-navy-foreground/10 p-3">
        <Link to="/" title="View website" className={cn("flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-navy-foreground/70 hover:bg-navy-foreground/10 hover:text-navy-foreground", compact && "justify-center px-0")}>
          <ExternalLink className="size-5 shrink-0" />
          {!compact ? "View Website" : null}
        </Link>
        <button type="button" title="Logout" onClick={doLogout} className={cn("flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-navy-foreground/70 hover:bg-destructive hover:text-destructive-foreground", compact && "justify-center px-0")}>
          <LogOut className="size-5 shrink-0" />
          {!compact ? "Logout" : null}
        </button>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-background">
      <aside className={cn("sticky top-0 hidden h-screen shrink-0 transition-[width] duration-300 lg:block print:hidden", collapsed ? "w-18" : "w-64")}>
        {sidebar(collapsed)}
      </aside>
      {mobile ? (
        <div className="fixed inset-0 z-40 lg:hidden print:hidden">
          <div className="absolute inset-0 bg-navy/60 backdrop-blur-sm" onClick={() => setMobile(false)} aria-hidden />
          <aside className="relative h-full w-72 max-w-[85vw] animate-pop shadow-elegant">
            {sidebar(false)}
            <button type="button" aria-label="Close menu" onClick={() => setMobile(false)} className="absolute right-3 top-4 grid size-8 place-items-center rounded-lg text-navy-foreground/80 hover:bg-navy-foreground/10">
              <X className="size-5" />
            </button>
          </aside>
        </div>
      ) : null}

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b bg-card/90 px-4 backdrop-blur-md sm:px-6 print:hidden">
          <button type="button" aria-label="Open menu" onClick={() => setMobile(true)} className="grid size-10 place-items-center rounded-lg border text-navy lg:hidden">
            <Menu className="size-5" />
          </button>
          <button type="button" aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"} onClick={() => setCollapsed(!collapsed)} className="hidden size-10 place-items-center rounded-lg border text-navy transition-colors hover:bg-accent lg:grid">
            {collapsed ? <PanelLeftOpen className="size-5" /> : <PanelLeftClose className="size-5" />}
          </button>
          <div className="min-w-0 flex-1">
            <p className="truncate font-display text-base font-bold text-navy">{current.label}</p>
            <p className="hidden truncate text-xs text-muted-foreground sm:block">{data.company.name} · {fmtDate(todayISO())}</p>
          </div>
          <Link to="/admin/stock" aria-label={`${alerts} low-stock alerts`} title="Low-stock alerts" className="relative grid size-10 place-items-center rounded-lg border text-navy transition-colors hover:bg-accent">
            <Bell className="size-5" />
            {alerts > 0 ? <span className="absolute -right-1 -top-1 grid min-w-5 place-items-center rounded-full bg-destructive px-1 text-[11px] font-bold text-destructive-foreground">{alerts}</span> : null}
          </Link>
          <div className="hidden items-center gap-2.5 rounded-lg border px-2.5 py-1.5 md:flex">
            <span className="grid size-8 place-items-center rounded-full bg-gradient-electric text-xs font-bold text-primary-foreground">NP</span>
            <div className="leading-tight">
              <p className="text-sm font-semibold text-navy">Administrator</p>
              <p className="text-[11px] text-muted-foreground">{DEMO_USER}</p>
            </div>
          </div>
          <button type="button" onClick={doLogout} className="inline-flex h-10 items-center gap-2 rounded-lg border px-3 text-sm font-semibold text-navy transition-colors hover:border-destructive hover:bg-destructive hover:text-destructive-foreground">
            <LogOut className="size-4" /> <span className="hidden sm:inline">Logout</span>
          </button>
        </header>
        <main className="min-w-0 flex-1 p-4 sm:p-6 lg:p-8 print:p-0">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
