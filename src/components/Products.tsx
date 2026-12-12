import type { ReactNode } from "react";
import { motion } from "motion/react";
import { Apple, ArrowUpRight, Check, Clock, Globe } from "lucide-react";

/**
 * Product list. To launch a product, set `status: "live"` and fill in
 * `link` (App Store URL or website). The button switches automatically.
 */
type Status = "live" | "soon";

type Product = {
  id: string;
  name: string;
  status: Status;
  statusNote: string;
  platform: "ios" | "web";
  link?: string;
  platformNote?: string; // overrides the default platform line under the name
  icon: ReactNode;
  tagline: string;
  description: string;
  highlights: string[];
  ideaBy: string;
  accent: string; // background tint for the screenshot stage
  shots: { src: string; alt: string }[];
  shotKind: "phone" | "browser";
};

const PRODUCTS: Product[] = [
  {
    id: "santa-call",
    name: "Santa Call",
    status: "live",
    statusNote: "Now on the App Store",
    platform: "ios",
    link: "https://apps.apple.com/us/app/santa-call-christmas-magic/id6837429830",
    platformNote: "iPhone app · Free download · US & Canada",
    icon: (
      <img
        src="/products/santa-icon.png"
        alt=""
        className="h-full w-full object-cover"
      />
    ),
    tagline: "A little Christmas magic, one phone call away.",
    description:
      "A parent sets up a live voice call between their child and an AI Santa — personalized with a nickname, an age range, and a few things Santa should know. Your child talks naturally; Santa listens and answers in real time.",
    highlights: [
      "Set up and supervised by a parent, every call",
      "Santa is clearly an AI character — and says so if asked",
      "Speaks 50+ languages — and replies in whichever one your child uses",
      "Free to download; call minutes never expire and carry over to next year",
      "No recordings or transcripts are saved",
    ],
    ideaBy: "Our kids wondered: “What if Santa could actually call us?”",
    accent: "bg-[#f6efe4]",
    shotKind: "phone",
    shots: [
      { src: "/products/santa-signin.jpg", alt: "Parent sign-in screen with guardian consent" },
      { src: "/products/santa-setup.jpg", alt: "Parent setup: child's nickname, age range and conversation guidance" },
      { src: "/products/santa-incoming-call.jpg", alt: "Incoming AI call from Santa Claus" },
    ],
  },
  {
    id: "legends-lab",
    name: "Legends Lab",
    status: "soon",
    statusNote: "In development",
    platform: "web",
    icon: (
      <div className="flex h-full w-full items-center justify-center bg-[#d9683c] text-2xl font-bold text-white">
        L
      </div>
    ),
    tagline: "Chat with great scientists. Then try the experiment.",
    description:
      "Kids ask Galileo, Newton, Faraday, Curie and Archimedes their own questions — then roll up their sleeves for hands-on experiments with everyday stuff. Made for curious K–5 learners, with parents and teachers in charge.",
    highlights: [
      "Five legendary scientists to talk with",
      "Kitchen-table experiment cards, filtered by grade",
      "“Predict first” prompts that build real thinking",
      "A discovery journal that keeps what they learn",
    ],
    ideaBy: "Born from endless “why?” questions and messy kitchen experiments.",
    accent: "bg-[#efe9df]",
    shotKind: "browser",
    shots: [
      { src: "/products/legends-home.jpg", alt: "Legends Lab — choose a scientist" },
      { src: "/products/legends-galileo.jpg", alt: "Galileo's laboratory with experiment cards" },
    ],
  },
];

function StatusBadge({ product }: { product: Product }) {
  const live = product.status === "live";
  return (
    <span
      className={
        "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium " +
        (live
          ? "bg-emerald-50 text-emerald-700"
          : "bg-amber-50 text-amber-700")
      }
    >
      {live ? <Check className="h-3.5 w-3.5" /> : <Clock className="h-3.5 w-3.5" />}
      {product.statusNote}
    </span>
  );
}

function ProductCta({ product }: { product: Product }) {
  const PlatformIcon = product.platform === "ios" ? Apple : Globe;
  const label =
    product.platform === "ios" ? "Download on the App Store" : "Open Legends Lab";

  if (product.status === "live" && product.link) {
    return (
      <a
        href={product.link}
        target="_blank"
        rel="noreferrer"
        className="inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-background transition-opacity hover:opacity-85"
      >
        <PlatformIcon className="h-4 w-4" />
        {label}
        <ArrowUpRight className="h-4 w-4" />
      </a>
    );
  }

  return (
    <div className="flex flex-wrap items-center gap-3">
      <span className="inline-flex cursor-default items-center gap-2 rounded-full border border-border bg-card px-5 py-2.5 text-sm font-medium text-muted-foreground">
        <PlatformIcon className="h-4 w-4" />
        Coming soon
      </span>
      <a
        href="#contact"
        className="text-sm font-medium text-apple-blue hover:underline"
      >
        Tell me when it launches →
      </a>
    </div>
  );
}

