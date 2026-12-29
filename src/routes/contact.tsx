import { useState, type FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Clock, Mail, MapPin, Phone, Send } from "lucide-react";
import { Button, Field, inputCls, SelectInput, useToast, validateFields, type FieldDef, type Values } from "@/components/erp/ui";
import { contactLinks, IMG, PageHero, Section, SiteLayout } from "@/components/site/layout";
import { pageMeta } from "@/lib/seo";
import { useStore } from "@/lib/erp/store";

export const Route = createFileRoute("/contact")({
  head: () => pageMeta("Contact", "Contact Parth and Multiservices LLP in Osmanabad, Maharashtra for electrical infrastructure projects, material supply and software enquiries."),
  component: Contact,
});

const SUBJECTS = ["Project enquiry", "Material supply", "Maintenance / AMC", "Software demo", "Other"];
const FIELDS: FieldDef[] = [
  { name: "name", label: "Your name", required: true },
  { name: "phone", label: "Phone number", type: "tel", required: true },
  { name: "email", label: "Email", type: "email" },
  { name: "subject", label: "Subject", type: "select", required: true },
  { name: "message", label: "Message", type: "textarea", required: true },
];

function Contact() {
  const { data } = useStore();
  const toast = useToast();
  const c = data.company;
  const links = contactLinks(c);
  const [v, setV] = useState<Values>({ name: "", phone: "", email: "", subject: "", message: "" });
  const [errors, setErrors] = useState<Values>({});
  const set = (k: string, val: string) => setV((x) => ({ ...x, [k]: val }));

  const body = () =>
    `Enquiry for ${c.name}\nName: ${v["name"] ?? ""}\nPhone: ${v["phone"] ?? ""}\nEmail: ${v["email"] || "-"}\nSubject: ${v["subject"] ?? ""}\n\n${v["message"] ?? ""}`;

  const send = (via: "whatsapp" | "email") => {
    const errs = validateFields(FIELDS, v);
    setErrors(errs);
    if (Object.keys(errs).length > 0) {
      toast.error("Please fill in the highlighted fields.");
      return;
    }
    const url =
      via === "whatsapp"
        ? `${links.whatsapp}?text=${encodeURIComponent(body())}`
        : `mailto:${c.email}?subject=${encodeURIComponent(v["subject"] ?? "Enquiry")}&body=${encodeURIComponent(body())}`;
    window.open(url, via === "whatsapp" ? "_blank" : "_self", "noopener");
    toast.success(via === "whatsapp" ? "Opening WhatsApp with your message. Press send there to deliver it." : "Opening your email app with the message ready to send.");
  };

  const info = [
    { icon: MapPin, label: "Office", value: c.address },
    { icon: Phone, label: "Phone / WhatsApp", value: c.phone, href: links.call },
    { icon: Mail, label: "Email", value: c.email, href: `mailto:${c.email}` },
    { icon: Clock, label: "Working hours", value: "Monday to Saturday, 10:00 AM to 6:30 PM" },
  ];

  return (
    <SiteLayout>
      <PageHero eyebrow="Contact" title="Get in touch with our office" text="For project enquiries, material supply, maintenance contracts or a walkthrough of the management software." image={IMG.transformer} />
      <Section>
        <div className="grid gap-8 lg:grid-cols-[1fr_1.2fr]">
          <div className="space-y-4">
            {info.map((i) => (
              <div key={i.label} className="flex gap-4 rounded-2xl border bg-card p-5 shadow-card">
                <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary"><i.icon className="size-5" /></span>
                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">{i.label}</p>
                  {i.href ? (
                    <a href={i.href} className="mt-1 block break-words font-semibold text-navy hover:text-primary">{i.value}</a>
                  ) : (
                    <p className="mt-1 font-semibold text-navy">{i.value}</p>
                  )}
                </div>
              </div>
            ))}
            <div className="overflow-hidden rounded-2xl border shadow-card">
              <iframe
                title="Map of Osmanabad, Maharashtra"
                src="https://www.google.com/maps?q=Osmanabad%2C%20Maharashtra&output=embed"
                loading="lazy"
                className="h-64 w-full border-0"
              />
            </div>
          </div>
          <form
            noValidate
            onSubmit={(e: FormEvent) => {
              e.preventDefault();
              send("whatsapp");
            }}
            className="rounded-2xl border bg-card p-6 shadow-card sm:p-8"
          >
            <h2 className="text-2xl font-extrabold text-navy">Send an enquiry</h2>
            <p className="mt-1 text-sm text-muted-foreground">Your message opens in WhatsApp or your email app, addressed to our office, ready for you to send.</p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <Field label="Your name" required error={errors["name"]}><input className={inputCls} value={v["name"] ?? ""} onChange={(e) => set("name", e.target.value)} autoComplete="name" /></Field>
              <Field label="Phone number" required error={errors["phone"]}><input className={inputCls} type="tel" value={v["phone"] ?? ""} onChange={(e) => set("phone", e.target.value)} autoComplete="tel" /></Field>
              <Field label="Email" error={errors["email"]}><input className={inputCls} type="email" value={v["email"] ?? ""} onChange={(e) => set("email", e.target.value)} autoComplete="email" /></Field>
              <Field label="Subject" required error={errors["subject"]}><SelectInput value={v["subject"] ?? ""} onChange={(x) => set("subject", x)} placeholder="Select a subject" options={SUBJECTS.map((s) => ({ value: s, label: s }))} /></Field>
              <Field label="Message" required error={errors["message"]} className="sm:col-span-2"><textarea rows={5} className={`${inputCls} h-auto py-2`} value={v["message"] ?? ""} onChange={(e) => set("message", e.target.value)} /></Field>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button type="submit" size="lg"><Send className="size-4" /> Send via WhatsApp</Button>
              <Button variant="outline" size="lg" onClick={() => send("email")}><Mail className="size-4" /> Send by Email</Button>
            </div>
          </form>
        </div>
      </Section>
    </SiteLayout>
  );
}
