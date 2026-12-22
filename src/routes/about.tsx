import { createFileRoute, Link } from "@tanstack/react-router";
import { Award, Building2, GraduationCap, HeartHandshake, Rocket, ShieldCheck, Target, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Layout } from "@/components/site/Layout";
import { useAbout } from "@/api/about";
import { mediaUrl } from "@/lib/config";
import heroImg from "@/assets/hero-students.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Coding Hubs Institute — Punjab's Premier Education Centre" },
      { name: "description", content: "Since 2015, Coding Hubs has trained 5000+ students in computer & university courses with expert faculty and modern labs." },
      { property: "og:title", content: "About Coding Hubs Institute" },
      { property: "og:description", content: "Our mission, faculty & achievements." },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: AboutPage,
});

const fallbackAbout = {
  heroEyebrow: "About Us",
  heroTitle: "Building Careers Since 2015",
  heroDescription:
    "Coding Hubs Institute is Punjab's trusted name in computer education & university programs. We combine practical training, industry-expert faculty & placement support to help students succeed.",
  storyImage: "",
  storyEyebrow: "Our Story",
  storyTitle: "From a Small Classroom to Punjab's Trusted Institute",
  storyBody:
    "Founded in 2015 with a vision to make quality computer education affordable, Coding Hubs has grown into a full-service career institute. Today we offer 100+ certificate & university courses to over 5000+ enrolled students.",
  missionTitle: "Our Mission",
  missionText: "Career-focused, practical education for every student.",
  valuesTitle: "Our Values",
  valuesText: "Honesty, quality teaching & student success first.",
};

function AboutPage() {
  const { data } = useAbout();
  const about = data ?? fallbackAbout;
  const storyImage = mediaUrl(about.storyImage) || heroImg;

  return (
    <Layout>
      <section className="text-white py-14 md:py-20" style={{ background: "var(--gradient-hero)" }}>
        <div className="container-x">
          <div className="text-xs font-bold tracking-[0.2em] uppercase text-gold">{about.heroEyebrow}</div>
          <h1 className="mt-2 text-3xl md:text-5xl font-extrabold">{about.heroTitle}</h1>
          <p className="mt-4 text-white/85 max-w-2xl">{about.heroDescription}</p>
        </div>
      </section>

      <section className="container-x py-16 grid lg:grid-cols-2 gap-10 items-center">
        <img src={storyImage} alt={about.storyTitle || "Coding Hubs campus"} className="rounded-2xl shadow-elegant" width={800} height={500} loading="lazy" />
        <div>
          <div className="text-xs font-bold tracking-[0.2em] uppercase text-primary">{about.storyEyebrow}</div>
          <h2 className="mt-2 text-3xl font-extrabold">{about.storyTitle}</h2>
          <p className="mt-4 text-muted-foreground leading-relaxed">{about.storyBody}</p>
          <div className="mt-6 grid grid-cols-2 gap-4">
            {[
              { icon: Target, t: about.missionTitle, d: about.missionText },
              { icon: HeartHandshake, t: about.valuesTitle, d: about.valuesText },
            ].map((v) => (
              <div key={v.t} className="rounded-xl border p-4">
                <v.icon className="h-6 w-6 text-primary" />
                <div className="mt-2 font-bold">{v.t}</div>
                <div className="text-xs text-muted-foreground mt-1">{v.d}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-accent/40 border-y py-16">
        <div className="container-x">
          <div className="text-center max-w-2xl mx-auto">
            <div className="text-xs font-bold tracking-[0.2em] uppercase text-primary">What We Offer</div>
            <h2 className="mt-2 text-3xl font-extrabold">Everything You Need to Succeed</h2>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: Award, t: "Certified Faculty" },
              { icon: Building2, t: "Modern Labs" },
              { icon: Rocket, t: "Live Projects" },
              { icon: ShieldCheck, t: "Govt. Recognised" },
              { icon: Users, t: "Placement Cell" },
              { icon: GraduationCap, t: "UGC Universities" },
              { icon: HeartHandshake, t: "Scholarships" },
              { icon: Target, t: "Career Guidance" },
            ].map((it) => (
              <div key={it.t} className="rounded-2xl bg-white p-5 border text-center">
                <div className="mx-auto grid h-12 w-12 place-items-center rounded-xl bg-primary text-primary-foreground">
                  <it.icon className="h-6 w-6" />
                </div>
                <div className="mt-3 font-semibold">{it.t}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container-x py-16 text-center">
        <h2 className="text-3xl font-extrabold">Ready to Take the Next Step?</h2>
        <p className="mt-2 text-muted-foreground">Join 5000+ students who chose Coding Hubs.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Button asChild variant="cta" size="xl"><Link to="/admission">Apply Now</Link></Button>
          <Button asChild variant="outline" size="xl"><Link to="/courses">Browse Courses</Link></Button>
        </div>
      </section>
    </Layout>
  );
}