function PhoneShots({ shots }: { shots: Product["shots"] }) {
  return (
    <div className="flex items-end justify-center gap-3 sm:gap-5">
      {shots.map((shot, i) => (
        <motion.div
          key={shot.src}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, delay: 0.1 + i * 0.1 }}
          className={
            "overflow-hidden rounded-[22px] sm:rounded-[28px] border-[5px] border-[#1d1d1f] bg-[#1d1d1f] shadow-[0_20px_50px_-15px_rgba(0,0,0,0.35)] " +
            (i === 1 ? "w-[34%] -translate-y-4" : "w-[30%]")
          }
        >
          <img
            src={shot.src}
            alt={shot.alt}
            loading="lazy"
            className="block w-full rounded-[17px] sm:rounded-[23px]"
          />
        </motion.div>
      ))}
    </div>
  );
}

function BrowserShots({ shots }: { shots: Product["shots"] }) {
  return (
    <div className="relative mx-auto w-full max-w-[560px] pb-10">
      {shots.map((shot, i) => (
        <motion.div
          key={shot.src}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, delay: 0.1 + i * 0.15 }}
          className={
            "overflow-hidden rounded-xl border border-black/10 bg-white shadow-[0_20px_50px_-15px_rgba(0,0,0,0.3)] " +
            (i === 0 ? "relative w-[88%]" : "absolute right-0 top-[38%] w-[70%]")
          }
        >
          <div className="flex items-center gap-1.5 border-b border-black/5 bg-[#f5f3ef] px-3 py-2">
            <span className="h-2 w-2 rounded-full bg-[#ff5f57]" />
            <span className="h-2 w-2 rounded-full bg-[#febc2e]" />
            <span className="h-2 w-2 rounded-full bg-[#28c840]" />
          </div>
          <img src={shot.src} alt={shot.alt} loading="lazy" className="block w-full" />
        </motion.div>
      ))}
    </div>
  );
}

export function Products() {
  return (
    <section id="products" className="relative bg-section py-14 sm:py-[72px]">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl"
        >
          <p className="text-[13px] font-medium text-apple-blue">Products</p>
          <h2 className="mt-3 text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tighter-2 leading-[1.05]">
            What's on <span className="text-aurora">the workbench.</span>
          </h2>
          <p className="mt-5 text-lg text-muted-foreground max-w-xl">
            Every Aivora app starts as a real kid's wish, question, or “what if?” — then gets the full product treatment. Here's what's out now, and what's next.
          </p>
        </motion.div>

        <div className="mt-16 space-y-10">
          {PRODUCTS.map((product, idx) => (
            <motion.article
              key={product.id}
              id={product.id}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6 }}
              className="overflow-hidden rounded-[32px] border border-border bg-card shadow-card"
            >
              <div
                className={
                  "grid items-center gap-0 lg:grid-cols-2 " +
                  (idx % 2 === 1 ? "lg:[&>*:first-child]:order-2" : "")
                }
              >
                <div className="p-8 sm:p-12">
                  <div className="flex items-center gap-4">
                    <div className="h-14 w-14 shrink-0 overflow-hidden rounded-[16px] shadow-[0_4px_14px_rgba(0,0,0,0.12)]">
                      {product.icon}
                    </div>
                    <div>
                      <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight">
                        {product.name}
                      </h3>
                      <p className="mt-0.5 text-sm text-muted-foreground">
                        {product.platformNote ??
                          (product.platform === "ios" ? "iPhone app" : "Web app · iPad & iPhone later")}
                      </p>
                    </div>
                  </div>

                  <div className="mt-5">
                    <StatusBadge product={product} />
                  </div>

                  <p className="mt-6 text-xl font-medium tracking-tight text-foreground">
                    {product.tagline}
                  </p>
                  <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">
                    {product.description}
                  </p>

                  <ul className="mt-6 space-y-2.5">
                    {product.highlights.map((h) => (
                      <li key={h} className="flex gap-3 text-[15px] text-foreground/80">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-apple-blue" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>

                  <p className="mt-6 rounded-2xl bg-secondary px-4 py-3 text-sm text-muted-foreground">
                    <span className="mr-1.5">💡</span>
                    {product.ideaBy}
                  </p>

                  <div className="mt-8">
                    <ProductCta product={product} />
                  </div>
                </div>

                <div className={`${product.accent} h-full px-6 py-12 sm:px-10 sm:py-16 flex items-center`}>
                  <div className="w-full">
                    {product.shotKind === "phone" ? (
                      <PhoneShots shots={product.shots} />
                    ) : (
                      <BrowserShots shots={product.shots} />
                    )}
                  </div>
                </div>
              </div>
            </motion.article>
          ))}

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6 }}
            className="rounded-[32px] border border-dashed border-foreground/15 px-8 py-10 text-center"
          >
            <p className="text-2xl">🧪 🚀 🦄</p>
            <p className="mt-3 text-lg font-semibold tracking-tight">
              More ideas are bubbling.
            </p>
            <p className="mx-auto mt-2 max-w-md text-[15px] text-muted-foreground">
              Some of them sound a little silly. Those are usually the best
              ones. New apps and websites will show up here as they grow up.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
