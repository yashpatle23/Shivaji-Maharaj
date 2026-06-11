// import { motion } from "framer-motion";
// import type { LucideIcon } from "lucide-react";

// interface HeroVisualMarketingProps {
//   icon: LucideIcon;
//   chips?: { label: string; icon?: React.ReactNode }[];
//   accent?: "primary" | "aurora" | "sunset" | "ocean";
// }

// /**
//  * Animated decorative visual for inner-page hero right-side blank space.
//  * Glassy panel with orbiting rings, floating chips, gradient blobs and a central icon.
//  */
// export function HeroVisualMarketing({ icon: Icon, chips = [], accent = "aurora" }: HeroVisualMarketingProps) {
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

// import mikeImg from "@/assets/mike.png";

// import circle1 from "@/assets/circle-wwe (1).png";
// import circle2 from "@/assets/circle-wwe (2).png";
// import circle3 from "@/assets/circle-wwe (3).png";
// import circle4 from "@/assets/circle-wwe (4).png";
// import circle5 from "@/assets/circle-wwe (5).png";
// import circle6 from "@/assets/circle-wwe (6).png";

// interface HeroVisualMarketingProps {
//   accent?: "primary" | "aurora" | "sunset" | "ocean";
// }

// /**
//  * Animated decorative visual for digital marketing hero
//  * Center image + orbiting circular images
//  */
// export function HeroVisualMarketing({
//   accent = "aurora",
// }: HeroVisualMarketingProps) {
//   const gradient =
//     accent === "primary"
//       ? "bg-gradient-primary"
//       : accent === "sunset"
//       ? "bg-gradient-sunset"
//       : accent === "ocean"
//       ? "bg-gradient-ocean"
//       : "bg-gradient-aurora";

//   const floatingImages = [
//     {
//       img: circle1,
//       position: "top-0 right-4",
//     },
//     {
//       img: circle2,
//       position: "top-1/2 -left-2 -translate-y-1/2",
//     },
//     {
//       img: circle3,
//       position: "bottom-2 right-6",
//     },
//     {
//       img: circle4,
//       position: "bottom-10 left-4",
//     },
//     {
//       img: circle5,
//       position: "top-20 left-10",
//     },
//     {
//       img: circle6,
//       position: "bottom-24 right-0",
//     },
//   ];

//   return (
//     <motion.div
//       initial={{ opacity: 0, scale: 0.92 }}
//       animate={{ opacity: 1, scale: 1 }}
//       transition={{ duration: 0.8, delay: 0.3 }}
//       className="relative aspect-square max-w-[300px] sm:max-w-[380px] md:max-w-[460px] lg:max-w-[520px] w-full mx-auto"
//     >
//       {/* Glow */}
//       <div
//         className={`absolute inset-6 rounded-full ${gradient} opacity-25 blur-3xl animate-glow-pulse`}
//       />

//       {/* OUTER RING */}
//       <motion.svg
//         viewBox="0 0 400 400"
//         className="absolute inset-0 w-full h-full"
//         animate={{ rotate: 360 }}
//         transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
//       >
//         <defs>
//           <linearGradient
//             id="ringGrad"
//             x1="0%"
//             y1="0%"
//             x2="100%"
//             y2="100%"
//           >
//             <stop
//               offset="0%"
//               stopColor="oklch(0.68 0.20 255)"
//               stopOpacity="0.7"
//             />
//             <stop
//               offset="100%"
//               stopColor="oklch(0.46 0.25 264)"
//               stopOpacity="0.2"
//             />
//           </linearGradient>
//         </defs>

//         <circle
//           cx="200"
//           cy="200"
//           r="190"
//           fill="none"
//           stroke="url(#ringGrad)"
//           strokeWidth="1.5"
//           strokeDasharray="6 10"
//         />

//         <circle
//           cx="200"
//           cy="200"
//           r="160"
//           fill="none"
//           stroke="oklch(0.52 0.24 263 / 0.25)"
//           strokeWidth="1"
//         />
//       </motion.svg>

