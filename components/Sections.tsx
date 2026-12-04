import Image from "next/image";
import { ArrowRight, Check, Mail, MessageCircle, Phone, Linkedin, Hotel, ShoppingBag, Warehouse, Target } from "lucide-react";
import { Reveal } from "./Reveal";
import { Icon } from "./Icon";
import { Year } from "./Year";
import {
  site, stats, responsibilities, techCards, flow, leadership, capabilities, getImage,
} from "@/lib/content";

function Heading({ eyebrow, title, sub, light = false }: { eyebrow?: string; title: string; sub?: string; light?: boolean }) {
  return (
    <div className="mb-12 max-w-3xl">
      {eyebrow && <p className="mb-3 text-xs font-medium uppercase tracking-[0.25em] text-gold">{eyebrow}</p>}
      <h2 className={`font-serif text-3xl leading-tight sm:text-4xl ${light ? "text-navy" : "text-ivory"}`}>{title}</h2>
      <div className="mt-4 h-px w-16 bg-gold" aria-hidden="true" />
      {sub && <p className={`mt-4 ${light ? "text-navy/70" : "text-silver"}`}>{sub}</p>}
    </div>
  );
}

const wrap = "mx-auto max-w-6xl px-5";

/* ───────── ABOUT ───────── */
export function About() {
  const aboutImg = getImage("about");
  return (
    <section id="about" className="bg-ivory py-20 text-navy">
      <div className={wrap}>
        <Reveal>
          <Heading eyebrow="Professional Overview" title="Operational Leadership Meets Smart Parking Technology." light />
        </Reveal>
        <div className="grid items-start gap-10 md:grid-cols-[1fr_1fr_0.7fr]">
          <Reveal className="space-y-4 leading-relaxed text-navy/80">
            <p>I am an experienced Parking Operations Manager with nearly 10 years of practical industry experience in Dubai.</p>
            <p>
              My professional background combines direct parking operations, multi-site management, staff supervision,
              customer service, and advanced parking technology.
            </p>
            <p>
              At Omni Park Management Services, I oversee parking operations across approximately 5–6 active locations,
              including major shopping malls, luxury hotels, and commercial properties.
            </p>
          </Reveal>
          <Reveal delay={100} className="space-y-4 leading-relaxed text-navy/80">
            <p>
              My experience covers the complete operational environment, from managing attendants and parking facilities
              to monitoring automated barrier systems, ANPR technology, ticketless parking solutions, and integrated
              parking platforms.
            </p>
            <p>
              I believe successful parking management requires more than efficient vehicle movement. It requires
              operational discipline, reliable technology, proactive leadership, safety, and a seamless customer experience.
            </p>
          </Reveal>
          {aboutImg && (
            <Reveal delay={200} className="hidden md:block">
              <div className="relative aspect-[3/4] overflow-hidden rounded-2xl border border-gold/50">
                <Image src={aboutImg} alt="Aerial view of a managed car park" fill sizes="(max-width: 768px) 0px, 280px" className="object-cover" />
              </div>
            </Reveal>
          )}
        </div>

        <dl className="mt-14 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 80}>
              <div className="h-full rounded-xl border border-navy/10 bg-white p-5">
                <dt className="order-2 mt-1 text-sm text-navy/60">{s.label}</dt>
                <dd className="font-serif text-xl text-navy sm:text-2xl">{s.value}</dd>
              </div>
            </Reveal>
          ))}
        </dl>
        <p className="mt-3 text-xs text-navy/50">Figures are approximate and self-reported, not independently verified.</p>
      </div>
    </section>
  );
}

