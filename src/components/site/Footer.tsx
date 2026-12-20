import { Link } from "@tanstack/react-router";
import { GraduationCap, Mail, MapPin, Phone, Facebook, Instagram, Youtube } from "lucide-react";

export function Footer() {
  return (
    <footer className="mt-16 border-t bg-slate-950 text-slate-300">
      <div className="container-x py-14 grid gap-10 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-2">
            <div className="grid h-10 w-10 place-items-center rounded-xl bg-primary text-primary-foreground">
              <GraduationCap className="h-5 w-5" />
            </div>
            <div className="font-extrabold text-white text-lg">Coding Hubs Institute</div>
          </div>
          <p className="mt-3 text-sm text-slate-400 leading-relaxed">
            Punjab's trusted institute for Computer Education, University Degrees & Career Building since 2015.
          </p>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-3">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="/about" className="hover:text-gold">About Us</Link></li>
            <li><Link to="/courses" className="hover:text-gold">Courses</Link></li>
            <li><Link to="/universities" className="hover:text-gold">Universities</Link></li>
            <li><Link to="/admission" className="hover:text-gold">Admission</Link></li>
            <li><Link to="/placements" className="hover:text-gold">Placements</Link></li>
            <li><Link to="/reviews" className="hover:text-gold">Reviews</Link></li>
            <li><Link to="/blog" className="hover:text-gold">Blog</Link></li>
            <li><Link to="/faqs" className="hover:text-gold">FAQs</Link></li>
            <li><Link to="/contact" className="hover:text-gold">Contact</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-3">Popular Courses</h4>
          <ul className="space-y-2 text-sm">
            <li>DCA / ADCA / PGDCA</li>
            <li>Web & Graphic Designing</li>
            <li>Digital Marketing</li>
            <li>BCA / MCA / MBA</li>
            <li>BA / B.Com / B.Sc</li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-3">Contact</h4>
          <ul className="space-y-3 text-sm">
            <li className="flex gap-2"><MapPin className="h-4 w-4 shrink-0 mt-0.5 text-gold" /> Main Bazar, Punjab, India</li>
            <li className="flex gap-2"><Phone className="h-4 w-4 shrink-0 mt-0.5 text-gold" /> <a href="tel:+917973554990">+91 79735-54990</a></li>
            <li className="flex gap-2"><Mail className="h-4 w-4 shrink-0 mt-0.5 text-gold" /> info@codinghubs.in</li>
          </ul>
          <div className="flex gap-2 mt-4">
            <a href="#" className="grid h-9 w-9 place-items-center rounded-full bg-slate-800 hover:bg-primary"><Facebook className="h-4 w-4" /></a>
            <a href="#" className="grid h-9 w-9 place-items-center rounded-full bg-slate-800 hover:bg-primary"><Instagram className="h-4 w-4" /></a>
            <a href="#" className="grid h-9 w-9 place-items-center rounded-full bg-slate-800 hover:bg-primary"><Youtube className="h-4 w-4" /></a>
          </div>
        </div>
      </div>
      <div className="border-t border-slate-800">
        <div className="container-x py-4 text-xs text-slate-500 flex flex-wrap justify-between gap-2">
          <span>© {new Date().getFullYear()} Coding Hubs Institute. All rights reserved.</span>
          <span>Admissions Open 2026-27</span>
        </div>
      </div>
    </footer>
  );
}
