import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { z } from "zod";
import { isAxiosError } from "axios";
import { CheckCircle2, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { Layout } from "@/components/site/Layout";
import { useActiveCourseList } from "@/api/allCourses";
import { submitAdmissionResponse } from "@/api/response";

export const Route = createFileRoute("/admission")({
  validateSearch: (search: Record<string, unknown>) => ({
    course: typeof search.course === "string" ? search.course : undefined,
    qualification: typeof search.qualification === "string" ? search.qualification : undefined,
  }),
  head: () => ({
    meta: [
      { title: "Online Admission Form — Admissions Open 2026-27 | Coding Hubs" },
      { name: "description", content: "Apply online in 2 minutes. Free counselling, scholarship info & EMI options available. Call 79735-54990." },
      { property: "og:title", content: "Apply Online — Coding Hubs Institute" },
      { property: "og:description", content: "Fill the admission form and get a call back from our counsellor within 24 hours." },
      { property: "og:url", content: "/admission" },
    ],
    links: [{ rel: "canonical", href: "/admission" }],
  }),
  component: AdmissionPage,
});

const QUALIFICATIONS = ["10th", "10+2", "Graduate", "Post Graduate"] as const;

function mapEligibility(raw?: string) {
  if (!raw) return "";
  const value = raw.trim();
  const exact = QUALIFICATIONS.find((item) => item.toLowerCase() === value.toLowerCase());
  if (exact) return exact;
  const lower = value.toLowerCase();
  if (lower.includes("post")) return "Post Graduate";
  if (lower.includes("graduate")) return "Graduate";
  if (lower.includes("10+2") || lower.includes("12th")) return "10+2";
  if (lower.includes("10")) return "10th";
  return value;
}

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(80),
  phone: z.string().trim().regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit mobile"),
  email: z.string().trim().email("Enter a valid email").max(120),
  course: z.string().min(1, "Please select a course"),
  qualification: z.string().min(1, "Please select qualification"),
  message: z.string().trim().max(500).optional().or(z.literal("")),
});

