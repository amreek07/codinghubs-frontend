import { createFileRoute, Link } from "@tanstack/react-router";
import { Calendar, ArrowRight, Newspaper, Tag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Layout } from "@/components/site/Layout";

export const Route = createFileRoute("/blog")({
  head: () => ({
    meta: [
      { title: "Blog — Career Guidance, Admission Updates | Coding Hubs Institute" },
      { name: "description", content: "Latest news, career guidance, admission updates, government job notifications & computer tips for students in Punjab." },
      { property: "og:title", content: "Blog — Coding Hubs Institute" },
      { property: "og:description", content: "Career guidance, admission updates, govt job notifications & computer tips." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/blog" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/blog" }],
  }),
  component: BlogPage,
});

const posts = [
  { cat: "Career Guidance", date: "20 Jul 2026", title: "Top 10 IT Jobs After PGDCA in 2026", excerpt: "PGDCA graduates are in high demand — from junior developer to system admin. Here's the complete career map with expected salaries.", read: "5 min read" },
  { cat: "Admission Update", date: "18 Jul 2026", title: "Admissions Open — 2026-27 Session Now Live", excerpt: "All computer courses and university programs are now accepting applications for the new session. Early birds get scholarship benefits." },
  { cat: "Govt Jobs", date: "15 Jul 2026", title: "Punjab Govt Recruits 4000+ Computer Operators — Apply Now", excerpt: "Great opportunity for DCA / ADCA holders. Complete guide with syllabus, eligibility & preparation tips." },
  { cat: "Computer Tips", date: "12 Jul 2026", title: "5 Free AI Tools Every Student Should Use in 2026", excerpt: "From ChatGPT to Canva AI — boost your productivity with these free tools that recruiters actually value." },
  { cat: "Career Guidance", date: "08 Jul 2026", title: "BCA vs B.Sc IT — Which Degree Should You Pick?", excerpt: "Confused between BCA and B.Sc IT? Compare curriculum, career scope, salary & placement stats before choosing." },
  { cat: "Admission Update", date: "05 Jul 2026", title: "Distance MBA — Full Guide to Fees, Universities & Value", excerpt: "Working professionals — here's everything about doing a UGC-approved distance MBA from top Indian universities." },
  { cat: "Computer Tips", date: "01 Jul 2026", title: "How to Build a Portfolio Website in 7 Days", excerpt: "Step-by-step guide for design & web students to create a portfolio that actually gets interview calls." },
  { cat: "Govt Jobs", date: "28 Jun 2026", title: "SSC CHSL 2026 — Exam Pattern, Eligibility & Prep Plan", excerpt: "10+2 pass? Get a central govt job. Full breakdown of SSC CHSL with our recommended prep timeline." },
];

const cats = ["All", "Career Guidance", "Admission Update", "Govt Jobs", "Computer Tips"];

function BlogPage() {
  return (
    <Layout>
      <section className="relative text-white" style={{ background: "var(--gradient-hero)" }}>
        <div className="container-x py-14 md:py-20">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-gold/20 border border-gold/40 px-3 py-1 text-xs font-semibold text-gold">
              <Newspaper className="h-3.5 w-3.5" /> Latest Updates
            </div>
            <h1 className="mt-4 text-3xl md:text-5xl font-extrabold">Blog & News</h1>
            <p className="mt-3 text-white/85">Career guidance, admission updates, government job notifications & computer tips — every week.</p>
          </div>
        </div>
      </section>

      <section className="container-x py-14">
        <div className="flex flex-wrap gap-2 mb-8">
          {cats.map((c, i) => (
            <span key={c} className={`text-xs font-semibold rounded-full px-3 py-1.5 border ${i === 0 ? "bg-primary text-primary-foreground border-primary" : "bg-white text-foreground/70 hover:border-primary/40 cursor-pointer"}`}>{c}</span>
          ))}
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((p, i) => (
            <article key={i} className="group rounded-2xl border bg-card overflow-hidden hover:shadow-elegant hover:border-primary/40 transition">
              <div className="relative aspect-[16/10] bg-gradient-to-br from-primary/20 via-accent to-gold/20 grid place-items-center">
                <Newspaper className="h-16 w-16 text-primary/40" />
                <div className="absolute top-3 left-3 inline-flex items-center gap-1 rounded-full bg-white/95 backdrop-blur px-2.5 py-1 text-[10px] font-bold text-primary uppercase tracking-wider">
                  <Tag className="h-3 w-3" /> {p.cat}
                </div>
              </div>
              <div className="p-5">
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Calendar className="h-3.5 w-3.5" /> {p.date}
                  {p.read && <><span>·</span><span>{p.read}</span></>}
                </div>
                <h3 className="mt-2 font-bold text-base leading-snug group-hover:text-primary transition">{p.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground line-clamp-3">{p.excerpt}</p>
                <div className="mt-4 pt-4 border-t">
                  <span className="text-sm font-semibold text-primary inline-flex items-center gap-1">
                    Read More <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-14 rounded-2xl bg-accent/50 border p-8 md:p-10 text-center">
          <h3 className="text-2xl font-extrabold">Get Weekly Career Updates</h3>
          <p className="mt-2 text-sm text-muted-foreground">Join 3000+ students getting admission news & job alerts on WhatsApp.</p>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <Button asChild variant="cta" size="lg"><a href="https://wa.me/917973554990?text=Add%20me%20to%20updates" target="_blank" rel="noreferrer">Join WhatsApp List</a></Button>
            <Button asChild variant="outline" size="lg"><Link to="/admission">Apply for Course</Link></Button>
          </div>
        </div>
      </section>
    </Layout>
  );
}
