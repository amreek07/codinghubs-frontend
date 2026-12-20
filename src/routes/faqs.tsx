import { createFileRoute, Link } from "@tanstack/react-router";
import { ChevronDown, HelpCircle, MessageCircle, Phone } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Layout } from "@/components/site/Layout";

export const Route = createFileRoute("/faqs")({
  head: () => ({
    meta: [
      { title: "FAQs — Admissions, Fees, Courses | Coding Hubs Institute" },
      { name: "description", content: "Answers to common questions about admission, fees, eligibility, placements, scholarships, EMI, hostel, distance degrees & more at Coding Hubs Institute." },
      { property: "og:title", content: "Frequently Asked Questions — Coding Hubs Institute" },
      { property: "og:description", content: "All your questions about courses, admission, fees & career support answered." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/faqs" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/faqs" }],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: FAQ_ITEMS.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      }),
    }],
  }),
  component: FAQsPage,
});

const FAQ_ITEMS = [
  { cat: "Admission", q: "How can I take admission at Coding Hubs Institute?", a: "You can fill our Online Admission Form on the Admission page, or visit our campus. Our counsellor will guide you through course selection, documents, and fee payment. Call 79735-54990 for instant help." },
  { cat: "Admission", q: "What documents are required for admission?", a: "10th & 12th mark sheets, Aadhaar card, 2 passport photos, and last qualifying degree (for university courses). Distance mode may need additional forms — we help with everything." },
  { cat: "Admission", q: "Are admissions open for 2026-27?", a: "Yes! Admissions for the 2026-27 session are currently open for all Computer Courses and University Degree programs. Limited seats — early registration recommended." },
  { cat: "Fees", q: "Is EMI or instalment option available?", a: "Yes. Fees can be paid in easy monthly / quarterly instalments. No-cost EMI is available on many courses. Ask our counsellor for details." },
  { cat: "Fees", q: "Do you offer scholarships?", a: "Yes — merit-based scholarships (top scorers in 10th/12th), need-based scholarships, and sibling discount. Girl-student scholarships also available on select courses." },
  { cat: "Fees", q: "Are university course fees the same as institute fees?", a: "University fees are set by the respective universities. We charge a small guidance & study-support fee. Total cost is transparent — no hidden charges." },
  { cat: "Courses", q: "Which computer course is best for a job?", a: "For quick jobs: Tally with GST, Digital Marketing, Graphic Designing. For long-term IT careers: PGDCA + Programming, or a BCA/MCA degree. Free counselling helps you pick." },
  { cat: "Courses", q: "Can I do a course while working?", a: "Yes — we offer flexible morning, evening, and weekend batches. Online / distance mode is available for university degrees." },
  { cat: "Courses", q: "Do you provide course certificates?", a: "Yes. Computer courses get institute + government-recognised certificates. University degrees are issued directly by the affiliated university (UGC-approved)." },
  { cat: "Placement", q: "Do you provide 100% placement?", a: "We provide 100% placement assistance — resume building, mock interviews, job referrals, and connections with our 150+ hiring partners. Final selection depends on your performance." },
  { cat: "Placement", q: "What is the average salary after your courses?", a: "Freshers typically start at ₹1.8 - ₹3.5 LPA (computer courses) and ₹2.5 - ₹6 LPA (BCA/MCA/MBA). Skilled students in digital marketing / web dev have crossed ₹5 LPA." },
  { cat: "General", q: "Do you offer online classes?", a: "Yes. All computer courses have optional online mode via Zoom / Google Meet. University distance-mode degrees are fully online with recorded lectures." },
  { cat: "General", q: "Where is Coding Hubs Institute located?", a: "Near Old PNB Bank, VPO Lambi, Distt. Sri Muktsar Sahib, Punjab. See the map on our Contact page or call 79735-54990 for directions." },
  { cat: "General", q: "Is hostel facility available?", a: "We do not run an in-house hostel, but we help outstation students find nearby verified PGs at student-friendly rates." },
];

function FAQsPage() {
  const [open, setOpen] = useState<number | null>(0);
  const cats = Array.from(new Set(FAQ_ITEMS.map((f) => f.cat)));

  return (
    <Layout>
      <section className="relative text-white" style={{ background: "var(--gradient-hero)" }}>
        <div className="container-x py-14 md:py-20 text-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-gold/20 border border-gold/40 px-3 py-1 text-xs font-semibold text-gold">
            <HelpCircle className="h-3.5 w-3.5" /> Got Questions?
          </div>
          <h1 className="mt-4 text-3xl md:text-5xl font-extrabold">Frequently Asked Questions</h1>
          <p className="mt-3 text-white/85 max-w-xl mx-auto">Everything you need to know about admission, fees, courses & placements.</p>
        </div>
      </section>

      <section className="container-x py-14">
        {cats.map((cat) => (
          <div key={cat} className="mb-10">
            <h2 className="text-xl md:text-2xl font-extrabold mb-4 flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-gold" /> {cat}
            </h2>
            <div className="space-y-3">
              {FAQ_ITEMS.map((f, i) => {
                if (f.cat !== cat) return null;
                const isOpen = open === i;
                return (
                  <div key={i} className={`rounded-xl border bg-card overflow-hidden transition ${isOpen ? "border-primary shadow-elegant" : "hover:border-primary/40"}`}>
                    <button
                      onClick={() => setOpen(isOpen ? null : i)}
                      className="w-full flex items-center justify-between gap-4 p-5 text-left"
                    >
                      <span className="font-semibold text-sm md:text-base">{f.q}</span>
                      <ChevronDown className={`h-5 w-5 shrink-0 text-primary transition ${isOpen ? "rotate-180" : ""}`} />
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-5 text-sm text-muted-foreground leading-relaxed">{f.a}</div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        ))}

        <div className="mt-12 rounded-3xl p-8 md:p-10 text-white text-center" style={{ background: "var(--gradient-primary)" }}>
          <h3 className="text-2xl md:text-3xl font-extrabold">Still have questions?</h3>
          <p className="mt-2 text-white/85">Talk to our counsellor — free of cost.</p>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <Button asChild variant="cta" size="lg"><a href="tel:+917973554990"><Phone className="h-4 w-4" /> Call 79735-54990</a></Button>
            <Button asChild variant="gold" size="lg"><a href="https://wa.me/917973554990" target="_blank" rel="noreferrer"><MessageCircle className="h-4 w-4" /> WhatsApp</a></Button>
            <Button asChild variant="hero" size="lg"><Link to="/admission">Apply Now</Link></Button>
          </div>
        </div>
      </section>
    </Layout>
  );
}
