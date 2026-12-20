import { MessageCircle, Phone } from "lucide-react";

export function FloatingActions() {
  return (
    <>
      <a
        href="https://wa.me/917973554990?text=Hello%2C%20I%20want%20info%20about%20admissions"
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-24 right-4 md:bottom-6 z-40 grid h-14 w-14 place-items-center rounded-full bg-success text-white shadow-xl hover:scale-110 transition"
        aria-label="WhatsApp"
      >
        <MessageCircle className="h-6 w-6" />
      </a>
      <a
        href="tel:+917973554990"
        className="fixed bottom-24 right-20 md:bottom-6 md:right-24 z-40 grid h-14 w-14 place-items-center rounded-full bg-primary text-primary-foreground shadow-xl hover:scale-110 transition"
        aria-label="Call"
      >
        <Phone className="h-6 w-6" />
      </a>
    </>
  );
}
