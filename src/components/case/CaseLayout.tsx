import Image from "next/image";
import Link from "next/link";
import type { CaseImage, CaseStudy } from "@/lib/cases";

function Fig({ i, sizes }: { i: CaseImage; sizes: string }) {
  return (
    <Image
      src={i.src}
      width={i.w}
      height={i.h}
      alt={i.alt}
      sizes={sizes}
      className="h-auto w-full bg-white/[0.03]"
    />
  );
}

function Section({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <section className="grid gap-6 border-t border-white/10 py-16 md:grid-cols-[200px_1fr] md:gap-16 md:py-24">
      <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#888780]">{label}</p>
      <div className="max-w-2xl text-lg leading-relaxed text-[#F5F4F0]/80">{children}</div>
    </section>
  );
}

export default function CaseLayout({ c }: { c: CaseStudy }) {
  return (
    <main className="bg-[#0A0A0A] text-[#F5F4F0]">
      <nav className="flex items-center justify-between px-6 py-6 font-mono text-[11px] uppercase tracking-[0.2em] md:px-12">
        <Link href="/" className="hover:text-white">Carlos Lara</Link>
        <span className="text-[#888780]">Work / {c.title}</span>
      </nav>

      <header className="flex min-h-[80vh] flex-col justify-end px-6 pb-20 md:px-12">
        <p className="mb-8 font-mono text-[11px] uppercase tracking-[0.2em] text-[#888780]">{c.title}</p>
        <h1 className="max-w-5xl text-[clamp(32px,6vw,88px)] font-normal leading-[1.05] tracking-tight">
          {c.anchor}
        </h1>
        <p className="mt-10 max-w-2xl text-lg leading-relaxed text-[#F5F4F0]/70">{c.intro}</p>
        <dl className="mt-16 grid gap-8 border-t border-white/10 pt-8 sm:grid-cols-2 md:grid-cols-4">
          {c.meta.map((m) => (
            <div key={m.label}>
              <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#888780]">{m.label}</dt>
              <dd className="mt-2 text-sm">{m.value}</dd>
            </div>
          ))}
        </dl>
      </header>

      <div className="px-6 md:px-12">
        <Fig i={c.hero} sizes="100vw" />
        <Section label="The problem"><p>{c.problem}</p></Section>
        <Section label="My role"><p>{c.role}</p></Section>
        {c.stance && <Section label="The stance"><p>{c.stance}</p></Section>}

        <section className="border-t border-white/10 py-16 md:py-24">
          <p className="mb-16 font-mono text-[11px] uppercase tracking-[0.2em] text-[#888780]">Process</p>
          <div className="flex flex-col gap-24 md:gap-32">
            {c.phases.map((p) => (
              <article key={p.title}>
                <div className="grid gap-6 md:grid-cols-[200px_1fr] md:gap-16">
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#888780]">{p.label}</p>
                  <div className="max-w-2xl">
                    <h3 className="text-3xl font-normal">{p.title}</h3>
                    <p className="mt-4 text-lg leading-relaxed text-[#F5F4F0]/70">{p.text}</p>
                  </div>
                </div>
                <div
                  className={
                    p.layout === "phones"
                      ? "mt-12 grid grid-cols-2 gap-4 md:grid-cols-4"
                      : "mt-12 grid gap-4 md:grid-cols-2"
                  }
                >
                  {p.images.map((i) => (
                    <div key={i.src} className={i.wide ? "md:col-span-2" : ""}>
                      <Fig i={i} sizes={p.layout === "phones" ? "(min-width: 768px) 25vw, 50vw" : i.wide ? "100vw" : "(min-width: 768px) 50vw, 100vw"} />
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="border-t border-white/10 py-16 md:py-24">
          <p className="mb-12 font-mono text-[11px] uppercase tracking-[0.2em] text-[#888780]">Results</p>
          <ul className="grid gap-px bg-white/10 md:grid-cols-2">
            {c.results.map((r) => (
              <li key={r} className="bg-[#0A0A0A] p-8 text-xl leading-snug md:p-10">{r}</li>
            ))}
          </ul>
        </section>
      </div>

      <footer className="mt-16 border-t border-white/10 px-6 py-16 md:px-12">
        <Link href={`/work/${c.next.slug}`} className="group block">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#888780]">Next case</p>
          <p className="mt-4 text-[clamp(32px,6vw,88px)] leading-none transition-opacity group-hover:opacity-60">
            {c.next.title} →
          </p>
        </Link>
        <p className="mt-16 font-mono text-[10px] tracking-[0.2em] text-white/30">
          hi@carloslara.site · Malmö, Sweden
        </p>
      </footer>
    </main>
  );
}
