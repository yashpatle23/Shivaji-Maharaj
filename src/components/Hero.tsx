import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Sparkles,
  Code2,
  TrendingUp,
  BrainCircuit,
  Play,
  Pause,
} from "lucide-react";
import marketingVideo from "@/assets/hero-marketing.mp4.asset.json";
import aiVideo from "@/assets/hero-home.mp4.asset.json";
import { HeroBg } from "@/components/HeroBg";
import heroImg from "@/assets/hero-image.png";
type Category = {
  id: "web" | "marketing" | "ai";
  label: string;
  icon: React.ElementType;
  videoUrl: string;
  badge: string;
  heading: React.ReactNode;
  subheading: string;
  cta: { label: string; href: string };
  altCta: { label: string; href: string };
  gradientClass: string;
  accent: string; // tailwind color name for chips
};

const categories: Category[] = [
  {
    id: "web",
    label: "Web Development",
    icon: Code2,
    // Uploaded user video (placed in public/videos)
    videoUrl: "/videos/hero-webdev.mp4",
    badge: "Web Development",
    heading: (
      <>
        <span className="text-foreground">Build Modern &</span>
        <br />
        <span className="text-gradient-aurora">Scalable Websites</span>
      </>
    ),
    subheading:
      "Custom web development services and hands-on training using the latest technologies — React, Next.js, Node, and modern cloud stacks.",
    cta: { label: "Explore Services", href: "/services/web-development" },
    altCta: { label: "Start Learning", href: "/training" },
    gradientClass: "from-[oklch(0.40_0.18_260)]/80 via-[oklch(0.30_0.20_280)]/60 to-[oklch(0.20_0.10_260)]/90",
    accent: "primary",
  },
  {
    id: "marketing",
    label: "Digital Marketing",
    icon: TrendingUp,
    videoUrl: marketingVideo.url,
    badge: "Digital Marketing",
    heading: (
      <>
        <span className="text-foreground">Grow Your</span>
        <br />
        <span className="text-gradient-aurora">Business Digitally</span>
      </>
    ),
    subheading:
      "From SEO to social media, paid ads to email — we help you reach the right audience and scale your brand with measurable ROAS.",
    cta: { label: "View Marketing Services", href: "/services/digital-marketing" },
    altCta: { label: "Get a Quote", href: "/enquiry" },
    gradientClass: "from-[oklch(0.45_0.20_30)]/80 via-[oklch(0.40_0.22_350)]/60 to-[oklch(0.20_0.10_330)]/90",
    accent: "orange",
  },
  {
    id: "ai",
    label: "AI Services & Training",
    icon: BrainCircuit,
    videoUrl: aiVideo.url,
    badge: "AI Solutions",
    heading: (
      <>
        <span className="text-foreground">Transform with</span>
        <br />
        <span className="text-gradient-aurora">AI Solutions</span>
      </>
    ),
    subheading:
      "AI-powered solutions and practical training on LLMs, automation and ML — built for teams ready to ship the future today.",
    cta: { label: "Explore AI Solutions", href: "/services" },
    altCta: { label: "Join AI Training", href: "/training" },
    gradientClass: "from-[oklch(0.30_0.18_280)]/80 via-[oklch(0.25_0.20_220)]/60 to-[oklch(0.15_0.10_260)]/95",
    accent: "violet",
  },
];

const ROTATE_MS = 6000;

