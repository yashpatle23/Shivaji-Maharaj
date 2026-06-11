// import { motion } from "framer-motion";
// import type { LucideIcon } from "lucide-react";

// interface HeroVisualTrainingProps {
//   icon: LucideIcon;
//   chips?: { label: string; icon?: React.ReactNode }[];
//   accent?: "primary" | "aurora" | "sunset" | "ocean";
// }

// /**
//  * Animated decorative visual for inner-page hero right-side blank space.
//  * Glassy panel with orbiting rings, floating chips, gradient blobs and a central icon.
//  */
// export function HeroVisualTraining({ icon: Icon, chips = [], accent = "aurora" }: HeroVisualTrainingProps) {
//   const gradient =
//     accent === "primary" ? "bg-gradient-primary" :
//     accent === "sunset" ? "bg-gradient-sunset" :
//     accent === "ocean" ? "bg-gradient-ocean" :
//     "bg-gradient-aurora";

//   return (
//     <motion.div
//       initial={{ opacity: 0, scale: 0.92 }}
//       animate={{ opacity: 1, scale: 1 }}
//       transition={{ duration: 0.8, delay: 0.3 }}
//       className="relative aspect-square max-w-[300px] sm:max-w-[380px] md:max-w-[460px] lg:max-w-[520px] w-full mx-auto"
//     >
//       {/* Glow halo */}
//       <div className={`absolute inset-6 rounded-full ${gradient} opacity-25 blur-3xl animate-glow-pulse`} />

//       {/* Outer rotating ring */}
//       <motion.svg
//         viewBox="0 0 400 400"
//         className="absolute inset-0 w-full h-full"
//         animate={{ rotate: 360 }}
//         transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
//       >
//         <defs>
//           <linearGradient id="ringGrad" x1="0%" y1="0%" x2="100%" y2="100%">
//             <stop offset="0%" stopColor="oklch(0.68 0.20 255)" stopOpacity="0.7" />
//             <stop offset="100%" stopColor="oklch(0.46 0.25 264)" stopOpacity="0.2" />
//           </linearGradient>
//         </defs>
//         <circle cx="200" cy="200" r="190" fill="none" stroke="url(#ringGrad)" strokeWidth="1.5" strokeDasharray="6 10" />
//         <circle cx="200" cy="200" r="160" fill="none" stroke="oklch(0.52 0.24 263 / 0.25)" strokeWidth="1" />
//       </motion.svg>

//       {/* Inner counter-rotating ring */}
//       <motion.svg
//         viewBox="0 0 400 400"
//         className="absolute inset-10 w-[calc(100%-5rem)] h-[calc(100%-5rem)]"
//         animate={{ rotate: -360 }}
//         transition={{ duration: 45, repeat: Infinity, ease: "linear" }}
//       >
//         <circle cx="200" cy="200" r="180" fill="none" stroke="oklch(0.46 0.25 264 / 0.20)" strokeWidth="1" strokeDasharray="3 8" />
//         {/* Orbiting dots */}
//         {[0, 60, 120, 180, 240, 300].map((deg) => {
//           const r = 180;
//           const x = 200 + r * Math.cos((deg * Math.PI) / 180);
//           const y = 200 + r * Math.sin((deg * Math.PI) / 180);
//           return <circle key={deg} cx={x} cy={y} r="4" fill="oklch(0.52 0.24 263)" />;
//         })}
//       </motion.svg>

//       {/* Central glass disc with icon */}
//       <motion.div
//         animate={{ y: [0, -10, 0] }}
//         transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
//         className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[42%] h-[42%] rounded-full glass-strong border border-primary/30 shadow-elevated flex items-center justify-center"
//       >
//         <div className={`w-3/5 h-3/5 rounded-full ${gradient} flex items-center justify-center shadow-glow`}>
//           <Icon className="w-1/2 h-1/2 text-white" strokeWidth={1.6} />
//         </div>
//       </motion.div>

