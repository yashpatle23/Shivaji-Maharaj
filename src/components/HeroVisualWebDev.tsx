import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import codingImg from "@/assets/code2.png";

interface HeroVisualWebDevProps {
  icon: LucideIcon;
  chips?: { label: string; icon?: React.ReactNode }[];
  accent?: "primary" | "aurora" | "sunset" | "ocean";
}

export function HeroVisualWebDev({
  chips = [],
  accent = "aurora",
}: HeroVisualWebDevProps) {
  const gradient =
    accent === "primary"
      ? "bg-gradient-primary"
      : accent === "sunset"
      ? "bg-gradient-sunset"
      : accent === "ocean"
      ? "bg-gradient-ocean"
      : "bg-gradient-aurora";

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, delay: 0.3 }}
      className="relative aspect-square max-w-[300px] sm:max-w-[380px] md:max-w-[460px] lg:max-w-[520px] w-full mx-auto"
    >
      {/* Glow halo */}
      <div
        className={`absolute inset-6 rounded-full ${gradient} opacity-20 blur-3xl animate-glow-pulse`}
      />

      {/* Outer rotating ring */}
      <motion.svg
        viewBox="0 0 400 400"
        className="absolute inset-0 w-full h-full"
        animate={{ rotate: 360 }}
        transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
      >
        <circle
          cx="200"
          cy="200"
          r="190"
          fill="none"
          stroke="oklch(0.68 0.20 255 / 0.5)"
          strokeWidth="1.2"
          strokeDasharray="6 12"
        />
      </motion.svg>

      {/* Inner ring */}
      <motion.svg
        viewBox="0 0 400 400"
        className="absolute inset-10 w-[calc(100%-5rem)] h-[calc(100%-5rem)]"
        animate={{ rotate: -360 }}
        transition={{ duration: 45, repeat: Infinity, ease: "linear" }}
      >
        <circle
          cx="200"
          cy="200"
          r="180"
          fill="none"
          stroke="oklch(0.46 0.25 264 / 0.15)"
          strokeWidth="1"
          strokeDasharray="3 8"
        />
      </motion.svg>

      {/* 🔥 IMAGE CENTER (UPDATED PART) */}
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[72%] h-[72%] rounded-full overflow-hidden flex items-center justify-center bg-black"
      >
        <motion.img
          src={codingImg}
          alt="coding"
          className="w-full h-full object-contain"
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.div>

      {/* Floating chips */}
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
            <span className="text-xs font-semibold whitespace-nowrap text-foreground">
              {chip.label}
            </span>
          </motion.div>
        );
      })}
    </motion.div>
  );
}