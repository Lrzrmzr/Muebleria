import Link from "next/link";
import { MapPin, Phone } from "lucide-react";
import { FacebookIcon, InstagramIcon } from "@/components/icons/social";
import { SITE } from "@/data/site";

const SOCIAL_LINKS = [
  { href: SITE.social.facebook, label: "Facebook", icon: FacebookIcon },
  { href: SITE.social.instagram, label: "Instagram", icon: InstagramIcon },
];

const CATEGORY_LINKS = ["Salas", "Comedores", "Recámaras", "Colchones"];

export function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-14 md:grid-cols-[1.3fr_1fr_1fr]">
        <div>
          <Link href="/" className="flex items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-clay text-sm font-serif text-white">
              M
            </span>
            <span className="font-serif text-lg text-foreground">{SITE.name}</span>
          </Link>
          <p className="mt-4 max-w-xs text-sm text-foreground/60">
            {SITE.tagline}. Muebles de calidad para sillas, camas, comedores y
            colchones en {SITE.city}.
          </p>
          <nav className="mt-5 flex gap-3">
            {SOCIAL_LINKS.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-foreground/70 transition-colors hover:border-clay hover:text-clay"
              >
                <social.icon size={18} />
              </a>
            ))}
          </nav>
        </div>

        <div>
          <p className="mb-4 text-sm font-medium uppercase tracking-wide text-foreground/50">
            Catálogo
          </p>
          <ul className="space-y-2.5 text-sm text-foreground/70">
            {CATEGORY_LINKS.map((label) => (
              <li key={label}>
                <a href="#catalogo" className="transition-colors hover:text-clay">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="mb-4 text-sm font-medium uppercase tracking-wide text-foreground/50">
            Visítanos
          </p>
          <div className="space-y-3 text-sm text-foreground/70">
            <div className="flex gap-3">
              <MapPin size={18} className="mt-0.5 shrink-0 text-clay" />
              <span>{SITE.address}</span>
            </div>
            <div className="flex gap-3">
              <Phone size={18} className="mt-0.5 shrink-0 text-clay" />
              <a href={`tel:+${SITE.whatsappNumber}`} className="hover:text-clay">
                {SITE.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-6 py-6 text-xs text-foreground/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {SITE.name}. Todos los derechos reservados.</p>
          <p>{SITE.city}</p>
        </div>
      </div>
    </footer>
  );
}
