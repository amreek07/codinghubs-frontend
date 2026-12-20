import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useRef } from "react";
import { Layout } from "@/components/site/Layout";
import { useGallery } from "@/api/gallery";
import { mediaUrl } from "@/lib/config";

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
  const {
    data,
    isLoading,
    isError,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useGallery();

  const items = useMemo(
    () => data?.pages.flatMap((page) => page.gallery) ?? [],
    [data],
  );

  const sentinelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = sentinelRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && hasNextPage && !isFetchingNextPage) {
          fetchNextPage();
        }
      },
      { rootMargin: "240px" },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [fetchNextPage, hasNextPage, isFetchingNextPage]);

  useEffect(() => {
    const el = sentinelRef.current;
    if (!el || !hasNextPage || isFetchingNextPage) return;
    const rect = el.getBoundingClientRect();
    if (rect.top <= window.innerHeight + 240) fetchNextPage();
  }, [fetchNextPage, hasNextPage, isFetchingNextPage, items.length]);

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
        {isError && (
          <div className="text-center py-12 text-muted-foreground">Unable to load gallery. Please try again.</div>
        )}

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {isLoading &&
            Array.from({ length: 9 }).map((_, i) => (
              <div key={i} className="aspect-[4/3] rounded-2xl border bg-muted/50 animate-pulse" />
            ))}

          {!isLoading &&
            items.map((item) => (
              <figure key={item.id} className="group relative overflow-hidden rounded-2xl border">
                <img src={mediaUrl(item.image)} alt={item.title} loading="lazy" className="aspect-[4/3] w-full object-cover group-hover:scale-105 transition duration-500" />
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/80 to-transparent p-4 text-white text-sm font-semibold">{item.title}</figcaption>
              </figure>
            ))}

          {isFetchingNextPage &&
            Array.from({ length: 3 }).map((_, i) => (
              <div key={`next-${i}`} className="aspect-[4/3] rounded-2xl border bg-muted/50 animate-pulse" />
            ))}
        </div>

        <div ref={sentinelRef} className="h-8" />

        {!isLoading && !isError && items.length === 0 && (
          <div className="text-center py-12 text-muted-foreground">No gallery images yet.</div>
        )}
      </section>
    </Layout>
  );
}
