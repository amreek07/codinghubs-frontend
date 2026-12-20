import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { z } from "zod";
import { isAxiosError } from "axios";
import { Mail, MapPin, MessageCircle, Phone, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { Layout } from "@/components/site/Layout";
import { submitContactResponse } from "@/api/response";
import { useFooter } from "@/api/footer";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Coding Hubs Institute | Call 79735-54990" },
      { name: "description", content: "Visit our institute, call, WhatsApp or send an enquiry. We reply within 24 hours." },
      { property: "og:title", content: "Contact Coding Hubs Institute" },
      { property: "og:description", content: "Get in touch for admissions, courses & counselling." },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: ContactPage,
});

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(80),
  phone: z.string().trim().regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit mobile"),
  email: z.string().trim().email("Enter a valid email").max(120),
  message: z.string().trim().min(5, "Please enter your message").max(500),
});

function Field({
  label,
  name,
  error,
  children,
}: {
  label: string;
  name: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="grid gap-1.5">
      <Label htmlFor={name}>{label}</Label>
      {children}
      {error && <p className="text-xs text-destructive">{error}</p>}
    </div>
  );
}

function toTelHref(phone: string) {
  return `tel:${phone.replace(/[^\d+]/g, "")}`;
}

function toWhatsAppHref(phone: string) {
  return `https://wa.me/${phone.replace(/\D/g, "")}`;
}

function ContactPage() {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const { data: footer } = useFooter();
  const phone = footer?.phone || "+91 79735-54990";
  const email = footer?.email || "info@codinghubs.in";
  const address = footer?.address || "Main Bazar, Punjab, India";

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const raw = Object.fromEntries(fd.entries());
    const parsed = schema.safeParse(raw);
    if (!parsed.success) {
      const errs: Record<string, string> = {};
      parsed.error.issues.forEach((issue) => {
        errs[issue.path[0] as string] = issue.message;
      });
      setErrors(errs);
      toast.error("Please fix the highlighted fields");
      return;
    }

    setErrors({});
    setLoading(true);
    try {
      await submitContactResponse({
        ...parsed.data,
        responseType: "general",
      });
      form.reset();
      toast.success("Message sent! We'll get back to you soon.");
    } catch (error) {
      const message = isAxiosError(error)
        ? error.response?.data?.message || "Unable to send your message. Please try again."
        : "Unable to send your message. Please try again.";
      toast.error(message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <Layout>
      <section className="text-white py-14 md:py-20" style={{ background: "var(--gradient-hero)" }}>
        <div className="container-x">
          <div className="text-xs font-bold tracking-[0.2em] uppercase text-gold">Get in Touch</div>
          <h1 className="mt-2 text-3xl md:text-5xl font-extrabold">We're Here to Help</h1>
          <p className="mt-3 text-white/85 max-w-2xl">Have a question? Reach out by phone, WhatsApp, email or the enquiry form. We reply within 24 hours.</p>
        </div>
      </section>

      <section className="container-x -mt-10 relative z-10 pb-16">
        <div className="grid lg:grid-cols-3 gap-4">
          {[
            { icon: Phone, t: "Call Us", v: phone, href: toTelHref(phone), color: "bg-primary text-primary-foreground" },
            { icon: MessageCircle, t: "WhatsApp", v: "Chat with us", href: toWhatsAppHref(phone), color: "bg-success text-success-foreground" },
            { icon: Mail, t: "Email", v: email, href: `mailto:${email}`, color: "bg-gold text-gold-foreground" },
          ].map((c) => (
            <a key={c.t} href={c.href} target={c.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className="rounded-2xl border bg-white p-5 shadow-elegant hover:-translate-y-0.5 transition flex items-center gap-4">
              <div className={`grid h-12 w-12 place-items-center rounded-xl ${c.color}`}><c.icon className="h-5 w-5" /></div>
              <div>
                <div className="text-xs uppercase tracking-wider text-muted-foreground font-bold">{c.t}</div>
                <div className="font-bold">{c.v}</div>
              </div>
            </a>
          ))}
        </div>

        <div className="mt-10 grid lg:grid-cols-[1.4fr_1fr] gap-6">
          <div className="rounded-2xl border bg-white p-6 md:p-8 shadow-sm">
            <h2 className="text-xl font-bold">Send an Enquiry</h2>
            <form onSubmit={onSubmit} className="mt-5 grid gap-4" noValidate>
              <div className="grid sm:grid-cols-2 gap-4">
                <Field label="Name" name="name" error={errors.name}>
                  <Input id="name" name="name" placeholder="Your name" />
                </Field>
                <Field label="Phone" name="phone" error={errors.phone}>
                  <Input id="phone" name="phone" type="tel" placeholder="Mobile number" />
                </Field>
              </div>
              <Field label="Email" name="email" error={errors.email}>
                <Input id="email" name="email" type="email" placeholder="you@example.com" />
              </Field>
              <Field label="Message" name="message" error={errors.message}>
                <Textarea id="message" name="message" rows={4} placeholder="How can we help?" />
              </Field>
              <Button type="submit" variant="cta" size="xl" className="w-fit" disabled={loading}>
                {loading ? "Sending…" : "Send Message"}
              </Button>
            </form>
          </div>

          <aside className="space-y-4">
            <div className="rounded-2xl border bg-white p-6">
              <div className="flex gap-3">
                <MapPin className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                <div>
                  <div className="font-bold">Visit Our Campus</div>
                  <p className="text-sm text-muted-foreground mt-1">{address}</p>
                </div>
              </div>
              <div className="mt-4 flex gap-3">
                <Clock className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                <div>
                  <div className="font-bold">Office Hours</div>
                  <p className="text-sm text-muted-foreground mt-1">Mon–Sat: 9:00 AM — 7:00 PM<br />Sunday: Closed</p>
                </div>
              </div>
            </div>
            <div className="overflow-hidden rounded-2xl border aspect-video">
              <iframe title="Map" src={`https://www.google.com/maps?q=${encodeURIComponent(address)}&output=embed`} className="h-full w-full" loading="lazy" />
            </div>
          </aside>
        </div>
      </section>
    </Layout>
  );
}