//       {/* INNER RING */}
//       <motion.svg
//         viewBox="0 0 400 400"
//         className="absolute inset-10 w-[calc(100%-5rem)] h-[calc(100%-5rem)]"
//         animate={{ rotate: -360 }}
//         transition={{ duration: 45, repeat: Infinity, ease: "linear" }}
//       >
//         <circle
//           cx="200"
//           cy="200"
//           r="180"
//           fill="none"
//           stroke="oklch(0.46 0.25 264 / 0.20)"
//           strokeWidth="1"
//           strokeDasharray="3 8"
//         />
//       </motion.svg>

//       {/* CENTER IMAGE */}
//       <motion.div
//         animate={{ y: [0, -10, 0] }}
//         transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
//         className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[44%] h-[44%] rounded-full glass-strong border border-primary/30 shadow-elevated flex items-center justify-center overflow-hidden"
//       >
//         <div
//           className={`w-full h-full rounded-full overflow-hidden border-4 border-white/10 ${gradient}`}
//         >
//           <img
//             src={mikeImg}
//             alt="Digital Marketing"
//             className="w-full h-full object-cover"
//           />
//         </div>
//       </motion.div>

//       {/* FLOATING SMALL CIRCULAR IMAGES */}
//       {floatingImages.map((item, i) => (
//         <motion.div
//           key={i}
//           initial={{ opacity: 0, scale: 0 }}
//           animate={{ opacity: 1, scale: 1 }}
//           transition={{
//             delay: 0.7 + i * 0.12,
//             type: "spring",
//             damping: 12,
//           }}
//           style={{
//             animation: `float 6s ease-in-out infinite ${i * 0.5}s`,
//           }}
//           className={`absolute ${item.position}`}
//         >
//           <div className="w-[72px] h-[72px] sm:w-[78px] sm:h-[78px] rounded-full p-[3px] bg-gradient-to-br from-cyan-400 via-blue-500 to-indigo-500 shadow-[0_0_30px_rgba(59,130,246,0.35)]">
//             <div className="w-full h-full rounded-full overflow-hidden border border-white/10 bg-[#081120]">
//               <img
//                 src={item.img}
//                 alt="marketing"
//                 className="w-full h-full object-cover"
//               />
//             </div>
//           </div>
//         </motion.div>
//       ))}
//     </motion.div>
//   );
// }



// import { motion } from "framer-motion";
// import type { LucideIcon } from "lucide-react";

// import mikeImg from "@/assets/mike.png";

// import circle1 from "@/assets/circle-wwe (1).png";
// import circle2 from "@/assets/circle-wwe (2).png";
// import circle3 from "@/assets/circle-wwe (3).png";
// import circle4 from "@/assets/circle-wwe (4).png";
// import circle5 from "@/assets/circle-wwe (5).png";
// import circle6 from "@/assets/circle-wwe (6).png";

// interface HeroVisualMarketingProps {
//   icon: LucideIcon;
//   accent?: "primary" | "aurora" | "sunset" | "ocean";
// }

// export function HeroVisualMarketing({
//   accent = "aurora",
// }: HeroVisualMarketingProps) {
//   const gradient =
//     accent === "primary"
//       ? "bg-gradient-primary"
//       : accent === "sunset"
//       ? "bg-gradient-sunset"
//       : accent === "ocean"
//       ? "bg-gradient-ocean"
//       : "bg-gradient-aurora";

//   const orbitImages = [
//     circle1,
//     circle2,
//     circle3,
//     circle4,
//     circle5,
//     circle6,
//   ];

//   return (
//     <motion.div
//       initial={{ opacity: 0, scale: 0.92 }}
//       animate={{ opacity: 1, scale: 1 }}
//       transition={{ duration: 0.8, delay: 0.3 }}
//       className="relative aspect-square max-w-[340px] sm:max-w-[430px] md:max-w-[520px] lg:max-w-[620px] w-full mx-auto"
//     >
//       {/* MAIN GLOW */}
//       <div
//         className={`absolute inset-10 rounded-full ${gradient} opacity-20 blur-3xl animate-glow-pulse`}
//       />

