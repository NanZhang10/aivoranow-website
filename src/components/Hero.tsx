import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AnimatedText } from "@/components/fx/AnimatedText";
import { AnimatedGradientText } from "@/components/fx/AnimatedGradientText";
import { Magnetic } from "@/components/fx/Magnetic";

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const orbY = useTransform(scrollYProgress, [0, 1], [0, 160]);
  const orbOpacity = useTransform(scrollYProgress, [0, 1], [1, 0.2]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 60]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section
      ref={ref}
      id="top"
      className="relative min-h-screen flex items-center overflow-hidden pt-24"
    >
      {/* Soft Apple-style ambient glow */}
      <motion.div
        aria-hidden="true"
        style={{ y: orbY, opacity: orbOpacity }}
        className="pointer-events-none absolute -top-48 left-1/2 -translate-x-1/2 h-[820px] w-[820px]"
      >
        <div
          className="h-full w-full rounded-full blur-3xl opacity-50"
          style={{
            background:
              "radial-gradient(closest-side, rgba(20,184,166,0.16), rgba(37,99,235,0.10) 45%, transparent 70%)",
          }}
        />
      </motion.div>

      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="container relative z-10"
      >
        <div className="mx-auto max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05, duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full bg-secondary px-3.5 py-1 text-[12px] text-muted-foreground"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-apple-blue" />
            <span>Founded 2026 · Independent app studio</span>
          </motion.div>

          <h1 className="mt-7 text-[44px] sm:text-6xl md:text-[80px] font-semibold tracking-tighter-2 leading-[1.05] text-foreground">
            <AnimatedText
              as="div"
              text="Kids dream it."
              delay={0.15}
            />
            <div className="mt-1">
              <AnimatedGradientText text="We build it." delay={0.85} />
            </div>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1, duration: 0.6 }}
            className="mx-auto mt-6 max-w-2xl text-lg sm:text-xl leading-snug text-muted-foreground"
          >
            An independent studio building safe, playful AI apps for kids and families — with parents in control and real kids testing every build.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.25, duration: 0.5 }}
            className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-3"
          >
            <Magnetic strength={0.25}>
              <Button variant="aurora" size="lg" asChild>
                <a href="#products">
                  Explore products
                  <ArrowRight className="h-4 w-4" />
                </a>
              </Button>
            </Magnetic>
            <Button variant="link" size="lg" asChild className="text-apple-blue">
              <a href="#contact">
                Share an idea
                <ArrowRight className="h-4 w-4" />
              </a>
            </Button>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
