import { createFileRoute, Link } from "@tanstack/react-router";
import { Star, Quote, ArrowRight, ThumbsUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Layout } from "@/components/site/Layout";

export const Route = createFileRoute("/reviews")({
  head: () => ({
    meta: [
      { title: "Student Reviews — 4.9★ on Google | Coding Hubs Institute" },
      { name: "description", content: "Read 500+ verified student reviews. 4.9 star Google rating. Real experiences from our PGDCA, BCA, Tally, Digital Marketing & MBA students." },
      { property: "og:title", content: "Student Reviews — Coding Hubs Institute" },
      { property: "og:description", content: "4.9★ average rating from 500+ verified students. Read what our alumni say." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/reviews" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/reviews" }],
  }),
  component: ReviewsPage,
});

const reviews = [
  { name: "Simran Kaur", course: "PGDCA", rating: 5, text: "Best institute in the area! Teachers explain each topic practically. Got placement in an IT company within 2 months of finishing PGDCA. Highly recommend to anyone serious about a computer career." },
  { name: "Harpreet Singh", course: "Digital Marketing", rating: 5, text: "Practical training se meri agency start ho gayi. Faculty sir personally guide karte hain — real client projects milte hain. Fees bhi affordable & EMI option available hai." },
  { name: "Manpreet Kaur", course: "BCA — GKU", rating: 5, text: "University degree ke saath computer skills bhi mili. Smart classroom & lab facility excellent hai. Placement cell ne infosys ki interview arrange ki thi — selected ho gayi!" },
  { name: "Rahul Verma", course: "Tally with GST", rating: 5, text: "Real business books practice karayi jaati hai. Coaching complete karte hi CA firm mein job mil gayi. Sir bahut supportive hain — doubt session bilkul free." },
  { name: "Amandeep Kaur", course: "Graphic Designing", rating: 5, text: "Photoshop, Illustrator, CorelDraw sab kuch depth mein sikhaya. Portfolio ready karke di — usse hi first freelance client mila. Thank you Coding Hubs!" },
  { name: "Gurpreet Singh", course: "MBA — LPU Distance", rating: 4, text: "Working professional hoon — distance MBA start karna easy tha. Institute ne saari documentation & study support di. Value for money." },
  { name: "Neha Rani", course: "Video Editing", rating: 5, text: "Premiere Pro & After Effects sikhne ke baad YouTube studio mein editor ki job mil gayi. Course kaafi hands-on hai — 3 projects complete karwaye." },
  { name: "Karan Sharma", course: "Programming (Python)", rating: 5, text: "Logic building se lekar DSA basics tak — step-by-step teaching. Coding hackathon mein 2nd position aayi college ki. Highly recommended for freshers." },
  { name: "Priya Chawla", course: "Web Designing", rating: 5, text: "Live projects karwaye — resume mein add karne ke liye 3 websites ready. Placement cell ne interview prep bhi karayi. 5 stars deserved." },
  { name: "Vikram Singh", course: "ADCA", rating: 4, text: "1 year ka course hai but 6 mahine mein hi kaafi confidence aa gaya. Smart classrooms & AC lab facility bahut acchi hai. Fees bhi reasonable." },
  { name: "Ravneet Kaur", course: "B.Com — IGNOU", rating: 5, text: "IGNOU se B.Com kar rahi hoon — Coding Hubs se computer courses parallel. Time management easy hai — flexible batches available." },
  { name: "Aman Preet", course: "PGDCA + Programming", rating: 5, text: "Do course combine karke fees discount mila. TCS mein selected — package 3.6 LPA. Placement cell ka credit — thank you team!" },
];

function ReviewsPage() {
  const avg = (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1);
  return (
    <Layout>
      <section className="relative text-white" style={{ background: "var(--gradient-hero)" }}>
        <div className="container-x py-14 md:py-20 text-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-gold/20 border border-gold/40 px-3 py-1 text-xs font-semibold text-gold">
            <ThumbsUp className="h-3.5 w-3.5" /> 500+ Verified Reviews
          </div>
          <h1 className="mt-4 text-3xl md:text-5xl font-extrabold">Student Reviews</h1>
          <div className="mt-5 inline-flex items-center gap-3 rounded-2xl bg-white/10 backdrop-blur border border-white/20 px-6 py-3">
            <div className="text-4xl font-extrabold text-gold">{avg}</div>
            <div>
              <div className="flex gap-0.5 text-gold">
                {Array.from({ length: 5 }).map((_, i) => <Star key={i} className="h-4 w-4 fill-gold" />)}
              </div>
              <div className="text-xs text-white/80 mt-1">Google Rating · 500+ reviews</div>
            </div>
          </div>
        </div>
      </section>

      <section className="container-x py-14">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {reviews.map((r) => (
            <figure key={r.name} className="rounded-2xl border bg-card p-6 hover:shadow-elegant transition relative">
              <Quote className="absolute top-4 right-4 h-8 w-8 text-primary/10" />
              <div className="flex gap-0.5 text-gold">
                {Array.from({ length: r.rating }).map((_, i) => <Star key={i} className="h-4 w-4 fill-gold" />)}
              </div>
              <blockquote className="mt-3 text-sm leading-relaxed text-foreground/90">"{r.text}"</blockquote>
              <figcaption className="mt-5 flex items-center gap-3 border-t pt-4">
                <div className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground font-bold">{r.name.charAt(0)}</div>
                <div className="min-w-0">
                  <div className="text-sm font-bold truncate">{r.name}</div>
                  <div className="text-xs text-muted-foreground truncate">{r.course}</div>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="mt-14 rounded-3xl p-8 md:p-14 text-white text-center" style={{ background: "var(--gradient-primary)" }}>
          <h3 className="text-2xl md:text-4xl font-extrabold">Ready to Join 5000+ Happy Students?</h3>
          <p className="mt-3 text-white/85 max-w-xl mx-auto">Start your career with Punjab's most trusted computer & university institute.</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Button asChild variant="cta" size="xl"><Link to="/admission">Apply Now <ArrowRight className="h-4 w-4" /></Link></Button>
            <Button asChild variant="gold" size="xl"><Link to="/courses">View Courses</Link></Button>
          </div>
        </div>
      </section>
    </Layout>
  );
}
