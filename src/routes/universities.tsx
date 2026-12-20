import { createFileRoute, Link } from "@tanstack/react-router";
import { Building2, CheckCircle2, GraduationCap, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Layout } from "@/components/site/Layout";

export const Route = createFileRoute("/universities")({
  head: () => ({
    meta: [
      { title: "University Partners — Coding Hubs Institute" },
      { name: "description", content: "UGC-recognised university partners — Guru Kashi University, LPU, IGNOU, Punjabi University, PTU, Chandigarh University. Apply for BA, BCA, B.Com, MBA, MCA & more." },
      { property: "og:title", content: "Affiliated Universities — Coding Hubs Institute" },
      { property: "og:description", content: "Get admission in top UGC-recognised universities through Coding Hubs Institute. Regular & distance mode degrees." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/universities" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/universities" }],
  }),
  component: UniversitiesPage,
});

const unis = [
  { name: "Guru Kashi University", short: "GKU", location: "Talwandi Sabo, Punjab", type: "State Private University", programs: ["BA", "BCA", "B.Com", "B.Sc", "MA", "M.Com", "MCA", "MBA"], approval: "UGC | AIU | AICTE", mode: "Regular / Distance" },
  { name: "Lovely Professional University", short: "LPU", location: "Phagwara, Punjab", type: "Private University", programs: ["BCA", "MBA", "B.Com", "MCA", "BA"], approval: "UGC | NAAC A++", mode: "Online / Distance" },
  { name: "IGNOU", short: "IGNOU", location: "New Delhi (Study Centre Punjab)", type: "Central Open University", programs: ["BA", "B.Com", "BCA", "MA", "MBA"], approval: "UGC | DEB", mode: "Distance / Online" },
  { name: "Punjabi University", short: "PU", location: "Patiala, Punjab", type: "State University", programs: ["BA", "B.Com", "MA", "M.Com"], approval: "UGC | NAAC A", mode: "Distance" },
  { name: "IK Gujral Punjab Technical University", short: "PTU", location: "Kapurthala, Punjab", type: "State Technical University", programs: ["BCA", "MCA", "MBA", "B.Sc IT"], approval: "UGC | AICTE", mode: "Distance / Online" },
  { name: "Chandigarh University", short: "CU", location: "Mohali, Punjab", type: "Private University", programs: ["MBA", "MCA", "BCA", "B.Com"], approval: "UGC | NAAC A+", mode: "Online" },
];

function UniversitiesPage() {
  return (
    <Layout>
      <section className="relative text-white" style={{ background: "var(--gradient-hero)" }}>
        <div className="container-x py-14 md:py-20">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-gold/20 border border-gold/40 px-3 py-1 text-xs font-semibold text-gold">
              <Building2 className="h-3.5 w-3.5" /> UGC-Recognised Partners
            </div>
            <h1 className="mt-4 text-3xl md:text-5xl font-extrabold">Affiliated Universities</h1>
            <p className="mt-3 text-white/85">Get your BA, BCA, B.Com, MBA, MCA or MA degree from India's top UGC-recognised universities — regular or distance mode.</p>
          </div>
        </div>
      </section>

      <section className="container-x py-14">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {unis.map((u) => (
            <article key={u.short} className="rounded-2xl border bg-card p-6 hover:shadow-elegant hover:border-primary/40 transition">
              <div className="flex items-start justify-between gap-3">
                <div className="grid h-14 w-14 shrink-0 place-items-center rounded-xl bg-primary text-primary-foreground font-extrabold">
                  {u.short.slice(0, 3)}
                </div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-success bg-success/10 rounded-full px-2 py-1">{u.mode}</span>
              </div>
              <h3 className="mt-4 font-bold text-lg leading-tight">{u.name}</h3>
              <p className="text-xs text-muted-foreground mt-1">{u.location} · {u.type}</p>
              <div className="mt-3 text-xs font-semibold text-primary">{u.approval}</div>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {u.programs.map((p) => (
                  <span key={p} className="text-[11px] font-medium bg-accent text-primary rounded px-2 py-0.5">{p}</span>
                ))}
              </div>
              <Button asChild variant="cta" size="sm" className="mt-5 w-full">
                <Link to="/admission">Apply for {u.short} <ArrowRight className="h-3.5 w-3.5" /></Link>
              </Button>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-accent/40 border-y py-14">
        <div className="container-x grid md:grid-cols-2 gap-8 items-center">
          <div>
            <div className="text-xs font-bold tracking-widest uppercase text-primary">Why Distance / Online Degree</div>
            <h2 className="mt-2 text-2xl md:text-3xl font-extrabold">UGC-Approved · Same Value as Regular</h2>
            <ul className="mt-5 space-y-2 text-sm">
              {["Recognised for Govt. & Private jobs", "Study while you work — flexible schedule", "Low fees + easy EMI options", "Placement & career counselling included", "Digital learning material & study support"].map((t) => (
                <li key={t} className="flex gap-2"><CheckCircle2 className="h-4 w-4 text-success shrink-0 mt-0.5" /> {t}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl bg-white p-6 border shadow-elegant">
            <div className="flex items-center gap-3">
              <div className="grid h-12 w-12 place-items-center rounded-xl bg-gold text-gold-foreground"><GraduationCap className="h-6 w-6" /></div>
              <div>
                <div className="font-bold">Free University Counselling</div>
                <div className="text-xs text-muted-foreground">Talk to our expert — 15 mins</div>
              </div>
            </div>
            <p className="mt-4 text-sm text-muted-foreground">Confused between universities? Our counsellors help you pick the right degree based on career goals, budget & eligibility.</p>
            <div className="mt-5 flex gap-2">
              <Button asChild variant="cta" className="flex-1"><Link to="/admission">Apply Now</Link></Button>
              <Button asChild variant="outline" className="flex-1"><Link to="/contact">Book Call</Link></Button>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