export function Hero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const active = categories[activeIndex];

  useEffect(() => {
    if (paused) return;
    timerRef.current = setTimeout(() => {
      setActiveIndex((i) => (i + 1) % categories.length);
    }, ROTATE_MS);
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [activeIndex, paused]);

  return (
    <section className="relative min-h-screen flex items-center pt-40 pb-12 overflow-hidden bg-white">
         {/* ✅ BACKGROUND IMAGE (ADDED ONLY THIS) */}
   <div
  className="absolute inset-0 bg-cover bg-center scale-105 opacity-40 pointer-events-none z-0"
  style={{ backgroundImage: `url(${heroImg})` }}
/>

      {/* Shared blueprint/aurora background — content-friendly */}
      {/* <HeroBg /> */}

      {/* Per-category subtle tint */}
      <div className={`absolute inset-0 bg-gradient-to-br ${active.gradientClass} opacity-[0.06] transition-all duration-1000 pointer-events-none`} />

      {/* Bottom fade into next section */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent pointer-events-none z-[1]" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 w-full">
        {/* Category tabs */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="flex flex-wrap items-center justify-center gap-2 mb-10"
        >
          <div className="inline-flex items-center gap-1 p-1.5 rounded-full bg-white/70 backdrop-blur-xl border border-primary/15 shadow-card">
            {categories.map((cat, i) => {
              const Icon = cat.icon;
              const isActive = i === activeIndex;
              return (
                <button
                  key={cat.id}
                  onClick={() => {
                    setActiveIndex(i);
                  }}
                  className={`relative px-4 md:px-5 py-2.5 rounded-full text-xs md:text-sm font-semibold inline-flex items-center gap-2 transition-smooth ${
                    isActive ? "text-white" : "text-foreground/70 hover:text-foreground"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="active-pill"
                      className="absolute inset-0 rounded-full bg-gradient-aurora shadow-glow"
                      transition={{ type: "spring", damping: 20, stiffness: 200 }}
                    />
                  )}
                  <Icon className="relative z-10 w-4 h-4" />
                  <span className="relative z-10 whitespace-nowrap">{cat.label}</span>
                </button>
              );
            })}
          </div>

          {/* <button
            onClick={() => setPaused((p) => !p)}
            className="ml-1 w-10 h-10 rounded-full bg-white/70 backdrop-blur-xl border border-primary/15 text-foreground/70 hover:text-foreground hover:bg-white transition-smooth inline-flex items-center justify-center"
            aria-label={paused ? "Play auto-rotation" : "Pause auto-rotation"}
          >
            {paused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
          </button> */}
        </motion.div>

        {/* Fixed brand headline (always visible, exact copy) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-center max-w-4xl mx-auto mb-10"
        >
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.05] tracking-tight">
            <span className="text-foreground">Training & Services That </span>
            <span className="text-gradient-aurora">Build Your Future</span>
          </h1>
          <p className="mt-4 text-base md:text-lg text-muted-foreground">
            Web Development • Digital Marketing • AI Solutions
          </p>
          <div className="mt-7 flex justify-center">
            <Link
              to="/enquiry"
              className="group relative px-8 py-4 rounded-full bg-gradient-aurora text-white font-semibold shadow-glow hover:shadow-elevated transition-smooth hover:scale-105 active:scale-95 inline-flex items-center gap-2 overflow-hidden"
            >
              <span className="relative z-10">Start Your Journey Today</span>
              <ArrowRight className="relative z-10 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </motion.div>

        {/* Rotating content per category */}
        <div className="grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-6 text-center lg:text-left">
            <AnimatePresence mode="wait">
              <motion.div
                key={`badge-${active.id}`}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.4 }}
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 backdrop-blur-md border border-primary/20 text-[11px] font-semibold uppercase tracking-[0.18em] text-primary"
              >
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-primary-glow" />
                <Sparkles className="w-3.5 h-3.5" />
                {active.badge}
              </motion.div>
            </AnimatePresence>

            <AnimatePresence mode="wait">
              <motion.h2
                key={`title-${active.id}`}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.55, ease: "easeOut" }}
                className="text-2xl sm:text-3xl lg:text-4xl font-bold leading-tight tracking-tight"
              >
                {active.heading}
              </motion.h2>
            </AnimatePresence>

            <AnimatePresence mode="wait">
              <motion.p
                key={`sub-${active.id}`}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.5, delay: 0.05 }}
                className="text-sm md:text-base text-muted-foreground max-w-2xl leading-relaxed mx-auto lg:mx-0"
              >
                {active.subheading}
              </motion.p>
            </AnimatePresence>

            <AnimatePresence mode="wait">
              <motion.div
                key={`cta-${active.id}`}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="flex flex-wrap gap-3 justify-center lg:justify-start"
              >
                <Link
                  to={active.cta.href}
                  className="px-6 py-3 rounded-full bg-gradient-aurora text-white font-semibold shadow-glow hover:shadow-elevated transition-smooth hover:scale-105 active:scale-95 inline-flex items-center gap-2"
                >
                  <span>{active.cta.label}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to={active.altCta.href}
                  className="px-6 py-3 rounded-full bg-white/70 backdrop-blur-xl border border-primary/20 text-foreground font-semibold hover:bg-white hover:border-primary/40 transition-smooth hover:scale-105"
                >
                  {active.altCta.label}
                </Link>
              </motion.div>
            </AnimatePresence>

            {/* Trust strip */}
            <div className="flex flex-wrap items-center gap-6 pt-4 text-sm text-muted-foreground justify-center lg:justify-start">
              <div><span className="text-2xl font-bold text-foreground">5K+</span> learners</div>
              <div className="w-px h-8 bg-border" />
              <div><span className="text-2xl font-bold text-foreground">200+</span> projects</div>
              <div className="w-px h-8 bg-border" />
              <div><span className="text-2xl font-bold text-foreground">95%</span> placements</div>
            </div>
          </div>


          {/* Right side: rotation indicator + floating preview cards */}
          <div className="lg:col-span-4 hidden lg:flex flex-col gap-3">
            {categories.map((cat, i) => {
              const isActive = i === activeIndex;
              const Icon = cat.icon;
              return (
                <motion.div
                  key={cat.id}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + i * 0.1 }}
                  className={`relative rounded-2xl backdrop-blur-xl border transition-smooth overflow-hidden group ${
                    isActive
                      ? "bg-white shadow-glow border-primary/30"
                      : "bg-white/70 border-primary/10 hover:bg-white hover:border-primary/20"
                  }`}
                >
                  <button
                    onClick={() => setActiveIndex(i)}
                    aria-label={`Preview ${cat.label}`}
                    className="w-full p-4 text-left"
                  >
                    <div className="flex items-center gap-3 relative z-10">
                      <div className={`w-11 h-11 rounded-xl flex items-center justify-center text-white shrink-0 ${
                        isActive ? "bg-gradient-aurora shadow-glow-sm" : "bg-primary/15 text-primary"
                      }`}>
                        <Icon className="w-5 h-5" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="font-semibold text-foreground text-sm truncate">{cat.label}</div>
                        <div className="text-[11px] text-muted-foreground truncate">{cat.badge}</div>
                      </div>
                    </div>
                  </button>
                  {cat.id !== "ai" && (
                    <Link
                      to={cat.cta.href}
                      className="relative z-10 mx-4 mb-3 inline-flex items-center gap-1 text-xs font-semibold text-primary hover:text-primary/80 transition-smooth"
                    >
                      Open page <ArrowRight className="w-3 h-3" />
                    </Link>
                  )}
                  {isActive && !paused && (
                    <motion.div
                      key={`progress-${activeIndex}`}
                      initial={{ width: "0%" }}
                      animate={{ width: "100%" }}
                      transition={{ duration: ROTATE_MS / 1000, ease: "linear" }}
                      className="absolute bottom-0 left-0 h-0.5 bg-gradient-aurora"
                    />
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Bottom fade into next section */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent pointer-events-none" />
    </section>
  );
}
