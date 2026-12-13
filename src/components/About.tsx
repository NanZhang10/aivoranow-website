import { motion } from "motion/react";

const STATS = [
  { value: "2026", label: "Founded" },
  { value: "0", label: "Recordings saved" },
  { value: "50+", label: "Languages" },
  { value: "100%", label: "Honest AI" },
] as const;

const PROMISES = [
  "Collect as little data as possible, and keep parents in control.",
  "Be honest with kids — our AI characters never pretend to be real people.",
  "Be passionate about the craft and the families we build for.",
  "Move fast, but ship the real thing.",
  "Nothing ships until our young test panel says it's actually fun.",
] as const;

export function About() {
  return (
    <section id="about" className="relative bg-section py-14 sm:py-[72px]">
      <div className="container">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-5 items-start">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7 }}
            className="lg:pr-14"
          >
            <p className="text-[13px] font-medium text-apple-blue">About Aivora</p>
            <h2 className="mt-3 text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tighter-2 leading-[1.05]">
              Small studio.
              <br />
              <span className="text-aurora">Serious craft.</span>
            </h2>
            <div className="mt-6 space-y-4 text-[17px] leading-relaxed text-muted-foreground">
              <p>
                Aivora LLC is an independent software studio, founded in 2026,
                building AI-powered apps for kids and families. We design,
                engineer and ship every product ourselves — from the first
                sketch to the App Store.
              </p>
              <p>
                We're small on purpose: fewer handoffs, faster decisions, and
                close attention to the details that matter when your users are
                children — safety, privacy, and a little bit of magic.
              </p>
              <p className="text-foreground">
                Every idea starts with a real question from a real kid. That's
                our unfair advantage.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="rounded-3xl border border-border bg-card p-6 sm:p-8 shadow-card lg:mt-8"
          >
            <div className="grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-4">
              {STATS.map((s) => (
                <div key={s.label}>
                  <div className="inline-block bg-gradient-to-r from-[#2563eb] to-[#0891b2] bg-clip-text text-3xl sm:text-4xl font-semibold tracking-tighter-2 text-transparent">
                    {s.value}
                  </div>
                  <div className="mt-2 text-[11px] leading-snug uppercase tracking-wide text-muted-foreground">
                    {s.label}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 border-t border-border pt-7">
              <p className="text-sm font-semibold tracking-tight">Our promise</p>
              <ul className="mt-4 space-y-3 text-[15px] text-muted-foreground">
                {PROMISES.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-apple-blue" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
