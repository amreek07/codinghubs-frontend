import { Link } from "@tanstack/react-router";
import { Menu, Phone, X, GraduationCap } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";

const desktopNav = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/courses", label: "Courses" },
  { to: "/admission", label: "Admission" },
  { to: "/gallery", label: "Gallery" },
  { to: "/contact", label: "Contact" },
];

const mobileNav = [
  ...desktopNav,
  { to: "/universities", label: "Universities" },
  { to: "/placements", label: "Placements" },
  { to: "/reviews", label: "Reviews" },
  { to: "/blog", label: "Blog" },
  { to: "/faqs", label: "FAQs" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b bg-white/95 backdrop-blur-md">
      <div className="container-x grid h-[72px] grid-cols-[1fr_auto] items-center gap-4 lg:grid-cols-[1fr_auto_1fr]">
        <Link to="/" className="flex items-center gap-2 min-w-0 justify-self-start">
          <div className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground shadow-elegant">
            <GraduationCap className="h-5 w-5" />
          </div>
          <div className="min-w-0 leading-tight">
            <div className="truncate text-base font-extrabold text-primary">Coding Hubs</div>
            <div className="text-[10px] font-medium tracking-[0.22em] text-muted-foreground uppercase">Institute</div>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-1">
          {desktopNav.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              activeProps={{ className: "text-primary bg-accent" }}
              activeOptions={{ exact: n.to === "/" }}
              className="px-3.5 py-1.5 rounded-full text-sm font-medium text-foreground/80 hover:text-primary hover:bg-accent transition-colors"
            >
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:flex items-center justify-self-end gap-4">
          <a href="tel:+917973554990" className="flex items-center gap-2 text-sm font-medium text-foreground/80 hover:text-primary">
            <Phone className="h-4 w-4" /> 79735-54990
          </a>
          <Button asChild variant="cta" size="sm" className="h-9 rounded-full px-4">
            <Link to="/admission">Apply Now</Link>
          </Button>
        </div>

        <button className="lg:hidden justify-self-end p-2" onClick={() => setOpen(!open)} aria-label="Menu">
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden border-t bg-white">
          <div className="container-x py-3 flex flex-col gap-1">
            {mobileNav.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                onClick={() => setOpen(false)}
                activeProps={{ className: "text-primary bg-accent" }}
                activeOptions={{ exact: n.to === "/" }}
                className="px-3 py-2.5 rounded-md text-sm font-medium hover:bg-accent"
              >
                {n.label}
              </Link>
            ))}
            <div className="flex gap-2 pt-2">
              <Button asChild variant="outline" size="sm" className="flex-1">
                <a href="tel:+917973554990"><Phone className="h-4 w-4" /> Call</a>
              </Button>
              <Button asChild variant="cta" size="sm" className="flex-1">
                <Link to="/admission" onClick={() => setOpen(false)}>Apply Now</Link>
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
