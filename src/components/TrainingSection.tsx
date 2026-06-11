import { motion, AnimatePresence } from "framer-motion";
import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Code2, Megaphone, BrainCircuit, FileCode2, CheckCircle2, Sparkles } from "lucide-react";
import wd1 from "@/assets/wd1.png";
import wd2 from "@/assets/wd2.png";
import wd3 from "@/assets/wd3.png";
import wd4 from "@/assets/wd4.png";

// const slideImages = [
//   "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80",
//   "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80",
//   "https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=1200&q=80",
//   "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1200&q=80",
// ];

const slideImages = [
  wd1,
  wd2,
  wd3,
  wd4,
];

const courses = [
  { icon: Code2, name: "Web Development", duration: "12 weeks", level: "Beginner → Pro", aiTag: true },
  { icon: Megaphone, name: "Digital Marketing", duration: "10 weeks", level: "All Levels", aiTag: true },
  { icon: BrainCircuit, name: "AI & ML Basics", duration: "8 weeks", level: "Intermediate", aiTag: true },
  { icon: FileCode2, name: "Python Programming", duration: "10 weeks", level: "Beginner", aiTag: false },
];

const outcomes = [
  "Job-ready industry skills",
  "Live project portfolio",
  "Real internship experience",
  "Certification + placement support",
];

export function TrainingSection() {
  const [slide, setSlide] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setSlide((s) => (s + 1) % slideImages.length), 3500);
    return () => clearInterval(t);
  }, []);
  return (
    <section className="relative pt-8 pb-24 lg:pt-10 lg:pb-32 overflow-hidden">
      {/* Decorative */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-accent/15 rounded-full blur-[120px]" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
        {/* LEFT */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <span className="inline-block px-4 py-1.5 rounded-full glass border border-primary/30 text-sm font-semibold tracking-widest uppercase text-primary-glow mb-4">
            Training & Internships
          </span>
          <h2 className="text-4xl md:text-5xl font-bold leading-tight mb-6">
            Learn from <span className="text-gradient-primary">industry experts</span>, build with real projects.
          </h2>
          <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
            Live mentorship, AI-curated learning paths, real internship placements, and certifications
            that hiring teams actually recognise.
          </p>

          <ul className="space-y-3 mb-8">
            {outcomes.map((o, i) => (
              <motion.li
                key={o}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex items-center gap-3 text-foreground/90"
              >
                <CheckCircle2 className="w-5 h-5 text-primary-glow shrink-0" />
                {o}
              </motion.li>
            ))}
          </ul>

          <Link
            to="/training"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-gradient-primary text-primary-foreground font-semibold shadow-glow-sm hover:shadow-glow transition-smooth hover:scale-105 active:scale-95"
          >
            Browse all courses →
          </Link>
        </motion.div>

        {/* RIGHT: auto-sliding visuals */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative group"
        >
          <div className="relative aspect-[4/3] rounded-3xl overflow-hidden border border-primary/20 shadow-elevated">
            <AnimatePresence mode="sync">
              <motion.img
                key={slide}
                src={slideImages[slide]}
                alt="Training in action"
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.9, ease: "easeInOut" }}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
            </AnimatePresence>
            <div className="absolute inset-0 bg-gradient-to-tr from-background/60 via-transparent to-primary/10 pointer-events-none" />

            <div className="absolute bottom-4 left-4 right-4 flex flex-wrap gap-2">
              {courses.map((c) => (
                <span
                  key={c.name}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-background/80 backdrop-blur-md border border-primary/30 text-sm font-semibold text-foreground"
                >
                  <c.icon className="w-3.5 h-3.5 text-primary-glow" />
                  {c.name}
                  {c.aiTag && <Sparkles className="w-3 h-3 text-primary-glow" />}
                </span>
              ))}
            </div>

            <div className="absolute top-4 right-4 flex gap-1.5">
              {slideImages.map((_, i) => (
                <span
                  key={i}
                  className={`h-1.5 rounded-full transition-all ${i === slide ? "w-6 bg-primary-glow" : "w-1.5 bg-white/40"}`}
                />
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