//       {/* Floating chips around */}
//       {chips.map((chip, i) => {
//         const positions = [
//           "top-2 right-2",
//           "top-1/2 -left-2 -translate-y-1/2",
//           "bottom-2 right-6",
//           "bottom-6 left-4",
//         ];
//         return (
//           <motion.div
//             key={chip.label}
//             initial={{ opacity: 0, scale: 0 }}
//             animate={{ opacity: 1, scale: 1 }}
//             transition={{ delay: 0.7 + i * 0.15, type: "spring", damping: 12 }}
//             style={{ animation: `float 6s ease-in-out infinite ${i * 0.6}s` }}
//             className={`absolute glass-strong rounded-2xl px-3 py-2 flex items-center gap-2 shadow-glow-sm ${positions[i % 4]}`}
//           >
//             {chip.icon && (
//               <div className="w-7 h-7 rounded-lg bg-gradient-primary flex items-center justify-center text-white">
//                 {chip.icon}
//               </div>
//             )}
//             <span className="text-xs font-semibold whitespace-nowrap text-foreground">{chip.label}</span>
//           </motion.div>
//         );
//       })}
//     </motion.div>
//   );
// }



// import { motion } from "framer-motion";
// import type { LucideIcon } from "lucide-react";
// import trainingGirl from "@/assets/training-girl.png";

// interface HeroVisualTrainingProps {
//   icon: LucideIcon;
//   chips?: { label: string; icon?: React.ReactNode }[];
//   accent?: "primary" | "aurora" | "sunset" | "ocean";
// }

// export function HeroVisualTraining() {
//   return (
//     <motion.div
//       initial={{ opacity: 0, scale: 0.92 }}
//       animate={{ opacity: 1, scale: 1 }}
//       transition={{ duration: 0.8, delay: 0.2 }}
//       className="relative w-full flex justify-center items-center"
//     >
//       {/* Main Glow */}
//       <div className="absolute w-[85%] h-[85%] bg-blue-500/20 blur-[90px] rounded-full animate-pulse" />

//       {/* Floating blur circles */}
//       <motion.div
//         animate={{ y: [0, -18, 0] }}
//         transition={{ duration: 6, repeat: Infinity }}
//         className="absolute top-10 right-8 w-24 h-24 rounded-full bg-blue-400/20 blur-3xl"
//       />

//       <motion.div
//         animate={{ y: [0, 18, 0] }}
//         transition={{ duration: 7, repeat: Infinity }}
//         className="absolute bottom-16 left-10 w-20 h-20 rounded-full bg-cyan-300/20 blur-3xl"
//       />

//       {/* Decorative ring */}
//       <motion.div
//         animate={{ rotate: 360 }}
//         transition={{
//           duration: 45,
//           repeat: Infinity,
//           ease: "linear",
//         }}
//         className="absolute w-[92%] h-[92%] rounded-full border border-blue-400/20 border-dashed"
//       />

//       {/* Main Image Container */}
//       <motion.div
//         animate={{
//           y: [0, -12, 0],
//         }}
//         transition={{
//           duration: 5,
//           repeat: Infinity,
//           ease: "easeInOut",
//         }}
//         whileHover={{
//           scale: 1.03,
//         }}
//         className="relative"
//       >
//         {/* Image Glow Border */}
//         <div className="absolute -inset-2 rounded-[40px] bg-gradient-to-r from-blue-500 via-cyan-400 to-blue-600 opacity-30 blur-xl" />

//         {/* Image */}
//         <motion.img
//           src={trainingGirl}
//           alt="Training Student"
//           animate={{
//             scale: [1, 1.03, 1],
//           }}
//           transition={{
//             duration: 8,
//             repeat: Infinity,
//             ease: "easeInOut",
//           }}
//           className="
//             relative
//             w-full
//             max-w-[560px]
//             rounded-[40px]
//             object-cover
//             shadow-2xl
//             border
//             border-white/20
//             backdrop-blur-xl
//           "
//         />

