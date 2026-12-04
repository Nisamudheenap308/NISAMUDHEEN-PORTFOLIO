import Image from "next/image";
import { Mail, Phone, Linkedin, Download, ScanLine, KeyRound, Building2 } from "lucide-react";
import { site, getImage } from "@/lib/content";

export function Hero({ cvHref }: { cvHref: string | null }) {
  const portrait = getImage("portrait");
  const heroBg = getImage("hero");

  return (
    <section id="home" className="relative overflow-hidden bg-navy pt-16">
      {heroBg && (
        <Image src={heroBg} alt="" fill priority sizes="100vw" className="object-cover opacity-20" />
      )}
      <div className="absolute inset-0 bg-gradient-to-b from-navy/60 via-navy/80 to-navy" aria-hidden="true" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 md:grid-cols-[1.15fr_0.85fr] md:py-24">
        <div>
          <p className="mb-5 text-xs font-medium uppercase tracking-[0.25em] text-gold">
            Parking Operations | Smart Parking | Hospitality
          </p>
          <h1 className="font-serif text-4xl tracking-wide text-ivory sm:text-6xl">NISAMUDHEEN A</h1>
          <p className="mt-3 text-xl text-gold sm:text-2xl">Parking Operations Manager</p>
          <p className="mt-6 max-w-xl font-serif text-lg italic leading-relaxed text-ivory/90">
            Driving Operational Excellence Through Smart Parking Technology, Team Leadership &amp; Exceptional Service.
          </p>
          <p className="mt-5 max-w-xl leading-relaxed text-silver">
            Nearly a decade of hands-on experience managing multi-site parking operations, automated parking systems,
            valet services, and high-volume commercial and hospitality parking environments across the UAE.
          </p>
          <p className="mt-3 text-sm text-silver">Dubai, United Arab Emirates</p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#experience" className="rounded-full bg-gold px-6 py-3 text-sm font-semibold text-navy transition hover:bg-ivory">
              Explore My Experience
            </a>
            {cvHref && (
              <a
                href={cvHref}
                download
                className="inline-flex items-center gap-2 rounded-full border border-gold px-6 py-3 text-sm font-semibold text-gold transition hover:bg-gold hover:text-navy"
              >
                <Download size={16} aria-hidden="true" /> Download My CV
              </a>
            )}
            <a href="#contact" className="rounded-full border border-silver/40 px-6 py-3 text-sm font-semibold text-ivory transition hover:border-gold hover:text-gold">
              Contact Me
            </a>
          </div>

          <ul className="mt-8 flex gap-3">
            <li>
              <a href={`mailto:${site.email}`} aria-label="Email" className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/40 text-gold transition hover:bg-gold hover:text-navy">
                <Mail size={18} />
              </a>
            </li>
            <li>
              <a href={`tel:${site.phoneTel}`} aria-label="Call" className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/40 text-gold transition hover:bg-gold hover:text-navy">
                <Phone size={18} />
              </a>
            </li>
            {site.linkedin && (
              <li>
                <a href={site.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/40 text-gold transition hover:bg-gold hover:text-navy">
                  <Linkedin size={18} />
                </a>
              </li>
            )}
          </ul>
        </div>

        <div className="relative mx-auto w-full max-w-sm">
          <div className="absolute -inset-3 rounded-t-[999px] rounded-b-3xl border border-gold/40" aria-hidden="true" />
          <div className="relative aspect-[4/5] overflow-hidden rounded-t-[999px] rounded-b-2xl bg-charcoal">
            {portrait ? (
              <Image
                src={portrait}
                alt="Portrait of Nisamudheen A"
                fill
                priority
                sizes="(max-width: 768px) 80vw, 380px"
                className="object-cover object-top"
              />
            ) : (
              <div className="flex h-full items-center justify-center text-sm text-silver">[Add portrait: public/images/portrait.jpg]</div>
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-navy/50 to-transparent" aria-hidden="true" />
          </div>

          <div className="absolute -left-4 bottom-16 flex items-center gap-2 rounded-xl border border-gold/30 bg-charcoal/95 px-3 py-2 text-xs text-ivory shadow-lg sm:-left-8">
            <ScanLine size={16} className="text-gold" aria-hidden="true" /> ANPR / AMPR
          </div>
          <div className="absolute -right-2 top-20 flex items-center gap-2 rounded-xl border border-gold/30 bg-charcoal/95 px-3 py-2 text-xs text-ivory shadow-lg sm:-right-6">
            <KeyRound size={16} className="text-gold" aria-hidden="true" /> Valet Operations
          </div>
          <div className="absolute -right-2 bottom-4 flex items-center gap-2 rounded-xl border border-gold/30 bg-charcoal/95 px-3 py-2 text-xs text-ivory shadow-lg sm:-right-6">
            <Building2 size={16} className="text-gold" aria-hidden="true" /> Multi-Site
          </div>
        </div>
      </div>
    </section>
  );
}
