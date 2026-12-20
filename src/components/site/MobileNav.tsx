import { Link } from "@tanstack/react-router";
import { Home, BookOpen, GraduationCap, Phone, MessageCircle } from "lucide-react";

export function MobileNav() {
  const items = [
    { to: "/", icon: Home, label: "Home" },
    { to: "/courses", icon: BookOpen, label: "Courses" },
    { to: "/admission", icon: GraduationCap, label: "Admission" },
  ];
  return (
    <nav className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur border-t shadow-[0_-8px_24px_-12px_rgba(0,0,0,0.15)]">
      <div className="grid grid-cols-5 h-16">
        {items.map((it) => (
          <Link
            key={it.to}
            to={it.to}
            activeProps={{ className: "text-primary" }}
            activeOptions={{ exact: it.to === "/" }}
            className="flex flex-col items-center justify-center gap-0.5 text-[10px] font-medium text-muted-foreground"
          >
            <it.icon className="h-5 w-5" />
            {it.label}
          </Link>
        ))}
        <a href="https://wa.me/917973554990" target="_blank" rel="noreferrer" className="flex flex-col items-center justify-center gap-0.5 text-[10px] font-medium text-success">
          <MessageCircle className="h-5 w-5" />
          WhatsApp
        </a>
        <a href="tel:+917973554990" className="flex flex-col items-center justify-center gap-0.5 text-[10px] font-medium text-primary">
          <Phone className="h-5 w-5" />
          Call
        </a>
      </div>
    </nav>
  );
}
