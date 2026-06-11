import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Users, Code2, Briefcase, Award } from "lucide-react";

const stats = [
  { icon: Users, value: 5200, suffix: "+", label: "Students Trained" },
  { icon: Code2, value: 240, suffix: "+", label: "Projects Completed" },
  { icon: Briefcase, value: 850, suffix: "+", label: "Placements Achieved" },
  { icon: Award, value: 98, suffix: "%", label: "Satisfaction Rate" },
];

const stories = [
  {
    name: "Aanya Sharma",
    role: "Frontend Developer @ Razorpay",
    quote: "Skylant's project-first approach made me job-ready in 3 months. The AI mentorship was a game changer.",
  },
  {
    name: "Rohan Mehta",
    role: "Digital Marketing Lead @ Swiggy",
    quote: "The campaigns I built during training are now in my portfolio. Got hired before the course ended.",
  },
  {
    name: "Priya Patel",
    role: "ML Engineer @ Fractal",
    quote: "From zero Python knowledge to building real ML models — Skylant pushed me further than I imagined.",
  },
];

function Counter({ end, suffix }: { end: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 1800;
    const step = (timestamp: number, startTime: number) => {
      const progress = Math.min((timestamp - startTime) / duration, 1);
      setCount(Math.floor(start + (end - start) * easeOut(progress)));
      if (progress < 1) requestAnimationFrame((t) => step(t, startTime));
    };
    requestAnimationFrame((t) => step(t, t));
  }, [inView, end]);

  return (
    <span ref={ref}>
      {count.toLocaleString()}
      {suffix}
    </span>
  );
}

const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);

export function Achievements() {
  return (
    <section className="relative pt-8 pb-24 lg:pt-10 lg:pb-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full glass border border-primary/30 text-sm font-semibold tracking-widest uppercase text-primary-glow mb-4">
            Achievements
          </span>
          <h2 className="text-4xl md:text-5xl font-bold leading-tight mb-4">
            Numbers that build <span className="text-gradient-primary">trust</span>
          </h2>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-20">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="group relative p-7 lg:p-8 rounded-3xl bg-white border border-primary/15 shadow-card hover:shadow-elevated hover:border-primary/40 text-center transition-all duration-300 overflow-hidden"
            >
              <span className="pointer-events-none absolute -inset-px opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-[conic-gradient(from_0deg_at_50%_50%,oklch(0.68_0.20_255/0.10),oklch(0.92_0.08_165/0.10),oklch(0.46_0.25_264/0.10),oklch(0.68_0.20_255/0.10))] animate-spin-slow" />
              <span className="pointer-events-none absolute top-0 left-6 right-6 h-0.5 rounded-b-full bg-gradient-aurora opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="relative w-14 h-14 mx-auto rounded-2xl bg-gradient-to-br from-primary/15 to-primary/5 border border-primary/20 flex items-center justify-center text-primary mb-4 group-hover:scale-110 group-hover:rotate-[-6deg] group-hover:bg-gradient-aurora group-hover:text-white group-hover:border-transparent transition-all duration-500 shadow-glow-sm">
                <s.icon className="w-7 h-7" />
              </div>
              <div className="relative text-4xl lg:text-5xl font-display font-bold text-gradient-primary mb-1">
                <Counter end={s.value} suffix={s.suffix} />
              </div>
              <div className="relative text-base text-muted-foreground font-medium">{s.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Success stories */}
        <div className="grid md:grid-cols-3 gap-6">
          {stories.map((story, i) => {
            const fromLeft = i % 2 === 0;
            return (
              <motion.div
                key={story.name}
                initial={{ opacity: 0, x: fromLeft ? -60 : 60, y: 20 }}
                whileInView={{ opacity: 1, x: 0, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: i * 0.08, duration: 0.6, type: "spring", damping: 18 }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="group relative p-7 rounded-3xl bg-white border border-primary/15 shadow-card hover:shadow-elevated hover:border-primary/40 transition-all duration-300 overflow-hidden"
              >
                <span className="pointer-events-none absolute -inset-px opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-[conic-gradient(from_0deg_at_50%_50%,oklch(0.68_0.20_255/0.10),oklch(0.92_0.08_165/0.10),oklch(0.46_0.25_264/0.10),oklch(0.68_0.20_255/0.10))] animate-spin-slow" />
                <span className="pointer-events-none absolute top-0 left-6 right-6 h-0.5 rounded-b-full bg-gradient-aurora opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <span className="pointer-events-none absolute -top-10 -right-10 w-32 h-32 rounded-full bg-gradient-aurora opacity-0 group-hover:opacity-20 blur-2xl transition-opacity duration-500" />
                <div className="relative text-5xl text-primary-glow/40 font-display leading-none mb-2">"</div>
                <p className="relative text-foreground/90 leading-relaxed mb-6 text-base">{story.quote}</p>
                <div className="relative flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-gradient-aurora flex items-center justify-center text-white font-bold text-lg shadow-glow-sm group-hover:scale-110 transition-spring">
                    {story.name.charAt(0)}
                  </div>
                  <div>
                    <div className="font-semibold text-base">{story.name}</div>
                    <div className="text-sm text-muted-foreground">{story.role}</div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
