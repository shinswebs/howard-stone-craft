import { createFileRoute } from "@tanstack/react-router";
import heroAsset from "@/assets/hero-foundation.jpg.asset.json";
import foundationAsset from "@/assets/work-foundation-barn.jpg.asset.json";
import flatworkAsset from "@/assets/work-flatwork.jpg.asset.json";
import underpinningAsset from "@/assets/work-underpinning.webp.asset.json";

import logoAsset from "@/assets/jm-logo.asset.json";
import pourSilhouette from "@/assets/pour-silhouette.webp";

const logoUrl = logoAsset.url;
const heroImg = heroAsset.url;
const foundationImg = foundationAsset.url;
const flatworkImg = flatworkAsset.url;
const underpinningImg = underpinningAsset.url;

const PHONE_DISPLAY = "(519) 215‑0359";
const PHONE_HREF = "tel:+15192150359";
const EMAIL = "howard.curran@sympatico.ca";
const EMAIL_HREF = `mailto:${EMAIL}?subject=${encodeURIComponent("Estimate request")}`;

const pageTitle = "J&M Masonry — Concrete & Excavation in Mono, Ontario";
const pageDescription =
  "Howard Curran's J&M Masonry pours foundations, driveways and slabs and runs excavation and site work across Mono, Ontario and surrounding areas. Call or email for a free estimate.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: pageTitle },
      { name: "description", content: pageDescription },
      { property: "og:title", content: pageTitle },
      { property: "og:description", content: pageDescription },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const services = [
  { title: "Foundations", desc: "Footings, foundation walls and slabs poured square, level and built to the print.", img: foundationImg },
  { title: "Driveways & Flatwork", desc: "Driveways, walks, aprons and garage slabs — broom, trowel or exposed finishes.", img: flatworkImg },
  { title: "Underpinning & Site Work", desc: "Shoring, underpinning existing structures and digging out for additions and repairs.", img: underpinningImg },
];

const capabilities = [
  "Poured concrete foundations",
  "Slabs, garage & basement floors",
  "Driveways, walks & aprons",
  "Site excavation & grading",
  "Foundation trenching & backfill",
  "Drainage & utility trenching",
  "Footings & frost walls",
  "Demo, haul-off & lot prep",
];

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <Hero />
      <TrustBar />
      <About />
      <Services />
      <Capabilities />
      <Contact />
      <Footer />
    </div>
  );
}

