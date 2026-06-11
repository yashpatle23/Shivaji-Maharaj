import { motion } from "framer-motion";

interface ImageStripProps {
  images: string[];
  speed?: number; // seconds per loop
  height?: string; // tailwind height class
}

/**
 * Horizontal infinite-scrolling image strip used to fill section gaps with
 * contextual visuals across pages. Pure presentation — no business logic.
 */
export function ImageStrip({ images, speed = 35, height = "h-28 md:h-36" }: ImageStripProps) {
  const loop = [...images, ...images];
  return (
    <div className="relative overflow-hidden py-6">
      <motion.div
        className={`flex gap-4 ${height}`}
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: speed, repeat: Infinity, ease: "linear" }}
      >
        {loop.map((src, i) => (
          <div
            key={i}
            className="shrink-0 aspect-[16/9] h-full rounded-2xl overflow-hidden border border-primary/15 shadow-card"
          >
            <img src={src} alt="" loading="lazy" className="w-full h-full object-cover" />
          </div>
        ))}
      </motion.div>
      <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-background to-transparent pointer-events-none" />
      <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-background to-transparent pointer-events-none" />
    </div>
  );
}
