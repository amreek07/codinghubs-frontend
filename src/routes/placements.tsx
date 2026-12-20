import { createFileRoute, Link } from "@tanstack/react-router";
import { Briefcase, TrendingUp, Trophy, Users, ArrowRight, Building2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Layout } from "@/components/site/Layout";

export const Route = createFileRoute("/placements")({
  head: () => ({
    meta: [
      { title: "Placements — 98% Success Rate | Coding Hubs Institute" },
      { name: "description", content: "1200+ students placed. Companies: TCS, Infosys, HCL, Wipro, local IT firms. Resume prep, interview training, job referrals & placement support." },
      { property: "og:title", content: "Placements & Career Support — Coding Hubs Institute" },
      { property: "og:description", content: "98% placement success. Top companies hiring our students in IT, accounting, design & digital marketing." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/placements" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/placements" }],
  }),
  component: PlacementsPage,
});

const stats = [
  { icon: Users, num: "1200+", label: "Students Placed" },
  { icon: TrendingUp, num: "98%", label: "Success Rate" },
  { icon: Building2, num: "150+", label: "Hiring Partners" },
  { icon: Trophy, num: "₹6.5 LPA", label: "Highest Package" },
];

const companies = ["TCS", "Infosys", "HCL", "Wipro", "Tech Mahindra", "Accenture", "Cognizant", "Byju's", "Paytm", "Zomato", "Amazon", "Flipkart"];

const stories = [
  { name: "Rohit Kumar", role: "Jr. Developer @ TCS", course: "PGDCA + Programming", pkg: "₹3.6 LPA", initial: "R" },
  { name: "Simran Kaur", role: "Graphic Designer @ Local Agency", course: "Graphic Designing", pkg: "₹2.4 LPA", initial: "S" },
  { name: "Harman Singh", role: "Digital Marketer @ Freelance", course: "Digital Marketing", pkg: "₹4.8 LPA", initial: "H" },
  { name: "Manpreet Kaur", role: "Accountant @ CA Firm", course: "Tally with GST", pkg: "₹2.2 LPA", initial: "M" },
  { name: "Amit Sharma", role: "Web Developer @ Infosys", course: "Web Designing + BCA", pkg: "₹4.2 LPA", initial: "A" },
  { name: "Neha Rani", role: "Video Editor @ YouTube Studio", course: "Video Editing", pkg: "₹3.0 LPA", initial: "N" },
];

function PlacementsPage() {
  return (
    <Layout>
      <section className="relative text-white" style={{ background: "var(--gradient-hero)" }}>
        <div className="container-x py-14 md:py-20">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-gold/20 border border-gold/40 px-3 py-1 text-xs font-semibold text-gold">
              <Trophy className="h-3.5 w-3.5" /> 98% Placement Success
            </div>
            <h1 className="mt-4 text-3xl md:text-5xl font-extrabold">Placements & Career Support</h1>
            <p className="mt-3 text-white/85">From resume building to interview prep to job referrals — our placement cell works with you until you land the job.</p>
          </div>
        </div>
      </section>

      <section className="container-x -mt-8 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-5 rounded-2xl bg-white p-4 md:p-6 shadow-elegant border">
          {stats.map((s) => (
            <div key={s.label} className="flex items-center gap-3">
              <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-accent text-primary"><s.icon className="h-6 w-6" /></div>
              <div className="min-w-0">
                <div className="text-xl md:text-2xl font-extrabold">{s.num}</div>
                <div className="text-xs text-muted-foreground">{s.label}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="container-x py-14">
        <div className="text-center max-w-2xl mx-auto">
          <div className="text-xs font-bold tracking-widest uppercase text-primary">Our Hiring Partners</div>
          <h2 className="mt-2 text-2xl md:text-3xl font-extrabold">Companies That Hire Our Students</h2>
        </div>
        <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
          {companies.map((c) => (
            <div key={c} className="rounded-xl border bg-white p-4 text-center font-bold text-primary hover:border-gold hover:shadow-elegant transition">{c}</div>
          ))}
        </div>
      </section>

      <section className="bg-accent/40 border-y py-14">
        <div className="container-x">
          <div className="text-center max-w-2xl mx-auto">
            <div className="text-xs font-bold tracking-widest uppercase text-primary">Success Stories</div>
            <h2 className="mt-2 text-2xl md:text-3xl font-extrabold">Recently Placed Students</h2>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {stories.map((s) => (
              <div key={s.name} className="rounded-2xl bg-white p-5 border hover:shadow-elegant transition">
                <div className="flex items-center gap-3">
                  <div className="grid h-12 w-12 place-items-center rounded-full bg-primary text-primary-foreground font-bold text-lg">{s.initial}</div>
                  <div className="min-w-0">
                    <div className="font-bold truncate">{s.name}</div>
                    <div className="text-xs text-muted-foreground truncate">{s.role}</div>
                  </div>
                  <div className="ml-auto text-sm font-bold text-success shrink-0">{s.pkg}</div>
                </div>
                <div className="mt-3 pt-3 border-t text-xs text-muted-foreground">
                  <span className="font-semibold text-foreground">Course:</span> {s.course}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container-x py-14">
        <div className="rounded-3xl p-8 md:p-14 text-white text-center" style={{ background: "var(--gradient-primary)" }}>
          <Briefcase className="h-10 w-10 mx-auto text-gold" />
          <h3 className="mt-4 text-2xl md:text-4xl font-extrabold">Your Career Starts Here</h3>
          <p className="mt-3 text-white/85 max-w-xl mx-auto">Join 5000+ students who transformed their careers with Coding Hubs Institute.</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Button asChild variant="cta" size="xl"><Link to="/admission">Apply Now <ArrowRight className="h-4 w-4" /></Link></Button>
            <Button asChild variant="gold" size="xl"><Link to="/courses">View Courses</Link></Button>
          </div>
        </div>
      </section>
    </Layout>
  );
}
