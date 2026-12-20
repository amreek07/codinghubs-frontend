import { createFileRoute } from "@tanstack/react-router";
import { Mail, MapPin, MessageCircle, Phone, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { Layout } from "@/components/site/Layout";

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

function ContactPage() {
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
            { icon: Phone, t: "Call Us", v: "+91 79735-54990", href: "tel:+917973554990", color: "bg-primary text-primary-foreground" },
            { icon: MessageCircle, t: "WhatsApp", v: "Chat with us", href: "https://wa.me/917973554990", color: "bg-success text-success-foreground" },
            { icon: Mail, t: "Email", v: "info@codinghubs.in", href: "mailto:info@codinghubs.in", color: "bg-gold text-gold-foreground" },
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
            <form onSubmit={(e) => { e.preventDefault(); toast.success("Message sent! We'll get back to you soon."); (e.currentTarget as HTMLFormElement).reset(); }} className="mt-5 grid gap-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="grid gap-1.5"><Label>Name</Label><Input required name="name" placeholder="Your name" /></div>
                <div className="grid gap-1.5"><Label>Phone</Label><Input required name="phone" type="tel" placeholder="Mobile number" /></div>
              </div>
              <div className="grid gap-1.5"><Label>Email</Label><Input name="email" type="email" placeholder="you@example.com" /></div>
              <div className="grid gap-1.5"><Label>Message</Label><Textarea required rows={4} name="message" placeholder="How can we help?" /></div>
              <Button type="submit" variant="cta" size="xl" className="w-fit">Send Message</Button>
            </form>
          </div>

          <aside className="space-y-4">
            <div className="rounded-2xl border bg-white p-6">
              <div className="flex gap-3">
                <MapPin className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                <div>
                  <div className="font-bold">Visit Our Campus</div>
                  <p className="text-sm text-muted-foreground mt-1">Main Bazar, Punjab, India</p>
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
              <iframe title="Map" src="https://www.google.com/maps?q=Punjab,India&output=embed" className="h-full w-full" loading="lazy" />
            </div>
          </aside>
        </div>
      </section>
    </Layout>
  );
}
