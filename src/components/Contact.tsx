import { motion } from "motion/react";
import { Mail } from "lucide-react";

const EMAIL = "dev@aivoranow.com";

export function Contact() {
  return (
    <section id="contact" className="relative bg-background py-14 sm:py-[72px]">
      <div className="container grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:gap-20 items-start">
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
        >
          <p className="text-[13px] font-medium text-apple-blue">Contact</p>
          <h2 className="mt-3 text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tighter-2 leading-[1.05]">
            Let's build
            <br />
            <span className="text-aurora">something fun.</span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="lg:pt-8"
        >
          <p className="text-[17px] leading-relaxed text-muted-foreground">
            Feedback on our apps, a launch heads-up, or a wild idea your kid
            can't stop talking about — we read every note (and the kids read
            some too).
          </p>

          <a
            href={`mailto:${EMAIL}`}
            className="mt-6 inline-flex items-center gap-3 rounded-2xl border border-border bg-card px-4 py-3 text-sm shadow-card transition-shadow hover:shadow-card-hover"
          >
            <Mail className="h-4 w-4 text-apple-blue" />
            <span className="font-medium">{EMAIL}</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
