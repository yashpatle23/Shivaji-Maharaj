import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";

interface HeroVisualProps {
  icon: LucideIcon;
  chips?: { label: string; icon?: React.ReactNode }[];
  accent?: "primary" | "aurora" | "sunset" | "ocean";
}

/**
 * Animated decorative visual for inner-page hero right-side blank space.
 * Glassy panel with orbiting rings, floating chips, gradient blobs and a central icon.
 */
export function HeroVisual({ icon: Icon, chips = [], accent = "aurora" }: HeroVisualProps) {
  const gradient =
    accent === "primary" ? "bg-gradient-primary" :
    accent === "sunset" ? "bg-gradient-sunset" :
    accent === "ocean" ? "bg-gradient-ocean" :
    "bg-gradient-aurora";

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, delay: 0.3 }}
      className="relative aspect-square max-w-[300px] sm:max-w-[380px] md:max-w-[460px] lg:max-w-[520px] w-full mx-auto"
    >
      {/* Glow halo */}
      <div className={`absolute inset-6 rounded-full ${gradient} opacity-25 blur-3xl animate-glow-pulse`} />

      {/* Outer rotating ring */}
      <motion.svg
        viewBox="0 0 400 400"
        className="absolute inset-0 w-full h-full"
        animate={{ rotate: 360 }}
        transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
      >
        <defs>
          <linearGradient id="ringGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="oklch(0.68 0.20 255)" stopOpacity="0.7" />
            <stop offset="100%" stopColor="oklch(0.46 0.25 264)" stopOpacity="0.2" />
          </linearGradient>
        </defs>
        <circle cx="200" cy="200" r="190" fill="none" stroke="url(#ringGrad)" strokeWidth="1.5" strokeDasharray="6 10" />
        <circle cx="200" cy="200" r="160" fill="none" stroke="oklch(0.52 0.24 263 / 0.25)" strokeWidth="1" />
      </motion.svg>

      {/* Inner counter-rotating ring */}
      <motion.svg
        viewBox="0 0 400 400"
        className="absolute inset-10 w-[calc(100%-5rem)] h-[calc(100%-5rem)]"
        animate={{ rotate: -360 }}
        transition={{ duration: 45, repeat: Infinity, ease: "linear" }}
      >
        <circle cx="200" cy="200" r="180" fill="none" stroke="oklch(0.46 0.25 264 / 0.20)" strokeWidth="1" strokeDasharray="3 8" />
        {/* Orbiting dots */}
        {[0, 60, 120, 180, 240, 300].map((deg) => {
          const r = 180;
          const x = 200 + r * Math.cos((deg * Math.PI) / 180);
          const y = 200 + r * Math.sin((deg * Math.PI) / 180);
          return <circle key={deg} cx={x} cy={y} r="4" fill="oklch(0.52 0.24 263)" />;
        })}
      </motion.svg>

      {/* Central glass disc with icon */}
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[42%] h-[42%] rounded-full glass-strong border border-primary/30 shadow-elevated flex items-center justify-center"
      >
        <div className={`w-3/5 h-3/5 rounded-full ${gradient} flex items-center justify-center shadow-glow`}>
          <Icon className="w-1/2 h-1/2 text-white" strokeWidth={1.6} />
        </div>
      </motion.div>

      {/* Floating chips around */}
      {chips.map((chip, i) => {
        const positions = [
          "top-2 right-2",
          "top-1/2 -left-2 -translate-y-1/2",
          "bottom-2 right-6",
          "bottom-6 left-4",
        ];
        return (
          <motion.div
            key={chip.label}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.7 + i * 0.15, type: "spring", damping: 12 }}
            style={{ animation: `float 6s ease-in-out infinite ${i * 0.6}s` }}
            className={`absolute glass-strong rounded-2xl px-3 py-2 flex items-center gap-2 shadow-glow-sm ${positions[i % 4]}`}
          >
            {chip.icon && (
              <div className="w-7 h-7 rounded-lg bg-gradient-primary flex items-center justify-center text-white">
                {chip.icon}
              </div>
            )}
            <span className="text-xs font-semibold whitespace-nowrap text-foreground">{chip.label}</span>
          </motion.div>
        );
      })}
    </motion.div>
  );
}