//         {/* Floating Glass Card 1 */}
//         <motion.div
//           animate={{ y: [0, -10, 0] }}
//           transition={{ duration: 4, repeat: Infinity }}
//           className="absolute top-6 -left-8 glass rounded-2xl px-5 py-4 shadow-2xl border border-white/20 backdrop-blur-xl"
//         >
//           <p className="text-sm font-semibold text-foreground">
//             Industry Projects
//           </p>

//           <div className="flex items-center gap-2 mt-2">
//             <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-blue-500 to-cyan-400 flex items-center justify-center text-white font-bold">
//               {"</>"}
//             </div>

//             <div>
//               <div className="w-20 h-2 rounded-full bg-blue-200 mb-2" />
//               <div className="w-14 h-2 rounded-full bg-blue-100" />
//             </div>
//           </div>
//         </motion.div>

//         {/* Floating Glass Card 2 */}
//         <motion.div
//           animate={{ y: [0, 10, 0] }}
//           transition={{ duration: 5, repeat: Infinity }}
//           className="absolute top-8 -right-10 glass rounded-2xl px-5 py-5 shadow-2xl border border-white/20 backdrop-blur-xl"
//         >
//           <p className="text-lg font-bold text-foreground leading-snug">
//             Your AI-Matched
//             <br />
//             Learning Path
//           </p>

//           <div className="flex items-end gap-2 mt-4">
//             <div className="w-2 h-2 rounded-full bg-blue-500" />
//             <div className="w-14 h-[2px] bg-blue-300" />
//             <div className="w-2 h-2 rounded-full bg-blue-500" />
//             <div className="w-10 h-[2px] bg-blue-300" />
//             <div className="w-2 h-2 rounded-full bg-blue-500" />
//           </div>

//           <button className="mt-4 px-4 py-2 rounded-xl bg-blue-600 text-white text-sm font-semibold shadow-lg hover:scale-105 transition">
//             Next Module
//           </button>
//         </motion.div>

//         {/* Floating Glass Card 3 */}
//         <motion.div
//           animate={{ y: [0, -12, 0] }}
//           transition={{ duration: 6, repeat: Infinity }}
//           className="absolute bottom-16 -right-6 glass rounded-2xl px-5 py-5 shadow-2xl border border-white/20 backdrop-blur-xl"
//         >
//           <p className="font-bold text-foreground">Internship</p>

//           <p className="text-emerald-500 text-sm font-semibold mt-1">
//             Active
//           </p>

//           <div className="w-full h-px bg-border my-3" />

//           <p className="text-xs text-muted-foreground">
//             Stipend Earned
//           </p>

//           <p className="text-2xl font-bold text-foreground mt-1">
//             ₹25,000
//           </p>
//         </motion.div>
//       </motion.div>
//     </motion.div>
//   );
// }




// import { motion } from "framer-motion";
// import trainingGirl from "@/assets/training-girl.png";

// export function HeroVisualTraining() {
//   return (
//     <motion.div
//       initial={{ opacity: 0, scale: 0.92 }}
//       animate={{ opacity: 1, scale: 1 }}
//       transition={{ duration: 0.8, delay: 0.2 }}
//       className="relative w-full flex justify-center items-center"
//     >
//       {/* Background Glow */}
//       <div className="absolute w-[85%] h-[85%] bg-blue-500/20 blur-[90px] rounded-full animate-pulse" />

//       {/* Floating Blur Effects */}
//       <motion.div
//         animate={{ y: [0, -20, 0] }}
//         transition={{ duration: 6, repeat: Infinity }}
//         className="absolute top-10 right-10 w-24 h-24 rounded-full bg-blue-400/20 blur-3xl"
//       />

//       <motion.div
//         animate={{ y: [0, 20, 0] }}
//         transition={{ duration: 7, repeat: Infinity }}
//         className="absolute bottom-10 left-10 w-20 h-20 rounded-full bg-cyan-300/20 blur-3xl"
//       />

