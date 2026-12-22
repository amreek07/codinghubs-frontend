import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight, Award, BookOpen, CheckCircle2, Clock, GraduationCap, IndianRupee,
  MessageSquare, Phone, Sparkles, Star, Trophy, Users, Video, FileDown, HeartHandshake, ShieldCheck, Building2, Rocket
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Layout } from "@/components/site/Layout";
import heroImg from "@/assets/hero-students.jpg";
import compImg from "@/assets/computer-courses.jpg";
import uniImg from "@/assets/university-courses.jpg";
import { useFeaturedCourse } from "@/api/featuredCourse";
import { useReviews } from "@/api/reviews";
import { useHome, type HomeContent, type HomeStat } from "@/api/home";
import { mediaUrl } from "@/lib/config";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Coding Hubs Institute — Punjab's Trusted Computer & University Education" },
      { name: "description", content: "Admissions Open 2026-27. DCA, ADCA, PGDCA, Tally, Web & Graphic Designing, BCA, MCA, MBA and more. Expert faculty, placement assistance, affordable fees. Call 79735-54990." },
      { property: "og:title", content: "Coding Hubs Institute — Punjab's Trusted Computer & University Education" },
      { property: "og:description", content: "Admissions Open 2026-27. DCA, ADCA, PGDCA, Tally, Web & Graphic Designing, BCA, MCA, MBA and more. Expert faculty, placement assistance, affordable fees. Call 79735-54990." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Home,
});

const fallbackHome: HomeContent = {
  id: "fallback",
  logo: "",
  heroImage: "",
  badgeText: "Admissions Open 2026-27",
  heading: "Punjab's Trusted Institute for Computer & University Education",
  headingHighlight: "Computer & University",
  description:
    "5000+ students, 100+ courses, expert faculty & 100% placement assistance. Build your career with certified computer courses & UGC-recognised university degrees.",
  recognition: "Govt. Recognised",
  rating: "4.9 Google Rating",
  scholarship: "Scholarship Available",
  stats: [
    { id: "students", value: "5000+", label: "Students Trained" },
    { id: "courses", value: "100+", label: "Courses Offered" },
    { id: "rating", value: "4.9", label: "Google Rating" },
    { id: "faculty", value: "15+", label: "Expert Faculty" },
  ],
};

const statIcons = [GraduationCap, BookOpen, Star, Users];

function HeadingWithHighlight({ heading, highlight }: { heading: string; highlight?: string }) {
  if (!highlight || !heading.includes(highlight)) return <>{heading}</>;
  const [before, ...rest] = heading.split(highlight);
  return (
    <>
      {before}
      <span className="text-gold">{highlight}</span>
      {rest.join(highlight)}
    </>
  );
}

function Home() {
  const { data } = useHome();
  const home = data ?? fallbackHome;

  return (
    <Layout>
      <Hero home={home} />
      <Stats stats={home.stats?.length ? home.stats : fallbackHome.stats} />
      <PopularCourses />
      <WhyChoose />
      <Partners />
      <Process />
      <Testimonials />
      <CTA />
    </Layout>
  );
}