//       {/* OUTER RING */}
//       <motion.div
//         animate={{ rotate: 360 }}
//         transition={{
//           duration: 60,
//           repeat: Infinity,
//           ease: "linear",
//         }}
//         className="absolute inset-0"
//       >
//         <div className="absolute inset-6 rounded-full border border-primary/20 border-dashed" />
//       </motion.div>

//       {/* INNER RING */}
//       <motion.div
//         animate={{ rotate: -360 }}
//         transition={{
//           duration: 45,
//           repeat: Infinity,
//           ease: "linear",
//         }}
//         className="absolute inset-14"
//       >
//         <div className="w-full h-full rounded-full border border-primary/10 border-dashed" />
//       </motion.div>

//       {/* CENTER IMAGE */}
//       <motion.div
//         animate={{ y: [0, -12, 0] }}
//         transition={{
//           duration: 5,
//           repeat: Infinity,
//           ease: "easeInOut",
//         }}
//         className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
//       >
//         <div className="relative w-[230px] h-[230px] rounded-full p-[5px] bg-gradient-to-br from-cyan-400 via-blue-500 to-indigo-500 shadow-[0_0_60px_rgba(59,130,246,0.45)]">
//           <div className="w-full h-full rounded-full overflow-hidden bg-[#081120] border border-white/10">
//             <img
//               src={mikeImg}
//               alt="marketing"
//               className="w-full h-full object-cover"
//             />
//           </div>
//         </div>
//       </motion.div>

//       {/* ORBIT IMAGES */}
//       {orbitImages.map((img, i) => {
//         const positions = [
//           "top-[3%] left-1/2 -translate-x-1/2",
//           "top-[22%] right-[2%]",
//           "bottom-[22%] right-[2%]",
//           "bottom-[3%] left-1/2 -translate-x-1/2",
//           "bottom-[22%] left-[2%]",
//           "top-[22%] left-[2%]",
//         ];

//         return (
//           <motion.div
//             key={i}
//             initial={{ opacity: 0, scale: 0 }}
//             animate={{ opacity: 1, scale: 1 }}
//             transition={{
//               delay: 0.4 + i * 0.1,
//               type: "spring",
//               damping: 12,
//             }}
//             style={{
//               animation: `float 5s ease-in-out infinite ${i * 0.5}s`,
//             }}
//             className={`absolute ${positions[i]} z-20`}
//           >
//             <div className="relative w-[95px] h-[95px] rounded-full p-[4px] bg-gradient-to-br from-cyan-400 via-blue-500 to-indigo-500 shadow-[0_0_30px_rgba(59,130,246,0.35)]">
//               <div className="w-full h-full rounded-full overflow-hidden bg-[#081120] border border-white/10">
//                 <img
//                   src={img}
//                   alt={`circle-${i}`}
//                   className="w-full h-full object-cover"
//                 />
//               </div>
//             </div>
//           </motion.div>
//         );
//       })}
//     </motion.div>
//   );
// }





import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";

import mikeImg from "@/assets/mike.png";

import circle1 from "@/assets/circle-wwe (1).png";
import circle2 from "@/assets/circle-wwe (2).png";
import circle3 from "@/assets/circle-wwe (3).png";
import circle4 from "@/assets/circle-wwe (4).png";
import circle5 from "@/assets/circle-wwe (5).png";
import circle6 from "@/assets/circle-wwe (6).png";

interface HeroVisualMarketingProps {
  icon: LucideIcon;
  accent?: "primary" | "aurora" | "sunset" | "ocean";
}