function AdmissionPage() {
  const search = Route.useSearch();
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [courseId, setCourseId] = useState(search.course ?? "");
  const [qualification, setQualification] = useState(mapEligibility(search.qualification));
  const { data: courses = [], isLoading: coursesLoading } = useActiveCourseList();

  const qualificationOptions = useMemo(() => {
    if (qualification && !QUALIFICATIONS.includes(qualification as (typeof QUALIFICATIONS)[number])) {
      return [qualification, ...QUALIFICATIONS];
    }
    return [...QUALIFICATIONS];
  }, [qualification]);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const raw = Object.fromEntries(fd.entries());
    const parsed = schema.safeParse(raw);
    if (!parsed.success) {
      const errs: Record<string, string> = {};
      parsed.error.issues.forEach((i) => (errs[i.path[0] as string] = i.message));
      setErrors(errs);
      toast.error("Please fix the highlighted fields");
      return;
    }
    setErrors({});
    setLoading(true);
    try {
      await submitAdmissionResponse({
        name: parsed.data.name,
        email: parsed.data.email,
        phone: parsed.data.phone,
        course: parsed.data.course,
        qualification: parsed.data.qualification,
        message: parsed.data.message || undefined,
      });
      setSubmitted(true);
      toast.success("Application received! Our counsellor will call you soon.");
    } catch (error) {
      const message = isAxiosError(error)
        ? error.response?.data?.message || "Unable to submit your application. Please try again."
        : "Unable to submit your application. Please try again.";
      toast.error(message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <Layout>
      <section className="text-white py-14 md:py-20" style={{ background: "var(--gradient-hero)" }}>
        <div className="container-x max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full bg-gold/20 border border-gold/40 px-3 py-1 text-xs font-semibold text-gold">
            <Sparkles className="h-3.5 w-3.5" /> Admissions Open 2026-27
          </div>
          <h1 className="mt-3 text-3xl md:text-5xl font-extrabold">Online Admission Form</h1>
          <p className="mt-3 text-white/80">Fill this 2-minute form — our career counsellor will call you within 24 hours with course details, fees & scholarship info.</p>
        </div>
      </section>

      <section className="container-x -mt-10 relative z-10 pb-16">
        <div className="grid lg:grid-cols-[1.6fr_1fr] gap-6">
          <div className="rounded-2xl border bg-white shadow-elegant p-6 md:p-8">
            {submitted ? (
              <div className="text-center py-10">
                <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-success/15 text-success">
                  <CheckCircle2 className="h-8 w-8" />
                </div>
                <h2 className="mt-4 text-2xl font-bold">Application Received!</h2>
                <p className="mt-2 text-muted-foreground max-w-md mx-auto">Thanks — our counsellor will call you shortly. For urgent queries call <a href="tel:+917973554990" className="text-primary font-semibold">79735-54990</a>.</p>
                <Button className="mt-6" onClick={() => setSubmitted(false)} variant="outline">Submit Another</Button>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="grid gap-5">
                <h2 className="text-xl font-bold">Applicant Details</h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  <Field label="Full Name *" name="name" error={errors.name}><Input name="name" placeholder="Your full name" required /></Field>
                  <Field label="Mobile Number *" name="phone" error={errors.phone}><Input name="phone" type="tel" placeholder="10-digit mobile" required /></Field>
                </div>
                <Field label="Email *" name="email" error={errors.email}><Input name="email" type="email" placeholder="you@example.com" /></Field>
                <div className="grid sm:grid-cols-2 gap-4">
                  <Field label="Qualification *" name="qualification" error={errors.qualification}>
                    <select
                      name="qualification"
                      required
                      value={qualification}
                      onChange={(e) => setQualification(e.target.value)}
                      className="h-9 w-full rounded-md border border-input bg-background px-3 text-sm"
                    >
                      <option value="">Select…</option>
                      {qualificationOptions.map((item) => (
                        <option key={item} value={item}>{item}</option>
                      ))}
                    </select>
                  </Field>
                  <Field label="Interested Course *" name="course" error={errors.course}>
                    <select
                      name="course"
                      required
                      value={courseId}
                      onChange={(e) => setCourseId(e.target.value)}
                      className="h-9 w-full rounded-md border border-input bg-background px-3 text-sm"
                      disabled={coursesLoading}
                    >
                      <option value="">{coursesLoading ? "Loading courses…" : "Select a course…"}</option>
                      {courses.map((course) => (
                        <option key={course._id} value={course._id}>
                          {course.title}
                        </option>
                      ))}
                    </select>
                  </Field>
                </div>
                <Field label="Message (optional)" name="message" error={errors.message}>
                  <Textarea name="message" rows={3} placeholder="Any question you'd like to ask?" />
                </Field>
                <div className="flex flex-wrap gap-3 pt-2">
                  <Button type="submit" variant="cta" size="xl" disabled={loading}>{loading ? "Submitting…" : "Submit Application"}</Button>
                  <Button asChild variant="outline" size="xl"><a href="tel:+917973554990">Call Instead</a></Button>
                </div>
                <p className="text-xs text-muted-foreground">By submitting, you agree to be contacted by Coding Hubs Institute regarding admissions.</p>
              </form>
            )}
          </div>

          <aside className="space-y-4">
            <div className="rounded-2xl bg-primary text-primary-foreground p-6">
              <h3 className="text-lg font-bold">Why Apply Today?</h3>
              <ul className="mt-4 space-y-3 text-sm">
                {["Free career counselling", "Scholarship up to 25%", "Easy EMI on fees", "Online + Offline classes", "Placement assistance", "Certified programs"].map((t) => (
                  <li key={t} className="flex gap-2"><CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5 text-gold" /> {t}</li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border bg-white p-6">
              <h3 className="font-bold">Prefer to Talk?</h3>
              <p className="text-sm text-muted-foreground mt-1">Our counsellor is one call away.</p>
              <a href="tel:+917973554990" className="mt-3 block text-xl font-extrabold text-primary">📞 79735-54990</a>
              <a href="https://wa.me/917973554990" target="_blank" rel="noreferrer" className="mt-2 block text-sm font-semibold text-success">💬 Chat on WhatsApp</a>
            </div>
          </aside>
        </div>
      </section>
    </Layout>
  );
}

function Field({ label, name, error, children }: { label: string; name: string; error?: string; children: React.ReactNode }) {
  return (
    <div className="grid gap-1.5">
      <Label htmlFor={name}>{label}</Label>
      {children}
      {error && <p className="text-xs text-destructive">{error}</p>}
    </div>
  );
}
