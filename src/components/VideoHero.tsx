import { motion } from "framer-motion";
import { ReactNode } from "react";
import { HeroBg } from "@/components/HeroBg";

interface VideoHeroProps {
  videoUrl: string;
  badge?: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  ctas?: ReactNode;
  floatingChips?: { label: string; icon?: ReactNode }[];
  side?: "right" | "background";
  rightVisual?: ReactNode;
}

export function VideoHero({
  videoUrl,
  badge,
  title,
  description,
  ctas,
  floatingChips = [],
  side = "right",
  rightVisual,
}: VideoHeroProps) {
  return (
    <section className="relative min-h-[88vh] flex items-center pt-32 pb-16 overflow-hidden bg-white">
      <HeroBg />

      {/* Background video mode */}
      {side === "background" && (
        <>
          <video
            autoPlay
            loop
            muted
            playsInline
            className="absolute inset-0 w-full h-full object-cover opacity-30"
          >
            <source src={videoUrl} type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/80 to-background/40" />
        </>
      )}

      {/* Floating soft orbs */}
      <motion.div
        animate={{ x: [0, 30, 0], y: [0, -20, 0] }}
        transition={{ duration: 12, repeat: Infinity }}
        className="absolute top-1/4 -left-20 w-72 h-72 rounded-full bg-primary/15 blur-[100px]"
      />
      <motion.div
        animate={{ x: [0, -30, 0], y: [0, 20, 0] }}
        transition={{ duration: 15, repeat: Infinity }}
        className="absolute bottom-1/4 -right-20 w-96 h-96 rounded-full bg-accent/15 blur-[120px]"
      />

      <div className={`relative max-w-7xl mx-auto px-6 lg:px-8 grid ${side === "right" ? "lg:grid-cols-2" : "grid-cols-1"} gap-12 items-center w-full`}>
        {/* LEFT: copy */}
        <div className="space-y-7">
          {badge && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
            >
              {badge}
            </motion.div>
          )}

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.8 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.08] tracking-tight"
          >
            {title}
          </motion.h1>

          {description && (
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-lg text-muted-foreground max-w-xl leading-relaxed"
            >
              {description}
            </motion.p>
          )}

          {ctas && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55 }}
              className="flex flex-wrap gap-3"
            >
              {ctas}
            </motion.div>
          )}
        </div>

        {/* RIGHT: visual or video panel */}
        {side === "right" && rightVisual && (
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="relative"
          >
            {rightVisual}
          </motion.div>
        )}
        {side === "right" && !rightVisual && (
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="relative"
          >
            <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-elevated border border-primary/20 group">
              <video
                autoPlay
                loop
                muted
                playsInline
                className="absolute inset-0 w-full h-full object-cover"
              >
                <source src={videoUrl} type="video/mp4" />
              </video>
              <div className="absolute inset-0 bg-gradient-to-tr from-background/40 via-transparent to-primary/10" />

              {/* Floating chips on top of video */}
              {floatingChips.map((chip, i) => {
                const positions = [
                  "-top-4 -left-4",
                  "-top-4 -right-4",
                  "-bottom-4 -left-4",
                  "-bottom-4 -right-4",
                ];
                return (
                  <motion.div
                    key={chip.label}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.9 + i * 0.15, type: "spring", damping: 12 }}
                    style={{ animation: `float 6s ease-in-out infinite ${i * 0.5}s` }}
                    className={`absolute glass-strong rounded-2xl px-3 py-2 flex items-center gap-2 shadow-glow-sm ${positions[i % 4]}`}
                  >
                    {chip.icon && (
                      <div className="w-7 h-7 rounded-lg bg-gradient-primary flex items-center justify-center text-primary-foreground">
                        {chip.icon}
                      </div>
                    )}
                    <span className="text-xs font-semibold whitespace-nowrap">{chip.label}</span>
                  </motion.div>
                );
              })}

              {/* Glow ring */}
              <div className="absolute -inset-1 rounded-3xl bg-gradient-primary opacity-20 blur-2xl -z-10 animate-glow-pulse" />
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}
