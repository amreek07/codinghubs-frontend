import { createFileRoute } from "@tanstack/react-router";
import { Layout } from "@/components/site/Layout";
import heroImg from "@/assets/hero-students.jpg";
import compImg from "@/assets/computer-courses.jpg";
import uniImg from "@/assets/university-courses.jpg";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Gallery — Campus, Labs, Events | Coding Hubs Institute" },
      { name: "description", content: "See our smart classrooms, modern computer labs, student events and success moments." },
      { property: "og:title", content: "Gallery — Coding Hubs Institute" },
      { property: "og:description", content: "Photos from our campus, classrooms & events." },
      { property: "og:url", content: "/gallery" },
    ],
    links: [{ rel: "canonical", href: "/gallery" }],
  }),
  component: GalleryPage,
});

function GalleryPage() {
  const imgs = [heroImg, compImg, uniImg, compImg, uniImg, heroImg, uniImg, heroImg, compImg];
  const captions = ["Smart Classroom", "Computer Lab", "Convocation", "Practical Session", "Graduate Batch", "Group Study", "Alumni Event", "Faculty Meet", "Design Studio"];
  return (
    <Layout>
      <section className="text-white py-14 md:py-20" style={{ background: "var(--gradient-hero)" }}>
        <div className="container-x">
          <div className="text-xs font-bold tracking-[0.2em] uppercase text-gold">Gallery</div>
          <h1 className="mt-2 text-3xl md:text-5xl font-extrabold">Life at Coding Hubs</h1>
          <p className="mt-3 text-white/85 max-w-2xl">A glimpse into our campus, labs, events & the community that makes learning special.</p>
        </div>
      </section>
      <section className="container-x py-12">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {imgs.map((src, i) => (
            <figure key={i} className="group relative overflow-hidden rounded-2xl border">
              <img src={src} alt={captions[i]} loading="lazy" className="aspect-[4/3] w-full object-cover group-hover:scale-105 transition duration-500" />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/80 to-transparent p-4 text-white text-sm font-semibold">{captions[i]}</figcaption>
            </figure>
          ))}
        </div>
      </section>
    </Layout>
  );
}