//       {/* Rotating Border Ring */}
//       <motion.div
//         animate={{ rotate: 360 }}
//         transition={{
//           duration: 45,
//           repeat: Infinity,
//           ease: "linear",
//         }}
//         className="absolute w-[92%] h-[92%] rounded-full border border-blue-400/20 border-dashed"
//       />

//       {/* Main Image */}
//       <motion.div
//         animate={{
//           y: [0, -10, 0],
//         }}
//         transition={{
//           duration: 5,
//           repeat: Infinity,
//           ease: "easeInOut",
//         }}
//         whileHover={{
//           scale: 1.03,
//         }}
//         className="relative"
//       >
//         {/* Outer Glow */}
//         <div className="absolute -inset-2 rounded-[40px] bg-gradient-to-r from-blue-500 via-cyan-400 to-blue-600 opacity-30 blur-xl" />

//         <motion.img
//           src={trainingGirl}
//           alt="Training"
//           animate={{
//             scale: [1, 1.03, 1],
//           }}
//           transition={{
//             duration: 8,
//             repeat: Infinity,
//             ease: "easeInOut",
//           }}
//           className="
//             relative
//             w-full
//             max-w-[560px]
//             rounded-[40px]
//             object-cover
//             shadow-2xl
//             border
//             border-white/20
//           "
//         />
//       </motion.div>
//     </motion.div>
//   );
// }




// import { motion } from "framer-motion";
// import trainingGirl from "@/assets/training-girl.png";

// export function HeroVisualTraining() {
//   return (
//     <motion.div
//       initial={{ opacity: 0, scale: 0.92 }}
//       animate={{ opacity: 1, scale: 1 }}
//       transition={{ duration: 0.8, delay: 0.2 }}
//       className="relative w-full flex justify-center items-center"
//     >
//       {/* Background Glow */}
//       <div className="absolute w-[85%] h-[85%] bg-blue-500/20 blur-[90px] rounded-full animate-pulse" />

//       {/* Floating Blur Effects */}
//       <motion.div
//         animate={{ y: [0, -20, 0] }}
//         transition={{ duration: 6, repeat: Infinity }}
//         className="absolute top-10 right-10 w-24 h-24 rounded-full bg-blue-400/20 blur-3xl"
//       />

//       <motion.div
//         animate={{ y: [0, 20, 0] }}
//         transition={{ duration: 7, repeat: Infinity }}
//         className="absolute bottom-10 left-10 w-20 h-20 rounded-full bg-cyan-300/20 blur-3xl"
//       />

//       {/* OUTER ROTATING CIRCLE */}
//       <motion.div
//         animate={{ rotate: 360 }}
//         transition={{
//           duration: 45,
//           repeat: Infinity,
//           ease: "linear",
//         }}
//         className="
//           absolute
//           w-[92%]
//           h-[92%]
//           rounded-full
//           border-2
//           border-dashed
//           border-blue-400/30
//         "
//       />

//       {/* SECOND GLOW CIRCLE */}
//       <div
//         className="
//           absolute
//           w-[78%]
//           h-[78%]
//           rounded-full
//           border-[10px]
//           border-white/70
//           shadow-[0_0_60px_rgba(59,130,246,0.25)]
//         "
//       />

//       {/* BLUE ACCENT ARC */}
//       <motion.div
//         animate={{ rotate: -360 }}
//         transition={{
//           duration: 25,
//           repeat: Infinity,
//           ease: "linear",
//         }}
//         className="
//           absolute
//           w-[78%]
//           h-[78%]
//           rounded-full
//           border-[10px]
//           border-transparent
//           border-t-blue-600
//           border-l-blue-500
//         "
//       />

//       {/* MAIN IMAGE */}
//       <motion.div
//         animate={{
//           y: [0, -10, 0],
//         }}
//         transition={{
//           duration: 5,
//           repeat: Infinity,
//           ease: "easeInOut",
//         }}
//         whileHover={{
//           scale: 1.03,
//         }}
//         className="relative z-10"
//       >
//         {/* IMAGE GLOW */}
//         <div className="absolute -inset-3 rounded-full bg-blue-500/20 blur-2xl" />