function Header() {
  return (
    <header className="absolute inset-x-0 top-0 z-20">
      <div className="container-prose flex items-center justify-between py-6">
        <a href="#top" className="flex items-center gap-3">
          <img
            src={logoUrl}
            alt="J&M Masonry — Concreting & Excavation"
            width={220}
            height={132}
            className="h-24 w-auto brightness-0 invert md:h-32"
          />
        </a>
        <nav className="hidden items-center gap-8 text-sm font-medium text-[color:var(--cream)]/85 md:flex">
          <a href="#work" className="hover:text-[color:var(--brass)]">Work</a>
          <a href="#services" className="hover:text-[color:var(--brass)]">Services</a>
          <a href="#about" className="hover:text-[color:var(--brass)]">About</a>
          <a href="#contact" className="hover:text-[color:var(--brass)]">Contact</a>
        </nav>
        <a
          href={PHONE_HREF}
          className="hidden rounded-sm border border-[color:var(--brass)]/60 bg-transparent px-4 py-2 text-sm font-medium text-[color:var(--cream)] transition-colors hover:bg-[color:var(--brass)] hover:text-[color:var(--ink)] md:inline-flex"
        >
          Call for an estimate
        </a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative isolate min-h-[92vh] overflow-hidden">
      <img
        src={heroImg}
        alt="Fresh concrete pour on a residential foundation"
        width={1920}
        height={1280}
        fetchPriority="high"
        className="hero-zoom absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[color:var(--brown-deep)]/85 via-[color:var(--brown-deep)]/55 to-[color:var(--brown-deep)]/90" />
      <div className="relative z-10 container-prose flex min-h-[92vh] flex-col justify-end pb-20 pt-40">
        <div className="max-w-3xl">
          <span className="hero-rise eyebrow rule-brass text-[color:var(--brass)]">
            · CONCRETE & EXCAVATION · 45+ YEARS
          </span>
          <h1 className="mt-6 font-[family-name:var(--font-hero)] text-5xl font-black leading-[1.05] text-[color:var(--cream)] uppercase md:text-7xl">
            <span className="hero-rise block [--rise-delay:0.15s]">Concrete poured right —</span>{" "}
            <em className="hero-rise block text-[color:var(--brass)] not-italic [--rise-delay:0.35s]">ground up the honest way.</em>
          </h1>
          <p className="hero-rise mt-6 max-w-xl text-lg leading-relaxed text-[color:var(--cream)]/85 [--rise-delay:0.6s]">
            J&amp;M Masonry is the concrete and excavation shop of Howard Curran — pouring
            foundations, driveways and slabs and running site work across Mono, Ontario and surrounding areas.
            Own equipment. Honest quotes. Work you can stand on.&nbsp;
          </p>
          <div className="hero-rise mt-10 flex flex-wrap gap-4 [--rise-delay:0.8s]">
            <a
              href="#contact"
              className="inline-flex items-center rounded-sm bg-[color:var(--brass)] px-6 py-3 text-sm font-semibold tracking-wide text-[color:var(--ink)] transition-colors hover:bg-[color:var(--brass-deep)]"
            >
              Request a free estimate
            </a>
            <a
              href="#work"
              className="inline-flex items-center rounded-sm border border-[color:var(--cream)]/40 px-6 py-3 text-sm font-semibold tracking-wide text-[color:var(--cream)] transition-colors hover:border-[color:var(--brass)] hover:text-[color:var(--brass)]"
            >
              See recent work
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function TrustBar() {
  const items = [
            ["1979", "Founded by Howard Curran"],
            ["45+", "Years pouring & digging"],
    ["Fully", "Licensed & insured"],
            ["Own", "Trucks & equipment"],
  ];
  return (
    <section className="border-b border-border bg-[color:var(--cream-deep)]">
      <div className="container-prose grid grid-cols-2 gap-8 py-10 md:grid-cols-4">
        {items.map(([big, small]) => (
          <div key={small} className="flex flex-col items-start">
            <div className="font-[family-name:var(--font-display)] text-3xl text-[color:var(--brown-deep)]">{big}</div>
            <div className="mt-1 text-xs uppercase tracking-[0.18em] text-muted-foreground">{small}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="bg-[color:var(--cream-deep)] py-24 md:py-32">
      <div className="container-prose mx-auto max-w-3xl text-center">
        <span className="eyebrow rule-brass">A word from Howard</span>
        <blockquote className="mt-6 border-l-2 border-[color:var(--brass)] pl-8 text-left">
          <h2 className="text-3xl leading-snug md:text-4xl">
            "If it's worth building, it's worth building once."
          </h2>
        </blockquote>
        <div className="mt-10 space-y-5 text-left text-lg leading-relaxed text-muted-foreground">
          <p>
            I started laying block and pouring concrete when I was sixteen. I opened J&amp;M
            in 1979 because I wanted to run a shop that treated every foundation and every
            driveway like it was going in at my own house.
          </p>
          <p>
            We don't cut corners on the base. We don't rush the pour. We show up when we
            said we would, and we leave the site cleaner than we found it. My son Matt
            learned the trade on my crew before opening his own concrete company — the
            standards here haven't changed since day one.
          </p>
        </div>
        <div className="mt-10 inline-flex items-center gap-4">
          <div className="h-px w-16 bg-[color:var(--brass)]" />
          <div className="text-left">
            <div className="font-[family-name:var(--font-display)] text-lg">Howard Curran</div>
            <div className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Owner · Concrete & Excavation</div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="services" className="bg-[color:var(--brown-deep)] py-24 text-[color:var(--cream)] md:py-32">
      <div className="container-prose">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-xl">
            <span className="eyebrow rule-brass text-[color:var(--brass)]">What we build</span>
            <h2 className="mt-4 text-4xl text-[color:var(--cream)] md:text-5xl">
              Concrete and excavation, done the honest way.
            </h2>
          </div>
          <p className="max-w-sm text-[color:var(--cream)]/75">
            Every job is quoted by Howard himself and built by our small, tenured crew — no
            subcontractors, no surprises.
          </p>
        </div>
        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {services.map((s) => (
            <article key={s.title} className="group">
              <div className="relative overflow-hidden">
                <img
                  src={s.img}
                  alt={s.title}
                  width={1200}
                  height={900}
                  loading="lazy"
                  className="aspect-[4/5] h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[color:var(--brown-deep)]/70 to-transparent" />
              </div>
              <h3 className="mt-6 font-[family-name:var(--font-display)] text-2xl text-[color:var(--cream)]">
                {s.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[color:var(--cream)]/70">{s.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Capabilities() {
  return (
    <section className="py-24 md:py-32">
      <div className="container-prose grid gap-16 md:grid-cols-[4fr_6fr]">
        <div>
          <span className="eyebrow rule-brass">Full capabilities</span>
          <h2 className="mt-5 text-4xl md:text-5xl">From first cut to final finish.</h2>
          <p className="mt-6 text-muted-foreground">
            From breaking ground on a new foundation to a straight, level driveway pour, we
            handle site work, formwork and finish concrete with the same standard.
          </p>
        </div>
        <ul className="grid grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-2">
          {capabilities.map((c) => (
            <li key={c} className="flex items-center gap-4 border-b border-border pb-4">
              <span className="font-[family-name:var(--font-display)] text-sm text-[color:var(--brass-deep)]">
                ◆
              </span>
              <span className="text-[15px]">{c}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}


function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden bg-[color:var(--brown-deep)] pt-24 pb-40 text-[color:var(--cream)] md:pt-32 md:pb-64">
      <img
        src={pourSilhouette}
        alt=""
        aria-hidden="true"
        loading="lazy"
        width={1600}
        height={521}
        className="pointer-events-none absolute bottom-0 left-1/2 h-auto w-full max-w-6xl -translate-x-1/2 select-none opacity-[0.07] [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]"
      />
      <div className="container-prose relative grid gap-16 md:grid-cols-2 md:items-start">
        <div>
          <span className="eyebrow rule-brass text-[color:var(--brass)]">Get a free estimate</span>
          <h2 className="mt-5 text-4xl text-[color:var(--cream)] md:text-5xl">
            Tell Howard what you're thinking about pouring.
          </h2>
          <p className="mt-6 max-w-md text-[color:var(--cream)]/75">
            Estimates are free, in person, and unhurried. We serve Mono, Ontario
            and surrounding areas and take on a limited number of projects each season.
          </p>
          <dl className="mt-10 text-[color:var(--cream)]/85">
            <div>
              <dt className="text-xs uppercase tracking-[0.2em] text-[color:var(--brass)]">Hours</dt>
              <dd className="mt-1 text-lg">Mon – Sun · 7:00 AM – 9:00 PM</dd>
            </div>
          </dl>
        </div>
        <div className="space-y-5">
          <a
            href={PHONE_HREF}
            className="group block border border-[color:var(--brass)]/30 bg-[color-mix(in_oklab,var(--brown)_40%,var(--brown-deep))] p-8 transition-colors hover:border-[color:var(--brass)]"
          >
            <span className="text-xs uppercase tracking-[0.2em] text-[color:var(--brass)]">Call Howard</span>
            <span className="mt-2 block font-[family-name:var(--font-display)] text-4xl text-[color:var(--cream)] transition-colors group-hover:text-[color:var(--brass)] md:text-5xl">
              {PHONE_DISPLAY}
            </span>
            <span className="mt-2 block text-sm text-[color:var(--cream)]/65">The fastest way to book an estimate.</span>
          </a>
          <a
            href={EMAIL_HREF}
            className="group block border border-[color:var(--brass)]/30 bg-[color-mix(in_oklab,var(--brown)_40%,var(--brown-deep))] p-8 transition-colors hover:border-[color:var(--brass)]"
          >
            <span className="text-xs uppercase tracking-[0.2em] text-[color:var(--brass)]">Email Howard</span>
            <span className="mt-2 block text-xl break-all text-[color:var(--cream)] transition-colors group-hover:text-[color:var(--brass)] md:text-2xl">
              {EMAIL}
            </span>
            <span className="mt-2 block text-sm text-[color:var(--cream)]/65">
              Send a few lines about the job, and photos if you have them.
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[color:var(--ink)] py-10 text-[color:var(--cream)]/70">
      <div className="container-prose flex flex-col items-center justify-between gap-4 text-sm md:flex-row">
        <div className="flex items-center gap-3">
          <img
            src={logoUrl}
            alt="J&M Masonry"
            width={160}
            height={96}
            className="h-10 w-auto brightness-0 invert opacity-90"
          />
          <span>Howard Curran · Concrete & Excavation</span>
        </div>
        <div className="text-xs uppercase tracking-[0.2em]">© {new Date().getFullYear()} · Licensed &amp; Insured in Ontario</div>
      </div>
    </footer>
  );
}