function Hero({ home }: { home: HomeContent }) {
  const bannerSrc = mediaUrl(home.heroImage) || heroImg;

  return (
    <section className="relative overflow-hidden text-white" style={{ background: "var(--gradient-hero)" }}>
      <div className="absolute inset-0 opacity-25">
        <img src={bannerSrc} alt="" className="h-full w-full object-cover object-center" width={1600} height={1000} />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/40 to-transparent" />
      <div className="relative container-x py-16 md:py-24 lg:py-32">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full bg-gold/20 border border-gold/40 px-3 py-1 text-xs font-semibold text-gold backdrop-blur">
            <Sparkles className="h-3.5 w-3.5" /> {home.badgeText}
          </div>
          <h1 className="mt-5 text-3xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.05] text-white">
            <HeadingWithHighlight heading={home.heading} highlight={home.headingHighlight} />
          </h1>
          <p className="mt-5 text-base sm:text-lg text-white/85 max-w-2xl">
            {home.description}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild variant="cta" size="xl">
              <Link to="/admission">Apply Now <ArrowRight className="h-4 w-4" /></Link>
            </Button>
            <Button asChild variant="gold" size="xl">
              <Link to="/contact">Free Counselling</Link>
            </Button>
            <Button asChild variant="hero" size="xl">
              <a href="tel:+917973554990"><Phone className="h-4 w-4" /> Call Now</a>
            </Button>
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-6 text-sm text-white/80">
            <div className="flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-gold" /> {home.recognition}</div>
            <div className="flex items-center gap-2"><Star className="h-4 w-4 text-gold fill-gold" /> {home.rating}</div>
            <div className="flex items-center gap-2"><HeartHandshake className="h-4 w-4 text-gold" /> {home.scholarship}</div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Stats({ stats }: { stats: HomeStat[] }) {
  return (
    <section className="container-x -mt-10 md:-mt-14 relative z-10">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-5 rounded-2xl bg-white p-4 md:p-6 shadow-elegant border">
        {stats.map((s, index) => {
          const Icon = statIcons[index % statIcons.length];
          return (
            <div key={s.id || s.label} className="flex items-center gap-3 md:gap-4 p-2">
              <div className="grid h-12 w-12 md:h-14 md:w-14 shrink-0 place-items-center rounded-xl bg-accent text-primary">
                <Icon className="h-6 w-6" />
              </div>
              <div className="min-w-0">
                <div className="text-xl md:text-2xl font-extrabold text-foreground">{s.value}</div>
                <div className="text-xs md:text-sm text-muted-foreground">{s.label}</div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

function SectionHeading({ eyebrow, title, desc }: { eyebrow: string; title: string; desc?: string }) {
  return (
    <div className="max-w-2xl mx-auto text-center">
      <div className="text-xs font-bold tracking-[0.2em] uppercase text-primary">{eyebrow}</div>
      <h2 className="mt-2 text-3xl md:text-4xl font-extrabold">{title}</h2>
      {desc && <p className="mt-3 text-muted-foreground">{desc}</p>}
    </div>
  );
}

function CourseCard({ img, tag, title, count, to }: { img: string; tag: string; title: string; count: number; to: string }) {
  return (
    <Link to={to} className="group relative overflow-hidden rounded-2xl border bg-card shadow-sm hover:shadow-elegant transition">
      <div className="relative aspect-[16/10] overflow-hidden">
        <img src={img} alt={title} loading="lazy" className="h-full w-full object-cover group-hover:scale-105 transition duration-500" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />
        <div className="absolute top-3 left-3 rounded-full bg-gold text-gold-foreground px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider">{tag}</div>
        <div className="absolute bottom-0 p-4 text-white">
          <div className="text-lg md:text-xl font-bold">{title}</div>
          <div className="text-xs text-white/80 mt-0.5">{count} courses available</div>
        </div>
      </div>
    </Link>
  );
}

function PopularCourses() {
  const { data: featuredCourses = [], isLoading } = useFeaturedCourse();

  return (
    <section id="courses" className="container-x py-16 md:py-24">
      <SectionHeading eyebrow="Popular Programs" title="Courses That Build Careers" desc="Choose from short-term certificate courses or full university degrees — all with practical training." />

      <div className="mt-10 grid gap-5 md:grid-cols-2">
        <CourseCard img={compImg} tag="Computer Courses" title="💻 Computer & IT Courses" count={10} to="/courses" />
        <CourseCard img={uniImg} tag="University Degrees" title="🎓 University Degree Programs" count={8} to="/courses" />
      </div>

      <div className="mt-12">
        <h3 className="text-xl md:text-2xl font-bold mb-6 flex items-center gap-2"><Rocket className="h-5 w-5 text-primary" /> Featured Courses</h3>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {isLoading &&
            Array.from({ length: 3 }).map((_, index) => (
              <div key={index} className="h-56 rounded-2xl border bg-muted/50 animate-pulse" />
            ))}
          {!isLoading && featuredCourses.map((c) => (
            <article key={c._id} className="group rounded-2xl border bg-card p-5 hover:border-primary/40 hover:shadow-elegant transition">
              <div className="flex items-start justify-between gap-3">
                <div className="inline-flex items-center gap-1.5 rounded-full bg-accent px-2.5 py-1 text-[10px] font-bold text-primary uppercase tracking-wider">
                  <BookOpen className="h-3 w-3" /> {c?.category?.name}
                </div>
                <div className="text-sm font-bold text-success">₹{(c.fees?.offerPrice || c.fees?.price)?.toLocaleString("en-IN")}</div>
              </div>
              <h4 className="mt-3 font-bold text-base leading-snug">{c.title}</h4>
              <p className="mt-1.5 text-sm text-muted-foreground line-clamp-2">{c.description?.replace(/^"+|"+$/g, "")}</p>
              <div className="mt-4 flex flex-wrap gap-3 text-xs text-muted-foreground">
                <span className="inline-flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> {c.duration?.value} {c.duration?.unit}</span>
                <span className="inline-flex items-center gap-1"><GraduationCap className="h-3.5 w-3.5" /> {c.eligibility}</span>
              </div>
              <div className="mt-5 flex items-center justify-between border-t pt-4">
                <Link to="/courses" className="text-sm font-semibold text-primary hover:underline inline-flex items-center gap-1">
                  Details <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <Button asChild variant="cta" size="sm">
                  <Link to="/admission" search={{ course: c._id, qualification: c.eligibility || undefined }}>
                    Apply
                  </Link>
                </Button>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-8 text-center">
          <Button asChild variant="outline" size="lg">
            <Link to="/courses">View All Courses <ArrowRight className="h-4 w-4" /></Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

function WhyChoose() {
  const items = [
    { icon: Award, title: "Experienced Teachers", desc: "10+ years experienced industry-expert faculty." },
    { icon: Trophy, title: "Placement Assistance", desc: "Resume prep, interviews & job referrals." },
    { icon: Building2, title: "Smart Classrooms", desc: "AC classrooms, projectors, hi-speed WiFi." },
    { icon: Rocket, title: "100% Practical", desc: "Real projects, live assignments, portfolios." },
    { icon: IndianRupee, title: "Affordable Fees", desc: "Easy EMI options & transparent pricing." },
    { icon: HeartHandshake, title: "Scholarships", desc: "Merit & need-based scholarships available." },
  ];
  return (
    <section className="bg-accent/40 py-16 md:py-24 border-y">
      <div className="container-x">
        <SectionHeading eyebrow="Why Coding Hubs" title="Why 5000+ Students Trust Us" desc="Modern facilities, expert faculty & career-focused training that gets results." />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((it) => (
            <div key={it.title} className="group rounded-2xl bg-white p-6 border hover:border-primary/30 hover:shadow-elegant transition">
              <div className="grid h-12 w-12 place-items-center rounded-xl bg-primary text-primary-foreground group-hover:bg-gold group-hover:text-gold-foreground transition">
                <it.icon className="h-6 w-6" />
              </div>
              <h4 className="mt-4 text-lg font-bold">{it.title}</h4>
              <p className="mt-1 text-sm text-muted-foreground">{it.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Partners() {
  const partners = ["Guru Kashi University", "LPU", "IGNOU", "Punjabi University", "PTU", "Chandigarh University"];
  return (
    <section className="container-x py-14">
      <div className="text-center">
        <div className="text-xs font-bold tracking-[0.2em] uppercase text-primary">Affiliated With</div>
        <h3 className="mt-2 text-2xl md:text-3xl font-extrabold">Top University Partners</h3>
      </div>
      <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {partners.map((p) => (
          <div key={p} className="rounded-xl border bg-white p-4 text-center text-xs md:text-sm font-semibold text-muted-foreground hover:text-primary hover:border-primary/40 transition">
            {p}
          </div>
        ))}
      </div>
    </section>
  );
}

function Process() {
  const steps = [
    { n: 1, title: "Fill Enquiry Form", desc: "Share your details online in 2 minutes." },
    { n: 2, title: "Free Counselling", desc: "Career expert calls you & suggests the right course." },
    { n: 3, title: "Confirm Admission", desc: "Complete documents & pay fees (EMI option)." },
    { n: 4, title: "Start Classes", desc: "Join classes online or offline & begin your journey." },
  ];
  return (
    <section className="bg-slate-950 text-white py-16 md:py-24">
      <div className="container-x">
        <div className="max-w-2xl mx-auto text-center">
          <div className="text-xs font-bold tracking-[0.2em] uppercase text-gold">How It Works</div>
          <h2 className="mt-2 text-3xl md:text-4xl font-extrabold">Simple 4-Step Admission Process</h2>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <div key={s.n} className="relative rounded-2xl bg-white/5 border border-white/10 p-6 backdrop-blur">
              <div className="grid h-12 w-12 place-items-center rounded-xl bg-gold text-gold-foreground text-xl font-extrabold">{s.n}</div>
              <h4 className="mt-4 text-lg font-bold">{s.title}</h4>
              <p className="mt-1 text-sm text-white/70">{s.desc}</p>
              {i < steps.length - 1 && <ArrowRight className="hidden lg:block absolute -right-3 top-8 h-6 w-6 text-gold/60" />}
            </div>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Button asChild variant="cta" size="xl">
            <Link to="/admission">Start Your Admission <ArrowRight className="h-4 w-4" /></Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  const { data: reviews = [], isLoading } = useReviews();

  return (
    <section className="container-x py-16 md:py-24">
      <SectionHeading eyebrow="Student Reviews" title="What Our Students Say" desc="4.9★ average on Google — from over 500 verified student reviews." />
      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {isLoading &&
          Array.from({ length: 3 }).map((_, index) => (
            <div key={index} className="h-56 rounded-2xl border bg-muted/50 animate-pulse" />
          ))}
        {!isLoading &&
          reviews.map((r) => (
            <figure key={r.id} className="rounded-2xl border bg-card p-6 shadow-sm hover:shadow-elegant transition">
              <div className="flex gap-0.5 text-gold">
                {Array.from({ length: Math.max(0, Math.min(5, r.rating || 0)) }).map((_, i) => <Star key={i} className="h-4 w-4 fill-gold" />)}
              </div>
              <blockquote className="mt-4 text-sm leading-relaxed text-foreground/90">"{r.review}"</blockquote>
              <figcaption className="mt-5 flex items-center gap-3 border-t pt-4">
                <div className="grid h-10 w-10 place-items-center rounded-full bg-primary text-primary-foreground font-bold">
                  {(r.reviewedBy || "?").charAt(0)}
                </div>
                <div>
                  <div className="text-sm font-bold">{r.reviewedBy}</div>
                  <div className="text-xs text-muted-foreground">{r.courseName}</div>
                </div>
              </figcaption>
            </figure>
          ))}
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section className="container-x pb-16">
      <div className="relative overflow-hidden rounded-3xl p-8 md:p-14 text-white" style={{ background: "var(--gradient-primary)" }}>
        <div className="absolute -top-20 -right-20 h-64 w-64 rounded-full bg-gold/30 blur-3xl" />
        <div className="relative grid md:grid-cols-[1.5fr_auto] gap-6 items-center">
          <div>
            <h3 className="text-2xl md:text-4xl font-extrabold">Ready to Start Your Career?</h3>
            <p className="mt-2 text-white/85 max-w-xl">Talk to a career counsellor today — free of cost. Get personalised course recommendations.</p>
            <ul className="mt-4 flex flex-wrap gap-4 text-sm">
              <li className="inline-flex items-center gap-1.5"><CheckCircle2 className="h-4 w-4 text-gold" /> Free counselling</li>
              <li className="inline-flex items-center gap-1.5"><CheckCircle2 className="h-4 w-4 text-gold" /> Scholarship info</li>
              <li className="inline-flex items-center gap-1.5"><CheckCircle2 className="h-4 w-4 text-gold" /> EMI available</li>
            </ul>
          </div>
          <div className="flex flex-col gap-3">
            <Button asChild variant="cta" size="xl"><Link to="/admission">Apply Now <ArrowRight className="h-4 w-4" /></Link></Button>
            <Button asChild variant="gold" size="xl"><a href="tel:+917973554990"><Phone className="h-4 w-4" /> Call 79735-54990</a></Button>
          </div>
        </div>
      </div>
    </section>
  );
}