export function HeroVisualMarketing({
  accent = "aurora",
}: HeroVisualMarketingProps) {
  const gradient =
    accent === "primary"
      ? "bg-gradient-primary"
      : accent === "sunset"
      ? "bg-gradient-sunset"
      : accent === "ocean"
      ? "bg-gradient-ocean"
      : "bg-gradient-aurora";

  const orbitImages = [
    circle1,
    circle2,
    circle3,
    circle4,
    circle5,
    circle6,
  ];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, delay: 0.3 }}
      className="relative aspect-square max-w-[340px] sm:max-w-[430px] md:max-w-[520px] lg:max-w-[620px] w-full mx-auto"
    >
      {/* Glow halo */}
      <div
        className={`absolute inset-6 rounded-full ${gradient} opacity-25 blur-3xl animate-glow-pulse`}
      />

      {/* OUTER ROTATING RING */}
      <motion.svg
        viewBox="0 0 400 400"
        className="absolute inset-0 w-full h-full"
        animate={{ rotate: 360 }}
        transition={{
          duration: 60,
          repeat: Infinity,
          ease: "linear",
        }}
      >
        {/* <defs>
          <linearGradient id="ringGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop
              offset="0%"
              stopColor="oklch(0.68 0.20 255)"
              stopOpacity="0.7"
            />
            <stop
              offset="100%"
              stopColor="oklch(0.46 0.25 264)"
              stopOpacity="0.2"
            />
          </linearGradient>
        </defs> */}

        <defs>
  <linearGradient
    id="ringGrad"
    x1="0%"
    y1="0%"
    x2="100%"
    y2="100%"
  >
    <stop offset="0%" stopColor="#3B82F6" />
    <stop offset="20%" stopColor="#06B6D4" />
    <stop offset="40%" stopColor="#10B981" />
    <stop offset="60%" stopColor="#8B5CF6" />
    <stop offset="80%" stopColor="#EC4899" />
    <stop offset="100%" stopColor="#F97316" />
  </linearGradient>

  {/* Glow filter */}
  <filter id="glow">
    <feGaussianBlur stdDeviation="3.5" result="coloredBlur" />
    <feMerge>
      <feMergeNode in="coloredBlur" />
      <feMergeNode in="SourceGraphic" />
    </feMerge>
  </filter>
</defs>

        <circle
          cx="200"
          cy="200"
          r="190"
          fill="none"
          stroke="url(#ringGrad)"
          strokeWidth="1.5"
          strokeDasharray="6 10"
        />

        <circle
          cx="200"
          cy="200"
          r="160"
          fill="none"
          stroke="oklch(0.52 0.24 263 / 0.25)"
          strokeWidth="1"
        />
      </motion.svg>

      {/* INNER ROTATING RING */}
      <motion.svg
        viewBox="0 0 400 400"
        className="absolute inset-10 w-[calc(100%-5rem)] h-[calc(100%-5rem)]"
        animate={{ rotate: -360 }}
        transition={{
          duration: 45,
          repeat: Infinity,
          ease: "linear",
        }}
      >
        <circle
          cx="200"
          cy="200"
          r="180"
          fill="none"
          stroke="oklch(0.46 0.25 264 / 0.20)"
          strokeWidth="1"
          strokeDasharray="3 8"
        />
{/* MULTI COLOR ORBIT DOTS */}
{[
  { deg: 0, color: "#3B82F6" },
  { deg: 45, color: "#06B6D4" },
  { deg: 90, color: "#10B981" },
  { deg: 135, color: "#8B5CF6" },
  { deg: 180, color: "#EF4444" },
  { deg: 225, color: "#F97316" },
  { deg: 270, color: "#EAB308" },
  { deg: 315, color: "#EC4899" },
].map((dot, i) => {
  const r = 180;

  const x =
    200 + r * Math.cos((dot.deg * Math.PI) / 180);

  const y =
    200 + r * Math.sin((dot.deg * Math.PI) / 180);

  return (
    <g key={i}>
      {/* glow */}
      <circle
        cx={x}
        cy={y}
        r="10"
        fill={dot.color}
        opacity="0.18"
      />

      {/* main dot */}
      <circle
        cx={x}
        cy={y}
        r="4"
        fill={dot.color}
      />
    </g>
  );
})}
    
      </motion.svg>

      {/* CENTER IMAGE */}
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20"
      >
        <div className="w-[230px] h-[230px] rounded-full p-[5px] bg-gradient-to-br from-cyan-400 via-blue-500 to-indigo-500 shadow-[0_0_60px_rgba(59,130,246,0.45)]">
          <div className="w-full h-full rounded-full overflow-hidden bg-[#081120] border border-white/10">
            <img
              src={mikeImg}
              alt="marketing"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </motion.div>

      {/* SMALL ORBIT CIRCLES */}
      {orbitImages.map((img, i) => {
        const positions = [
          "top-[2%] left-1/2 -translate-x-1/2",
          "top-[20%] right-[4%]",
          "bottom-[20%] right-[4%]",
          "bottom-[2%] left-1/2 -translate-x-1/2",
          "bottom-[20%] left-[4%]",
          "top-[20%] left-[4%]",
        ];

        return (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              delay: 0.7 + i * 0.15,
              type: "spring",
              damping: 12,
            }}
            style={{
              animation: `float 6s ease-in-out infinite ${i * 0.6}s`,
            }}
            className={`absolute ${positions[i]} z-30`}
          >
            {/* Glow */}
            <div className="absolute inset-0 rounded-full bg-blue-500/30 blur-xl scale-110" />

            {/* Image Circle */}
            <div className="relative w-[105px] h-[105px] rounded-full p-[4px] bg-gradient-to-br from-cyan-400 via-blue-500 to-indigo-500 shadow-[0_0_35px_rgba(59,130,246,0.35)]">
              <div className="w-full h-full rounded-full overflow-hidden border border-white/10 bg-[#081120]">
                <img
                  src={img}
                  alt={`circle-${i}`}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </motion.div>
        );
      })}
    </motion.div>
  );
}




