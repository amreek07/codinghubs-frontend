import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState } from "react";
import { Clock, GraduationCap, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Layout } from "@/components/site/Layout";
import { useAllCourses, type ApiCourse } from "@/api/allCourses";
import { useActiveCategories } from "@/api/categories";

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

function useDebouncedValue<T>(value: T, delay: number) {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);
  return debounced;
}

function formatDuration(duration?: ApiCourse["duration"]) {
  if (!duration?.value) return "—";
  const unit = duration.unit || "";
  const label = duration.value === 1 ? unit.replace(/s$/, "") : unit;
  return `${duration.value} ${label.charAt(0).toUpperCase()}${label.slice(1)}`;
}

function formatFees(fees?: ApiCourse["fees"]) {
  const amount = fees?.offerPrice || fees?.price;
  if (!amount) return "On request";
  return `₹${amount.toLocaleString("en-IN")}`;
}

function cleanDescription(description?: string) {
  return description?.replace(/^"+|"+$/g, "") ?? "";
}

function CoursesPage() {
  const [q, setQ] = useState("");
  const [categoryId, setCategoryId] = useState("all");
  const search = useDebouncedValue(q.trim(), 300);
  const { data: categories = [] } = useActiveCategories();
  const {
    data,
    isLoading,
    isError,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useAllCourses(search, categoryId === "all" ? "" : categoryId);

  const courses = useMemo(
    () => data?.pages.flatMap((page) => page.courses) ?? [],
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
          <Select value={categoryId} onValueChange={setCategoryId}>
            <SelectTrigger className="h-11 w-full md:w-[220px] bg-background">
              <SelectValue placeholder="All categories" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All categories</SelectItem>
              {categories.map((category) => (
                <SelectItem key={category._id} value={category._id}>
                  {category.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </section>

      <section className="container-x py-12">
        {isError && (
          <div className="text-center py-12 text-muted-foreground">Unable to load courses. Please try again.</div>
        )}

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {isLoading &&
            Array.from({ length: 6 }).map((_, index) => (
              <div key={index} className="h-64 rounded-2xl border bg-muted/50 animate-pulse" />
            ))}

          {!isLoading &&
            courses.map((c) => (
              <article key={c._id} className="rounded-2xl border bg-card p-5 hover:border-primary/40 hover:shadow-elegant transition flex flex-col">
                <div className="flex items-start justify-between gap-2">
                  <div className="inline-flex items-center gap-1.5 rounded-full bg-accent px-2.5 py-1 text-[10px] font-bold text-primary uppercase tracking-wider">
                    {c.category?.name || "Course"}
                  </div>
                  <div className="text-sm font-bold text-success whitespace-nowrap">{formatFees(c.fees)}</div>
                </div>
                <h3 className="mt-3 font-bold leading-snug">{c.title}</h3>
                <p className="mt-1.5 text-sm text-muted-foreground flex-1">{cleanDescription(c.description)}</p>
                <div className="mt-4 flex flex-wrap gap-3 text-xs text-muted-foreground">
                  <span className="inline-flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> {formatDuration(c.duration)}</span>
                  <span className="inline-flex items-center gap-1"><GraduationCap className="h-3.5 w-3.5" /> {c.eligibility}</span>
                </div>
                <div className="mt-5 grid grid-cols-2 gap-2 border-t pt-4">
                  <Button asChild variant="outline" size="sm"><Link to="/contact">Enquire</Link></Button>
                  <Button asChild variant="cta" size="sm">
                    <Link to="/admission" search={{ course: c._id, qualification: c.eligibility || undefined }}>
                      Apply
                    </Link>
                  </Button>
                </div>
              </article>
            ))}
        </div>

        <div ref={sentinelRef} className="h-8" />

        {isFetchingNextPage && (
          <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 3 }).map((_, index) => (
              <div key={index} className="h-64 rounded-2xl border bg-muted/50 animate-pulse" />
            ))}
          </div>
        )}

        {!isLoading && !isError && courses.length === 0 && (
          <div className="text-center py-12 text-muted-foreground">No courses match your search.</div>
        )}
      </section>
    </Layout>
  );
}
