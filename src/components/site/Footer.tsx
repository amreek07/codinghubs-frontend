import { Link } from "@tanstack/react-router";
import { GraduationCap, Mail, MapPin, Phone, Facebook, Instagram, Youtube } from "lucide-react";
import { useFooter, type FooterLink } from "@/api/footer";

const fallbackFooter = {
  instituteName: "Coding Hubs Institute",
  tagline: "Punjab's trusted institute for Computer Education, University Degrees & Career Building since 2015.",
  quickLinks: [
    { id: "about", label: "About Us", href: "/about" },
    { id: "courses", label: "Courses", href: "/courses" },
    { id: "universities", label: "Universities", href: "/universities" },
    { id: "admission", label: "Admission", href: "/admission" },
    { id: "placements", label: "Placements", href: "/placements" },
    { id: "reviews", label: "Reviews", href: "/reviews" },
    { id: "blog", label: "Blog", href: "/blog" },
    { id: "faqs", label: "FAQs", href: "/faqs" },
    { id: "contact", label: "Contact", href: "/contact" },
  ],
  popularCourses: [
    { id: "dca", label: "DCA / ADCA / PGDCA", href: "" },
    { id: "web", label: "Web & Graphic Designing", href: "" },
    { id: "dm", label: "Digital Marketing", href: "" },
    { id: "bca", label: "BCA / MCA / MBA", href: "" },
    { id: "ba", label: "BA / B.Com / B.Sc", href: "" },
  ],
  address: "Main Bazar, Punjab, India",
  phone: "+91 79735-54990",
  email: "info@codinghubs.in",
  facebook: "#",
  instagram: "#",
  youtube: "#",
  copyright: `© ${new Date().getFullYear()} Coding Hubs Institute. All rights reserved.`,
};

function NavItem({ link }: { link: FooterLink }) {
  if (!link.href) {
    return <span>{link.label}</span>;
  }

  if (link.href.startsWith("http")) {
    return (
      <a href={link.href} target="_blank" rel="noopener noreferrer" className="hover:text-gold">
        {link.label}
      </a>
    );
  }

  return (
    <Link to={link.href as "/"} className="hover:text-gold">
      {link.label}
    </Link>
  );
}

function toTelHref(phone: string) {
  return `tel:${phone.replace(/[^\d+]/g, "")}`;
}

export function Footer() {
  const { data } = useFooter();
  const footer = data ?? fallbackFooter;

  return (
    <footer className="mt-16 border-t bg-slate-950 text-slate-300">
      <div className="container-x py-14 grid gap-10 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-2">
            <div className="grid h-10 w-10 place-items-center rounded-xl bg-primary text-primary-foreground">
              <GraduationCap className="h-5 w-5" />
            </div>
            <div className="font-extrabold text-white text-lg">{footer.instituteName}</div>
          </div>
          <p className="mt-3 text-sm text-slate-400 leading-relaxed">
            {footer.tagline}
          </p>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-3">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            {footer.quickLinks.map((link) => (
              <li key={link.id}>
                <NavItem link={link} />
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-3">Popular Courses</h4>
          <ul className="space-y-2 text-sm">
            {footer.popularCourses.map((course) => (
              <li key={course.id}>
                <NavItem link={course} />
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-3">Contact</h4>
          <ul className="space-y-3 text-sm">
            <li className="flex gap-2"><MapPin className="h-4 w-4 shrink-0 mt-0.5 text-gold" /> {footer.address}</li>
            <li className="flex gap-2"><Phone className="h-4 w-4 shrink-0 mt-0.5 text-gold" /> <a href={toTelHref(footer.phone)}>{footer.phone}</a></li>
            <li className="flex gap-2"><Mail className="h-4 w-4 shrink-0 mt-0.5 text-gold" /> <a href={`mailto:${footer.email}`}>{footer.email}</a></li>
          </ul>
          <div className="flex gap-2 mt-4">
            {footer.facebook && (
              <a href={footer.facebook} target="_blank" rel="noopener noreferrer" className="grid h-9 w-9 place-items-center rounded-full bg-slate-800 hover:bg-primary">
                <Facebook className="h-4 w-4" />
              </a>
            )}
            {footer.instagram && (
              <a href={footer.instagram} target="_blank" rel="noopener noreferrer" className="grid h-9 w-9 place-items-center rounded-full bg-slate-800 hover:bg-primary">
                <Instagram className="h-4 w-4" />
              </a>
            )}
            {footer.youtube && (
              <a href={footer.youtube} target="_blank" rel="noopener noreferrer" className="grid h-9 w-9 place-items-center rounded-full bg-slate-800 hover:bg-primary">
                <Youtube className="h-4 w-4" />
              </a>
            )}
          </div>
        </div>
      </div>
      <div className="border-t border-slate-800">
        <div className="container-x py-4 text-xs text-slate-500 flex flex-wrap justify-between gap-2">
          <span>{footer.copyright}</span>
          <span>{footer.admissionsLine}</span>
        </div>
      </div>
    </footer>
  );
}
