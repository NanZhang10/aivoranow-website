import { motion } from "motion/react";
import { Lightbulb, PencilRuler, Code2, FlaskConical, ShieldCheck, Sparkles } from "lucide-react";

const FEATURES = [
  {
    icon: Lightbulb,
    title: "1. A kid makes a wish",
    body: "It starts at the dinner table or in the bath: “Can Santa call me?” “What would Newton say about my slime?” We write every idea down — even the silly ones.",
  },
  {
    icon: PencilRuler,
    title: "2. We sketch it together",
    body: "Crayon drawings become screens. The kids pick the characters, colors and the fun parts; we turn them into real product designs.",
  },
  {
    icon: Code2,
    title: "3. We build it",
    body: "Real apps, built with modern AI and good engineering — voice, conversation, and experiences that feel a little like magic.",
  },
  {
    icon: FlaskConical,
    title: "4. The kids test it",
    body: "Our toughest reviewers press every button. If it's boring, confusing or too slow, they say so — and it goes back to the workbench.",
  },
  {
    icon: ShieldCheck,
    title: "Parents stay in charge",
    body: "Grown-ups set things up and stay close. AI characters say they're AI, and we keep as little data about kids as possible.",
  },
  {
    icon: Sparkles,
    title: "Fun first, learning sneaks in",
    body: "We aim for the giggle and the “whoa!” first. Curiosity, confidence and a little science tend to follow on their own.",
  },
] as const;

export function Features() {
  return (
    <section id="how" className="relative bg-background py-14 sm:py-[72px]">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl"
        >
          <p className="text-[13px] font-medium text-apple-blue">How we build</p>
          <h2 className="mt-3 text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tighter-2 leading-[1.05]">
            From wish <span className="text-aurora">to app.</span>
          </h2>
          <p className="mt-5 text-lg text-muted-foreground max-w-xl">
            How a kid's idea becomes something you can download.
          </p>
        </motion.div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature, i) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: i * 0.06 }}
                whileHover={{ y: -3 }}
                className="rounded-3xl border border-border bg-card p-7 shadow-card transition-shadow duration-300 hover:shadow-card-hover"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-secondary">
                  <Icon className="h-5 w-5 text-apple-blue" />
                </div>
                <h3 className="mt-5 text-[17px] font-semibold tracking-tight">
                  {feature.title}
                </h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">
                  {feature.body}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