// import { motion } from "framer-motion";
// import type { LucideIcon } from "lucide-react";

// import mikeImg from "@/assets/mike.png";

// import circle1 from "@/assets/circle-wwe (1).png";
// import circle2 from "@/assets/circle-wwe (2).png";
// import circle3 from "@/assets/circle-wwe (3).png";
// import circle4 from "@/assets/circle-wwe (4).png";
// import circle5 from "@/assets/circle-wwe (5).png";
// import circle6 from "@/assets/circle-wwe (6).png";

// interface HeroVisualMarketingProps {
//   icon: LucideIcon;
//   accent?: "primary" | "aurora" | "sunset" | "ocean";
// }

// export function HeroVisualMarketing({
//   accent = "aurora",
// }: HeroVisualMarketingProps) {
//   const gradient =
//     accent === "primary"
//       ? "bg-gradient-primary"
//       : accent === "sunset"
//       ? "bg-gradient-sunset"
//       : accent === "ocean"
//       ? "bg-gradient-ocean"
//       : "bg-gradient-aurora";

//   const orbitImages = [
//     circle1,
//     circle2,
//     circle3,
//     circle4,
//     circle5,
//     circle6,
//   ];

//   return (
//     <motion.div
//       initial={{ opacity: 0, scale: 0.92 }}
//       animate={{ opacity: 1, scale: 1 }}
//       transition={{ duration: 0.8, delay: 0.3 }}
//       className="relative aspect-square max-w-[340px] sm:max-w-[430px] md:max-w-[520px] lg:max-w-[620px] w-full mx-auto"
//     >
//       {/* GLOW HALO */}
//       <div
//         className={`absolute inset-6 rounded-full ${gradient} opacity-25 blur-3xl animate-glow-pulse`}
//       />

//       {/* OUTER ROTATING RING */}
//       <motion.svg
//         viewBox="0 0 400 400"
//         className="absolute inset-0 w-full h-full"
//         animate={{ rotate: 360 }}
//         transition={{
//           duration: 60,
//           repeat: Infinity,
//           ease: "linear",
//         }}
//       >
//         <defs>
//           <linearGradient id="ringGrad" x1="0%" y1="0%" x2="100%" y2="100%">
//             <stop
//               offset="0%"
//               stopColor="oklch(0.68 0.20 255)"
//               stopOpacity="0.7"
//             />
//             <stop
//               offset="100%"
//               stopColor="oklch(0.46 0.25 264)"
//               stopOpacity="0.2"
//             />
//           </linearGradient>
//         </defs>

//         <circle
//           cx="200"
//           cy="200"
//           r="190"
//           fill="none"
//           stroke="url(#ringGrad)"
//           strokeWidth="1.5"
//           strokeDasharray="6 10"
//         />