//         <motion.img
//           src={trainingGirl}
//           alt="Training"
//           animate={{
//             scale: [1, 1.03, 1],
//           }}
//           transition={{
//             duration: 8,
//             repeat: Infinity,
//             ease: "easeInOut",
//           }}
//           className="
//             relative
//             w-full
//             max-w-[560px]
//             object-cover
//             rounded-full
//             border-[8px]
//             border-white/80
//             shadow-2xl
//           "
//         />
//       </motion.div>

//       {/* SMALL FLOATING DOT */}
//       <motion.div
//         animate={{
//           rotate: 360,
//         }}
//         transition={{
//           duration: 18,
//           repeat: Infinity,
//           ease: "linear",
//         }}
//         className="
//           absolute
//           w-[82%]
//           h-[82%]
//           rounded-full
//         "
//       >
//         <div className="absolute top-10 right-8 w-5 h-5 rounded-full bg-blue-600 shadow-[0_0_20px_rgba(37,99,235,0.8)]" />
//       </motion.div>
//     </motion.div>
//   );
// }




import { motion } from "framer-motion";
import trainingGirl from "@/assets/training-girl.png";

export function HeroVisualTraining() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, delay: 0.2 }}
      className="relative w-full flex justify-center items-center py-6"
    >
      {/* Background Glow */}
      <div className="absolute w-[85%] h-[85%] bg-blue-500/20 blur-[90px] rounded-full animate-pulse" />

      {/* Floating Blur Effects */}
      <motion.div
        animate={{ y: [0, -20, 0] }}
        transition={{ duration: 6, repeat: Infinity }}
        className="absolute top-10 right-10 w-24 h-24 rounded-full bg-blue-400/20 blur-3xl"
      />

      <motion.div
        animate={{ y: [0, 20, 0] }}
        transition={{ duration: 7, repeat: Infinity }}
        className="absolute bottom-10 left-10 w-20 h-20 rounded-full bg-cyan-300/20 blur-3xl"
      />

      {/* OUTER ROTATING CIRCLE */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{
          duration: 45,
          repeat: Infinity,
          ease: "linear",
        }}
        className="
          absolute
          w-[92%]
          aspect-square
          rounded-full
          border-2
          border-dashed
          border-blue-400/30
        "
      />

      {/* SECOND GLOW CIRCLE */}
      <div
        className="
          absolute
          w-[78%]
          aspect-square
          rounded-full
          border-[10px]
          border-white/70
          shadow-[0_0_60px_rgba(59,130,246,0.25)]
        "
      />

      {/* BLUE ACCENT ARC */}
      <motion.div
        animate={{ rotate: -360 }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "linear",
        }}
        className="
          absolute
          w-[78%]
          aspect-square
          rounded-full
          border-[10px]
          border-transparent
          border-t-blue-600
          border-l-blue-500
        "
      />

      {/* MAIN IMAGE */}
      <motion.div
        animate={{
          y: [0, -10, 0],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        whileHover={{
          scale: 1.03,
        }}
        className="relative z-10 flex justify-center items-center"
      >
        {/* IMAGE GLOW */}
        <div className="absolute -inset-3 rounded-full bg-blue-500/20 blur-2xl" />

        <motion.img
          src={trainingGirl}
          alt="Training"
          animate={{
            scale: [1, 1.03, 1],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="
            relative
            w-full
            max-w-[560px]
            aspect-square
            object-contain
            rounded-full
            border-[8px]
            border-white/80
            shadow-2xl
            bg-transparent
          "
        />
      </motion.div>

      {/* SMALL FLOATING DOT */}
      <motion.div
        animate={{
          rotate: 360,
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "linear",
        }}
        className="
          absolute
          w-[82%]
          aspect-square
          rounded-full
        "
      >
        <div className="absolute top-10 right-8 w-5 h-5 rounded-full bg-blue-600 shadow-[0_0_20px_rgba(37,99,235,0.8)]" />
      </motion.div>
    </motion.div>
  );
}