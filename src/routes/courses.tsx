import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Clock, GraduationCap, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Layout } from "@/components/site/Layout";
import { courses } from "@/lib/courses-data";

export const Route = createFileRoute("/courses")({
  head: () => ({
    meta: [
      { title: "All Courses — Computer & University Programs | Coding Hubs" },
      { name: "description", content: "Browse 100+ courses — DCA, ADCA, PGDCA, Tally, Web & Graphic Designing, Digital Marketing, BCA, MCA, MBA, BA, B.Com and more." },
      { property: "og:title", content: "All Courses — Coding Hubs Institute" },
      { property: "og:description", content: "Certificate & degree programs with placement assistance." },
      { property: "og:url", content: "/courses" },
    ],
    links: [{ rel: "canonical", href: "/courses" }],
  }),
  component: CoursesPage,
});

function CoursesPage() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<"all" | "computer" | "university">("all");
  const filtered = courses.filter(
    (c) =>
      (cat === "all" || c.category === cat) &&
      (c.name.toLowerCase().includes(q.toLowerCase()) || c.desc.toLowerCase().includes(q.toLowerCase())),
  );
  return (
    <Layout>
      <section className="text-white py-14 md:py-20" style={{ background: "var(--gradient-hero)" }}>
        <div className="container-x">
          <div className="text-xs font-bold tracking-[0.2em] uppercase text-gold">Courses</div>
          <h1 className="mt-2 text-3xl md:text-5xl font-extrabold">Explore All Programs</h1>
          <p className="mt-3 text-white/80 max-w-2xl">Choose from short-term computer courses or full university degrees. All with practical training & placement support.</p>
        </div>
      </section>

      <section className="container-x -mt-8 md:-mt-10 relative z-10">
        <div className="rounded-2xl bg-white border shadow-elegant p-4 md:p-5 flex flex-col md:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input placeholder="Search courses…" value={q} onChange={(e) => setQ(e.target.value)} className="pl-9 h-11" />
          </div>
          <div className="flex gap-2">
            {(["all","computer","university"] as const).map((c) => (
              <button key={c} onClick={() => setCat(c)} className={`px-4 h-11 rounded-md text-sm font-semibold capitalize transition ${cat === c ? "bg-primary text-primary-foreground" : "bg-muted hover:bg-accent"}`}>
                {c === "all" ? "All" : c === "computer" ? "Computer" : "University"}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="container-x py-12">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((c) => (
            <article key={c.slug} className="rounded-2xl border bg-card p-5 hover:border-primary/40 hover:shadow-elegant transition flex flex-col">
              <div className="flex items-start justify-between gap-2">
                <div className="inline-flex items-center gap-1.5 rounded-full bg-accent px-2.5 py-1 text-[10px] font-bold text-primary uppercase tracking-wider">
                  {c.category === "computer" ? "Computer" : "University"}
                </div>
                <div className="text-sm font-bold text-success whitespace-nowrap">{c.fees}</div>
              </div>
              <h3 className="mt-3 font-bold leading-snug">{c.name}</h3>
              <p className="mt-1.5 text-sm text-muted-foreground flex-1">{c.desc}</p>
              <div className="mt-4 flex flex-wrap gap-3 text-xs text-muted-foreground">
                <span className="inline-flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> {c.duration}</span>
                <span className="inline-flex items-center gap-1"><GraduationCap className="h-3.5 w-3.5" /> {c.eligibility}</span>
              </div>
              <div className="mt-5 grid grid-cols-2 gap-2 border-t pt-4">
                <Button asChild variant="outline" size="sm"><Link to="/contact">Enquire</Link></Button>
                <Button asChild variant="cta" size="sm"><Link to="/admission">Apply</Link></Button>
              </div>
            </article>
          ))}
        </div>
        {filtered.length === 0 && <div className="text-center py-12 text-muted-foreground">No courses match your search.</div>}
      </section>
    </Layout>
  );
}