//         <circle
//           cx="200"
//           cy="200"
//           r="160"
//           fill="none"
//           stroke="oklch(0.52 0.24 263 / 0.25)"
//           strokeWidth="1"
//         />
//       </motion.svg>

//       {/* INNER ROTATING RING */}
//       <motion.svg
//         viewBox="0 0 400 400"
//         className="absolute inset-10 w-[calc(100%-5rem)] h-[calc(100%-5rem)]"
//         animate={{ rotate: -360 }}
//         transition={{
//           duration: 45,
//           repeat: Infinity,
//           ease: "linear",
//         }}
//       >
//         <circle
//           cx="200"
//           cy="200"
//           r="180"
//           fill="none"
//           stroke="oklch(0.46 0.25 264 / 0.20)"
//           strokeWidth="1"
//           strokeDasharray="3 8"
//         />
//       </motion.svg>

//       {/* CENTER IMAGE */}
//       <motion.div
//         animate={{ y: [0, -10, 0] }}
//         transition={{
//           duration: 5,
//           repeat: Infinity,
//           ease: "easeInOut",
//         }}
//         className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20"
//       >
//         <div className="w-[230px] h-[230px] rounded-full p-[5px] bg-gradient-to-br from-cyan-400 via-blue-500 to-indigo-500 shadow-[0_0_60px_rgba(59,130,246,0.45)]">
//           <div className="w-full h-full rounded-full overflow-hidden bg-[#081120] border border-white/10">
//             <img
//               src={mikeImg}
//               alt="marketing"
//               className="w-full h-full object-cover"
//             />
//           </div>
//         </div>
//       </motion.div>

//       {/* SMALL ORBIT CIRCLES */}
//       {orbitImages.map((img, i) => {
//         const positions = [
//           "top-[-2%] left-1/2 -translate-x-1/2",
//           "top-[16%] right-[-2%]",
//           "bottom-[16%] right-[-2%]",
//           "bottom-[-2%] left-1/2 -translate-x-1/2",
//           "bottom-[16%] left-[-2%]",
//           "top-[16%] left-[-2%]",
//         ];

//         return (
//           <motion.div
//             key={i}
//             initial={{ opacity: 0, scale: 0 }}
//             animate={{ opacity: 1, scale: 1 }}
//             transition={{
//               delay: 0.7 + i * 0.15,
//               type: "spring",
//               damping: 12,
//             }}
//             style={{
//               animation: `float 6s ease-in-out infinite ${i * 0.6}s`,
//             }}
//             className={`absolute ${positions[i]} z-30`}
//           >
//             {/* GLOW */}
//             <div className="absolute inset-0 rounded-full bg-cyan-400/30 blur-2xl scale-125" />

//             {/* OUTER GRADIENT RING */}
//             <div className="relative w-[110px] h-[110px] rounded-full p-[4px] bg-gradient-to-br from-cyan-400 via-blue-500 to-indigo-500 shadow-[0_0_40px_rgba(59,130,246,0.45)]">

//               {/* IMAGE */}
//               <div className="w-full h-full rounded-full overflow-hidden border border-white/10 bg-[#081120]">
//                 <img
//                   src={img}
//                   alt={`circle-${i}`}
//                   className="w-full h-full object-cover"
//                 />
//               </div>

//               {/* TOP DOT */}
//               <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-cyan-400 shadow-[0_0_12px_rgba(34,211,238,0.9)]" />

//               {/* RIGHT DOT */}
//               <div className="absolute top-1/2 -right-2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-blue-500 shadow-[0_0_12px_rgba(59,130,246,0.9)]" />

//               {/* BOTTOM DOT */}
//               <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-indigo-500 shadow-[0_0_12px_rgba(99,102,241,0.9)]" />

//               {/* LEFT DOT */}
//               <div className="absolute top-1/2 -left-2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-sky-400 shadow-[0_0_12px_rgba(56,189,248,0.9)]" />
//             </div>
//           </motion.div>
//         );
//       })}
//     </motion.div>
//   );
// }