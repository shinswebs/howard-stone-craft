import { createFileRoute } from "@tanstack/react-router";
import heroAsset from "@/assets/hero-foundation.jpg.asset.json";
import foundationAsset from "@/assets/work-foundation-barn.jpg.asset.json";
import flatworkAsset from "@/assets/work-flatwork.jpg.asset.json";
import underpinningAsset from "@/assets/work-underpinning.webp.asset.json";
import howardImg from "@/assets/howard-portrait.jpg";
import logoAsset from "@/assets/jm-logo.asset.json";

const logoUrl = logoAsset.url;
const heroImg = heroAsset.url;
const foundationImg = foundationAsset.url;
const flatworkImg = flatworkAsset.url;
const underpinningImg = underpinningAsset.url;

export const Route = createFileRoute("/")({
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
      <Testimonials />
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
            className="h-16 w-auto brightness-0 invert"
          />
        </a>
        <nav className="hidden items-center gap-8 text-sm font-medium text-[color:var(--cream)]/85 md:flex">
          <a href="#work" className="hover:text-[color:var(--brass)]">Work</a>
          <a href="#services" className="hover:text-[color:var(--brass)]">Services</a>
          <a href="#about" className="hover:text-[color:var(--brass)]">About</a>
          <a href="#contact" className="hover:text-[color:var(--brass)]">Contact</a>
        </nav>
        <a
          href="tel:+15192150359"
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
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[color:var(--brown-deep)]/85 via-[color:var(--brown-deep)]/55 to-[color:var(--brown-deep)]/90" />
      <div className="relative z-10 container-prose flex min-h-[92vh] flex-col justify-end pb-20 pt-40">
        <div className="max-w-3xl">
          <span className="eyebrow rule-brass text-[color:var(--brass)]">
            Massachusetts · Concrete & Excavation · 45+ Years
          </span>
          <h1 className="mt-6 font-[family-name:var(--font-display)] text-5xl leading-[1.05] text-[color:var(--cream)] md:text-7xl">
            Concrete poured right — <em className="text-[color:var(--brass)] not-italic">ground up the honest way.</em>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-[color:var(--cream)]/85">
            J&amp;M Masonry is the concrete and excavation shop of Howard Curran — pouring
            foundations, driveways and slabs and running site work across New England since 1979.
            Own equipment. Honest quotes. Work you can build a house on — literally.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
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
            ["1978", "Founded by Howard Curran"],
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
    <section id="about" className="py-24 md:py-32">
      <div className="container-prose grid gap-16 md:grid-cols-[5fr_6fr] md:items-center">
        <div className="relative">
          <div className="absolute -inset-3 -z-10 border border-[color:var(--brass)]/50" />
          <img
            src={howardImg}
            alt="Howard Curran, master mason"
            width={1000}
            height={1200}
            loading="lazy"
            className="h-full w-full object-cover"
          />
        </div>
        <div>
          <span className="eyebrow rule-brass">A word from Howard</span>
          <h2 className="mt-5 text-4xl md:text-5xl">
            "If it's worth building, it's worth building once."
          </h2>
          <div className="mt-8 space-y-5 text-lg leading-relaxed text-muted-foreground">
            <p>
              I started laying block and pouring concrete when I was sixteen. I opened J&amp;M
              in 1978 because I wanted to run a shop that treated every foundation and every
              driveway like it was going in at my own house.
            </p>
            <p>
              We don't cut corners on the base. We don't rush the pour. We show up when we
              said we would, and we leave the site cleaner than we found it. My son Matt
              learned the trade on my crew before opening his own concrete company — the
              standards here haven't changed since day one.
            </p>
          </div>
          <div className="mt-10 flex items-center gap-4">
            <div className="h-px w-16 bg-[color:var(--brass)]" />
            <div>
              <div className="font-[family-name:var(--font-display)] text-lg">Howard Curran</div>
              <div className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Owner · Concrete & Excavation</div>
            </div>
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

function Gallery() {
  return (
    <section id="work" className="bg-[color:var(--cream-deep)] py-24 md:py-32">
      <div className="container-prose">
        <div className="mb-14 flex items-end justify-between">
          <div>
            <span className="eyebrow rule-brass">Recent work</span>
            <h2 className="mt-4 text-4xl md:text-5xl">A portfolio measured in decades.</h2>
          </div>
        </div>
        <div className="grid gap-6 md:grid-cols-6">
          <figure className="md:col-span-4 md:row-span-2">
            <img src={foundationImg} alt="Poured concrete foundation walls" width={1200} height={1500} loading="lazy" className="h-full w-full object-cover" />
          </figure>
          <figure className="md:col-span-2">
            <img src={drivewayImg} alt="Finished concrete driveway" width={1200} height={1500} loading="lazy" className="h-full w-full object-cover" />
          </figure>
          <figure className="md:col-span-2">
            <img src={excavationImg} alt="Excavator digging a foundation" width={1200} height={1500} loading="lazy" className="h-full w-full object-cover" />
          </figure>
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  const quotes = [
    {
      q: "Howard's crew dug and poured our foundation in a week and it came out perfectly square. Neighbors have been asking who did it ever since.",
      n: "R. Donnelly",
      p: "Concord, MA",
    },
    {
      q: "Fair price, showed up on the day he said, left the site cleaner than he found it. The new driveway hasn't cracked in eight winters.",
      n: "S. Whitcomb",
      p: "Lexington, MA",
    },
  ];
  return (
    <section className="py-24 md:py-32">
      <div className="container-prose">
        <div className="mx-auto max-w-2xl text-center">
          <span className="eyebrow">From our neighbors</span>
          <h2 className="mt-4 text-4xl md:text-5xl">What people say after the dust settles.</h2>
        </div>
        <div className="mt-16 grid gap-10 md:grid-cols-2">
          {quotes.map((t) => (
            <blockquote key={t.n} className="relative border-l-2 border-[color:var(--brass)] bg-[color:var(--cream-deep)]/60 p-8">
              <span aria-hidden className="absolute -top-4 left-6 font-[family-name:var(--font-display)] text-6xl leading-none text-[color:var(--brass)]">
                &ldquo;
              </span>
              <p className="font-[family-name:var(--font-display)] text-xl leading-relaxed text-foreground">
                {t.q}
              </p>
              <footer className="mt-6 text-sm">
                <span className="font-semibold text-foreground">{t.n}</span>
                <span className="text-muted-foreground"> · {t.p}</span>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="bg-[color:var(--brown-deep)] py-24 text-[color:var(--cream)] md:py-32">
      <div className="container-prose grid gap-16 md:grid-cols-2 md:items-start">
        <div>
          <span className="eyebrow rule-brass text-[color:var(--brass)]">Get a free estimate</span>
          <h2 className="mt-5 text-4xl text-[color:var(--cream)] md:text-5xl">
            Tell Howard what you're thinking about pouring.
          </h2>
          <p className="mt-6 max-w-md text-[color:var(--cream)]/75">
            Estimates are free, in person, and unhurried. We serve Middlesex and Worcester
            counties and take on a limited number of projects each season.
          </p>
          <dl className="mt-10 space-y-6 text-[color:var(--cream)]/85">
            <div>
              <dt className="text-xs uppercase tracking-[0.2em] text-[color:var(--brass)]">Phone</dt>
              <dd className="mt-1 font-[family-name:var(--font-display)] text-2xl">(519) 215‑0359</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-[0.2em] text-[color:var(--brass)]">Email</dt>
              <dd className="mt-1 text-lg">howard.curran@sympaticoo.ca</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-[0.2em] text-[color:var(--brass)]">Hours</dt>
              <dd className="mt-1 text-lg">Mon – Sun · 7:00 AM – 9:00 PM</dd>
            </div>
          </dl>
        </div>
        <form
          className="space-y-5 border border-[color:var(--brass)]/30 bg-[color:var(--brown)]/40 p-8 backdrop-blur"
          onSubmit={(e) => e.preventDefault()}
        >
          {[
            ["Name", "text", "Your name"],
            ["Phone", "tel", "(555) 555-5555"],
            ["Email", "email", "you@example.com"],
          ].map(([label, type, ph]) => (
            <label key={label} className="block">
              <span className="text-xs uppercase tracking-[0.2em] text-[color:var(--brass)]">{label}</span>
              <input
                type={type}
                placeholder={ph}
                className="mt-2 w-full border-0 border-b border-[color:var(--cream)]/25 bg-transparent px-0 py-2 text-[color:var(--cream)] placeholder:text-[color:var(--cream)]/40 focus:border-[color:var(--brass)] focus:outline-none"
              />
            </label>
          ))}
          <label className="block">
            <span className="text-xs uppercase tracking-[0.2em] text-[color:var(--brass)]">Project</span>
            <textarea
              rows={4}
              placeholder="A little about what you'd like built or repaired…"
              className="mt-2 w-full border-0 border-b border-[color:var(--cream)]/25 bg-transparent px-0 py-2 text-[color:var(--cream)] placeholder:text-[color:var(--cream)]/40 focus:border-[color:var(--brass)] focus:outline-none"
            />
          </label>
          <button
            type="submit"
            className="mt-4 w-full rounded-sm bg-[color:var(--brass)] px-6 py-3 text-sm font-semibold tracking-wide text-[color:var(--ink)] transition-colors hover:bg-[color:var(--brass-deep)]"
          >
            Send to Howard
          </button>
        </form>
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
        <div className="text-xs uppercase tracking-[0.2em]">© {new Date().getFullYear()} · Licensed &amp; Insured in MA</div>
      </div>
    </footer>
  );
}
