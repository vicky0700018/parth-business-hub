import { useEffect, useState, type FormEvent } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ArrowLeft, CheckCircle2, Eye, EyeOff, KeyRound, LogIn, WandSparkles, XCircle } from "lucide-react";
import { Button, Field, inputCls, useToast } from "@/components/erp/ui";
import { IMG, Logo, SmartImage } from "@/components/site/media";
import { pageMeta } from "@/lib/seo";
import { DEMO_PASSWORD, DEMO_USER, useStore } from "@/lib/erp/store";

export const Route = createFileRoute("/login")({
  head: () => pageMeta("Admin Login", "Sign in to the Parth and Multiservices LLP inventory and business management software demo."),
  component: Login,
});

function Login() {
  const { login, loggedIn, ready, data } = useStore();
  const navigate = useNavigate();
  const toast = useToast();
  const [user, setUser] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [remember, setRemember] = useState(true);
  const [errors, setErrors] = useState<{ user?: string; password?: string }>({});
  const [status, setStatus] = useState<{ kind: "error" | "success"; text: string } | null>(null);

  useEffect(() => {
    if (ready && loggedIn) void navigate({ to: "/admin", replace: true });
  }, [ready, loggedIn, navigate]);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const errs: { user?: string; password?: string } = {};
    if (!user.trim()) errs.user = "Enter your email or username";
    if (!password) errs.password = "Enter your password";
    setErrors(errs);
    setStatus(null);
    if (errs.user || errs.password) return;
    if (login(user, password, remember)) {
      setStatus({ kind: "success", text: "Login successful. Opening the dashboard…" });
      toast.success("Welcome back, Admin.");
    } else {
      setStatus({ kind: "error", text: "Incorrect username or password. Use the demo credentials shown below." });
    }
  };

  const autofill = () => {
    setUser(DEMO_USER);
    setPassword(DEMO_PASSWORD);
    setErrors({});
    setStatus(null);
  };

  return (
    <div className="grid min-h-screen bg-background lg:grid-cols-2">
      <div className="relative isolate hidden overflow-hidden bg-navy text-navy-foreground lg:block">
        <SmartImage src={IMG.substation} alt="" priority className="absolute inset-0 -z-20 size-full" />
        <div className="absolute inset-0 -z-10 bg-gradient-hero" />
        <div className="absolute inset-0 -z-10 bg-grid" />
        <div className="flex h-full flex-col justify-between p-12">
          <Link to="/" className="flex items-center gap-3">
            <Logo />
            <span className="font-display text-lg font-extrabold">{data.company.name}</span>
          </Link>
          <div>
            <h2 className="max-w-md text-4xl font-extrabold leading-tight">Inventory &amp; Business Management Software</h2>
            <p className="mt-4 max-w-md text-navy-foreground/80">Materials, purchases, suppliers, projects, accounts and reports for an electrical infrastructure contractor.</p>
            <ul className="mt-8 space-y-3 text-sm">
              {["Live stock and low-stock alerts", "Purchase to inventory integration", "Project-wise profit and loss", "Twelve printable business reports"].map((x) => (
                <li key={x} className="flex items-center gap-2.5"><CheckCircle2 className="size-4 text-orange" />{x}</li>
              ))}
            </ul>
          </div>
          <p className="text-xs text-navy-foreground/60">Designed and development by SOSynch Ai Tech</p>
        </div>
      </div>

      <div className="flex items-center justify-center px-4 py-10 sm:px-8">
        <div className="w-full max-w-md">
          <Link to="/" className="inline-flex items-center gap-1.5 text-sm font-semibold text-muted-foreground hover:text-primary"><ArrowLeft className="size-4" /> Back to website</Link>
          <div className="mt-6 flex items-center gap-3 lg:hidden">
            <Logo />
            <span className="font-display text-lg font-extrabold text-navy">{data.company.name}</span>
          </div>
          <h1 className="mt-6 text-3xl font-extrabold text-navy">Admin Login</h1>
          <p className="mt-1 text-sm text-muted-foreground">Sign in to manage inventory, projects and accounts.</p>

          <form onSubmit={submit} noValidate className="mt-7 space-y-4">
            <Field label="Email / Username" required error={errors.user}>
              <input className={inputCls} type="text" autoComplete="username" placeholder="admin@parthmultiservices.com" value={user} onChange={(e) => setUser(e.target.value)} />
            </Field>
            <div>
              <Field label="Password" required error={errors.password}>
                <div className="relative">
                  <input className={`${inputCls} pr-11`} type={show ? "text" : "password"} autoComplete="current-password" placeholder="Enter password" value={password} onChange={(e) => setPassword(e.target.value)} />
                  <button type="button" aria-label={show ? "Hide password" : "Show password"} onClick={() => setShow(!show)} className="absolute right-1 top-1 grid size-8 place-items-center rounded-md text-muted-foreground hover:bg-accent hover:text-foreground">
                    {show ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                  </button>
                </div>
              </Field>
            </div>
            <label className="flex cursor-pointer items-center gap-2 text-sm text-foreground">
              <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} className="size-4 rounded border-input accent-primary" />
              Remember me on this device
            </label>

            {status ? (
              <div role={status.kind === "error" ? "alert" : "status"} className={`flex items-start gap-2.5 rounded-lg border p-3 text-sm font-medium ${status.kind === "error" ? "border-destructive/30 bg-destructive/10 text-destructive" : "border-success/30 bg-success/12 text-success-strong"}`}>
                {status.kind === "error" ? <XCircle className="mt-0.5 size-4 shrink-0" /> : <CheckCircle2 className="mt-0.5 size-4 shrink-0" />}
                {status.text}
              </div>
            ) : null}

            <Button type="submit" size="lg" className="w-full"><LogIn className="size-4" /> Login</Button>
          </form>

          <div className="mt-6 rounded-2xl border border-orange/40 bg-orange/10 p-4">
            <p className="flex items-center gap-2 text-sm font-bold text-navy"><KeyRound className="size-4 text-orange-strong" /> Demo Login Credentials</p>
            <dl className="mt-3 space-y-1.5 text-sm">
              <div className="flex flex-wrap gap-x-2"><dt className="text-muted-foreground">Username:</dt><dd className="break-all font-mono font-semibold text-foreground">{DEMO_USER}</dd></div>
              <div className="flex flex-wrap gap-x-2"><dt className="text-muted-foreground">Password:</dt><dd className="font-mono font-semibold text-foreground">{DEMO_PASSWORD}</dd></div>
            </dl>
            <Button variant="accent" className="mt-4 w-full" onClick={autofill}><WandSparkles className="size-4" /> Auto Fill Demo Credentials</Button>
            <p className="mt-3 text-xs text-muted-foreground">Demonstration login only. Data is saved in this browser.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