/* ───────── EXPERIENCE ───────── */
export function Experience() {
  return (
    <section id="experience" className="bg-navy py-20">
      <div className={wrap}>
        <Reveal>
          <Heading eyebrow="Career" title="Professional Experience" />
        </Reveal>
        <Reveal>
          <div className="mb-10 rounded-2xl border border-gold/25 bg-charcoal p-6 sm:p-8">
            <p className="text-sm uppercase tracking-widest text-gold">Omni Park Management Services – UAE</p>
            <h3 className="mt-1 font-serif text-2xl text-ivory">Operations Manager</h3>
            <p className="mt-1 text-sm text-silver">{site.employmentDates}</p>
            <p className="mt-4 max-w-3xl leading-relaxed text-silver">
              Responsible for managing and overseeing multi-site parking operations, directly supervising operational
              personnel, coordinating facilities and equipment, handling customer concerns, and maintaining operational
              efficiency across different parking environments.
            </p>
          </div>
        </Reveal>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {responsibilities.map((r, i) => (
            <Reveal key={r.title} delay={(i % 3) * 80}>
              <article className="h-full rounded-2xl border border-gold/15 bg-charcoal/60 p-6 transition hover:-translate-y-1 hover:border-gold/50">
                <Icon name={r.icon} className="mb-4 text-gold" size={26} />
                <h3 className="font-serif text-lg text-ivory">{r.title}</h3>
                <ul className="mt-4 space-y-2">
                  {r.items.map((it) => (
                    <li key={it} className="flex gap-2 text-sm text-silver">
                      <Check size={15} className="mt-0.5 shrink-0 text-gold" aria-hidden="true" />
                      <span>{it}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────── TECHNOLOGY ───────── */
export function Technology() {
  const techImg = getImage("technology");
  return (
    <section id="technology" className="bg-charcoal py-20">
      <div className={wrap}>
        <Reveal>
          <Heading
            eyebrow="Smart Parking"
            title="Technology-Driven Parking Operations."
            sub="Practical Experience Across Automated Parking Infrastructure, Vehicle Recognition, and Integrated Parking Management."
          />
        </Reveal>
        {techImg && (
          <Reveal>
            <div className="relative mb-10 h-56 overflow-hidden rounded-2xl border border-gold/25 sm:h-72">
              <Image src={techImg} alt="Multi-level car park with automated space guidance sensors" fill sizes="(max-width: 1152px) 100vw, 1152px" className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-navy/70 via-transparent to-transparent" aria-hidden="true" />
            </div>
          </Reveal>
        )}
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {techCards.map((c, i) => (
            <Reveal key={c.title} delay={(i % 3) * 80}>
              <article className="h-full rounded-2xl border border-gold/15 bg-navy p-6 transition hover:-translate-y-1 hover:border-gold/50">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-gold/40 text-gold">
                  <Icon name={c.icon} size={22} />
                </div>
                <h3 className="text-sm font-semibold uppercase tracking-widest text-ivory">{c.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-silver">{c.text}</p>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="mt-14">
            <h3 className="mb-6 font-serif text-xl text-ivory">An illustrative parking workflow</h3>
            <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-6">
              {flow.map((step, i) => (
                <li key={step} className="relative rounded-xl border border-gold/25 bg-navy p-4 text-center">
                  <span className="mb-2 block font-serif text-2xl text-gold">{String(i + 1).padStart(2, "0")}</span>
                  <span className="text-xs uppercase tracking-wider text-ivory">{step}</span>
                  {i < flow.length - 1 && (
                    <ArrowRight size={16} className="absolute -right-3 top-1/2 z-10 hidden -translate-y-1/2 text-gold lg:block" aria-hidden="true" />
                  )}
                </li>
              ))}
            </ol>
            <p className="mt-4 text-xs text-silver/80">
              Illustrative explanation of a typical workflow; configurations vary from site to site.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ───────── INDUSTRIES ───────── */
function IndustryCard({
  imageKey, icon, title, points, tall = false,
}: {
  imageKey: "hospitality" | "mall" | "commercial";
  icon: React.ReactNode;
  title: string;
  points: string[];
  tall?: boolean;
}) {
  const img = getImage(imageKey);
  return (
    <article className={`relative overflow-hidden rounded-2xl border border-gold/20 bg-charcoal ${tall ? "min-h-[360px]" : "min-h-[260px]"}`}>
      {img && <Image src={img} alt="" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover opacity-90" />}
      <div className="absolute inset-0 bg-navy/55 bg-gradient-to-t from-navy via-navy/40 to-transparent" aria-hidden="true" />
      <div className="relative flex h-full flex-col justify-end p-6 sm:p-8">
        <div className="mb-3 text-gold">{icon}</div>
        <h3 className="font-serif text-2xl text-ivory">{title}</h3>
        <ul className="mt-4 grid gap-x-6 gap-y-1.5 text-sm text-silver sm:grid-cols-2">
          {points.map((p) => (
            <li key={p} className="flex gap-2">
              <Check size={15} className="mt-0.5 shrink-0 text-gold" aria-hidden="true" />
              {p}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

export function Industries() {
  return (
    <section id="industries" className="bg-navy py-20">
      <div className={wrap}>
        <Reveal>
          <Heading eyebrow="Industry Experience" title="Operating Across Diverse Parking Environments." />
        </Reveal>
        <div className="grid gap-5 md:grid-cols-2">
          <Reveal>
            <IndustryCard
              tall
              imageKey="hospitality"
              icon={<Hotel size={28} aria-hidden="true" />}
              title="Luxury Hospitality"
              points={["Guest arrival and departure", "Valet operations", "Vehicle movement coordination", "Premium guest interaction", "Driveway management", "Parking service quality"]}
            />
          </Reveal>
          <Reveal delay={100}>
            <IndustryCard
              tall
              imageKey="mall"
              icon={<ShoppingBag size={28} aria-hidden="true" />}
              title="High-Volume Shopping Malls"
              points={["Heavy vehicle traffic", "Automated parking systems", "High-volume entry and exit", "Traffic flow optimization", "Parking capacity utilization", "Operational team coordination"]}
            />
          </Reveal>
          <Reveal className="md:col-span-2">
            <IndustryCard
              imageKey="commercial"
              icon={<Warehouse size={28} aria-hidden="true" />}
              title="Commercial Parking Facilities"
              points={["Operational support", "Access control", "Equipment functionality", "Customer service"]}
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ───────── LEADERSHIP + VALUE ───────── */
export function Expertise() {
  return (
    <section id="expertise" className="bg-ivory py-20 text-navy">
      <div className={wrap}>
        <Reveal>
          <Heading eyebrow="Management & Leadership" title="Leading People. Managing Operations. Delivering Results." light />
        </Reveal>
        <div className="grid gap-10 md:grid-cols-2">
          <Reveal>
            <ul className="grid gap-3 sm:grid-cols-2">
              {leadership.map((l) => (
                <li key={l} className="flex items-start gap-2 rounded-lg border border-navy/10 bg-white px-4 py-3 text-sm">
                  <Check size={16} className="mt-0.5 shrink-0 text-gold" aria-hidden="true" /> {l}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={100}>
            <blockquote className="rounded-2xl bg-navy p-8 font-serif text-lg italic leading-relaxed text-ivory">
              &ldquo;My management approach is built around hands-on operational involvement, clear communication, team
              accountability, proactive problem-solving, and a consistent focus on customer experience.&rdquo;
            </blockquote>
          </Reveal>
        </div>

        <div className="mt-20">
          <Reveal>
            <Heading eyebrow="Value Proposition" title="What I Bring to a Luxury Hospitality Parking Operation." light />
          </Reveal>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {capabilities.map((c, i) => (
              <Reveal key={c.title} delay={(i % 3) * 80}>
                <article className="h-full rounded-2xl border border-navy/10 bg-white p-6 transition hover:-translate-y-1 hover:border-gold">
                  <Icon name={c.icon} size={26} className="mb-4 text-gold" />
                  <h3 className="text-sm font-semibold uppercase tracking-widest">{c.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-navy/70">{c.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────── CAREER OBJECTIVE ───────── */
export function Objective() {
  const bg = getImage("hospitality");
  return (
    <section className="relative overflow-hidden bg-charcoal py-24">
      {bg && <Image src={bg} alt="" fill sizes="100vw" className="object-cover opacity-40" />}
      <div className="absolute inset-0 bg-navy/70" aria-hidden="true" />
      <div className={`${wrap} relative text-center`}>
        <Reveal>
          <Target className="mx-auto mb-4 text-gold" size={30} aria-hidden="true" />
          <h2 className="mx-auto max-w-3xl font-serif text-3xl text-ivory sm:text-4xl">
            Committed to the Future of Luxury Parking Operations.
          </h2>
          <div className="mx-auto mt-4 h-px w-16 bg-gold" aria-hidden="true" />
          <div className="mx-auto mt-6 max-w-3xl space-y-4 leading-relaxed text-silver">
            <p>
              I am interested in contributing my nearly 10 years of parking operations experience, technical
              understanding, and operational leadership to an established luxury hospitality organization.
            </p>
            <p>
              My career objective is to support world-class parking services through efficient operations, professional
              valet management, advanced parking technology, and an exceptional guest experience.
            </p>
          </div>
          <a
            href="#contact"
            className="mt-8 inline-block rounded-full bg-gold px-7 py-3 text-sm font-semibold text-navy transition hover:bg-ivory"
          >
            Get in Touch
          </a>
        </Reveal>
      </div>
    </section>
  );
}

/* ───────── CONTACT + FOOTER ───────── */
export function Contact() {
  const btn =
    "flex items-center gap-4 rounded-xl border border-gold/25 bg-charcoal p-4 transition hover:border-gold";
  return (
    <section id="contact" className="bg-navy py-20">
      <div className={wrap}>
        <Reveal>
          <Heading
            eyebrow="Contact"
            title="Let's Connect."
            sub="For professional opportunities, industry discussions, and parking operations management enquiries, please feel free to get in touch."
          />
        </Reveal>
        <Reveal>
          <p className="font-serif text-2xl text-ivory">{site.name}</p>
          <p className="mb-8 text-silver">Dubai, United Arab Emirates</p>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <a href={`tel:${site.phoneTel}`} className={btn}>
              <Phone className="text-gold" aria-hidden="true" />
              <span><span className="block text-xs uppercase tracking-widest text-silver">Phone</span>{site.phoneDisplay}</span>
            </a>
            <a href={`mailto:${site.email}`} className={btn}>
              <Mail className="text-gold" aria-hidden="true" />
              <span className="min-w-0 break-all"><span className="block text-xs uppercase tracking-widest text-silver">Email</span>{site.email}</span>
            </a>
            <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener noreferrer" className={btn}>
              <MessageCircle className="text-gold" aria-hidden="true" />
              <span><span className="block text-xs uppercase tracking-widest text-silver">WhatsApp</span>Message me</span>
            </a>
            {site.linkedin && (
              <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className={btn}>
                <Linkedin className="text-gold" aria-hidden="true" />
                <span><span className="block text-xs uppercase tracking-widest text-silver">LinkedIn</span>View profile</span>
              </a>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-gold/15 bg-navy py-10 text-center">
      <p className="font-serif tracking-[0.2em] text-ivory">{site.name}</p>
      <p className="mt-2 px-5 text-sm text-silver">
        Parking Operations Manager | Smart Parking Technology | Hospitality Parking Operations
      </p>
      <p className="text-sm text-silver">Dubai, UAE</p>
      <p className="mt-4 text-xs text-silver/70">
        &copy; <Year /> {site.name}. All rights reserved.
      </p>
    </footer>
  );
}
