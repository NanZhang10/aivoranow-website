import { useState } from "react";
import { motion } from "motion/react";
import { KidAvatar } from "@/components/KidAvatar";

/** Put a square photo at public/team/nancy.jpg — it shows up automatically. */
const DEVELOPER_PHOTO = "/team/nancy.jpg";

function DeveloperPhoto() {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return (
      <div className="flex h-full w-full items-center justify-center bg-[linear-gradient(135deg,#0071e3,#af52de)] text-2xl font-semibold text-white">
        N
      </div>
    );
  }
  return (
    <img
      src={DEVELOPER_PHOTO}
      alt="Nancy, founder of Aivora"
      onError={() => setFailed(true)}
      className="h-full w-full object-cover"
    />
  );
}

const STATS = [
  { value: "2026", label: "Founded" },
  { value: "100%", label: "Parent-managed" },
  { value: "2", label: "Apps in progress" },
  { value: "∞", label: "Curiosity" },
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
                  <div className="text-3xl sm:text-4xl font-semibold tracking-tighter-2 text-aurora">
                    {s.value}
                  </div>
                  <div className="mt-2 whitespace-nowrap text-[11px] uppercase tracking-wide text-muted-foreground">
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

        {/* Team */}
        <div className="mt-14 grid gap-5 md:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.55 }}
            className="flex gap-5 rounded-2xl border border-border bg-card p-6 shadow-card"
          >
            <div className="h-16 w-16 shrink-0 overflow-hidden rounded-full ring-4 ring-secondary">
              <DeveloperPhoto />
            </div>
            <div className="flex flex-1 flex-col">
              <h3 className="text-base font-semibold tracking-tight">Nancy</h3>
              <p className="mt-0.5 text-xs font-medium text-apple-blue">
                Founder &amp; Lead Engineer
              </p>
              <p className="mt-3 text-[13px] leading-relaxed text-muted-foreground">
                A software engineer who owns every Aivora product end to end —
                product design, front-end, AI voice and conversation, backend,
                and App Store release.
              </p>
              <div className="mt-auto flex flex-wrap gap-1.5 pt-3">
                {["Product", "Engineering", "AI"].map((t) => (
                  <span
                    key={t}
                    className="rounded-full bg-secondary px-2 py-0.5 text-[11px] text-muted-foreground"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="flex gap-5 rounded-2xl border border-border bg-card p-6 shadow-card"
          >
            <div className="flex shrink-0 -space-x-4">
              <div className="h-16 w-16 overflow-hidden rounded-full ring-4 ring-card">
                <KidAvatar bg="#ffe3b3" skin="#f3c9a4" hair="#3b2a20" hairStyle="spiky" accessory="star" className="h-full w-full" />
              </div>
              <div className="h-16 w-16 overflow-hidden rounded-full ring-4 ring-card">
                <KidAvatar bg="#cfe8ff" skin="#f3c9a4" hair="#2a1d17" hairStyle="short" accessory="goggles" className="h-full w-full" />
              </div>
            </div>
            <div className="flex flex-1 flex-col">
              <h3 className="text-base font-semibold tracking-tight">Family Test Panel</h3>
              <p className="mt-0.5 text-xs font-medium text-apple-blue">
                Ages 6 &amp; 8 · Ideas &amp; user testing
              </p>
              <p className="mt-3 text-[13px] leading-relaxed text-muted-foreground">
                Our youngest collaborators suggest the ideas, try every early
                build, and give brutally honest feedback on what's fun, what's
                confusing, and what's boring.
              </p>
              <div className="mt-auto flex flex-wrap gap-1.5 pt-3">
                {["Ideas", "User testing", "Curiosity"].map((t) => (
                  <span
                    key={t}
                    className="rounded-full bg-secondary px-2 py-0.5 text-[11px] text-muted-foreground"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
