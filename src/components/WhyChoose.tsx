// // import { motion } from "framer-motion";
// // import { Award, BrainCircuit, Briefcase, GraduationCap, Rocket, ShieldCheck } from "lucide-react";
// // import homeImage from "@/assets/home123.png";

// // const features = [
// //   {
// //     icon: Award,
// //     title: "Industry-Level Expertise",
// //     description: "Curriculum & services built by professionals working on real-world products.",
// //   },
// //   {
// //     icon: BrainCircuit,
// //     title: "AI-Powered Solutions",
// //     description: "Smart automation, intelligent assistants, and ML-driven business workflows.",
// //   },
// //   {
// //     icon: Briefcase,
// //     title: "Real Project Experience",
// //     description: "Work on live client projects from day one — not just theory or tutorials.",
// //   },
// //   {
// //     icon: Rocket,
// //     title: "Job-Oriented Training",
// //     description: "Skills mapped to current hiring demand across web, marketing, and AI roles.",
// //   },
// //   {
// //     icon: GraduationCap,
// //     title: "Internship Opportunities",
// //     description: "Guaranteed internships with mentors who guide your portfolio end to end.",
// //   },
// //   {
// //     icon: ShieldCheck,
// //     title: "Certification Support",
// //     description: "Industry-recognised certificates plus placement assistance after completion.",
// //   },
// // ];

// // export function WhyChoose() {
// //   return (
// //      <section className="relative pt-24 pb-6 lg:pt-32 lg:pb-8">
// //       <div className="max-w-7xl mx-auto px-6 lg:px-8">
// //         <motion.div
// //           initial={{ opacity: 0, y: 20 }}
// //           whileInView={{ opacity: 1, y: 0 }}
// //           viewport={{ once: true }}
// //           className="text-center max-w-2xl mx-auto mb-16"
// //         >
// //           <span className="inline-block px-8 py-2.5 rounded-full glass border border-primary/30 text-base font-semibold tracking-widest uppercase text-primary-glow mb-4">
// //             Why Skylant
// //           </span>
// //           <h2 className="text-4xl md:text-5xl font-bold leading-tight mb-4">
// //             Built for the next generation of <span className="text-gradient-primary">creators & engineers</span>
// //           </h2>
// //           <p className="text-muted-foreground text-lg">
// //             A future-ready learning + delivery platform that scales with your ambition.
// //           </p>
// //         </motion.div>

// //         <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
// //           {features.map((f, i) => {
// //             const fromLeft = i % 2 === 0;
// //             return (
// //               <motion.div
// //                 key={f.title}
// //                 initial={{ opacity: 0, x: fromLeft ? -60 : 60, y: 20 }}
// //                 whileInView={{ opacity: 1, x: 0, y: 0 }}
// //                 viewport={{ once: true, amount: 0.2 }}
// //                 transition={{ delay: i * 0.08, duration: 0.6, type: "spring", damping: 18 }}
// //                 whileHover={{ y: -8, scale: 1.02 }}
// //                 className="group relative p-7 rounded-2xl bg-white border border-primary/10 shadow-card hover:shadow-elevated hover:border-primary/40 transition-all duration-300 overflow-hidden"
// //               >
// //                 {/* Animated gradient sheen on hover */}
// //                 <span className="pointer-events-none absolute -inset-px opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-[conic-gradient(from_0deg_at_50%_50%,oklch(0.68_0.20_255/0.10),oklch(0.92_0.08_165/0.10),oklch(0.46_0.25_264/0.10),oklch(0.68_0.20_255/0.10))] animate-spin-slow" />
// //                 <span className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-primary/[0.07] via-transparent to-[oklch(0.92_0.08_165)]/[0.10]" />
// //                 {/* Top accent bar */}
// //                 <span className="pointer-events-none absolute top-0 left-6 right-6 h-0.5 rounded-b-full bg-gradient-aurora opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
// //                 {/* Corner glow */}
// //                 <span className="pointer-events-none absolute -top-10 -right-10 w-32 h-32 rounded-full bg-gradient-aurora opacity-0 group-hover:opacity-20 blur-2xl transition-opacity duration-500" />

// //                 <div className="relative w-14 h-14 rounded-2xl bg-gradient-to-br from-primary/15 to-primary/5 border border-primary/20 flex items-center justify-center text-primary mb-5 group-hover:scale-110 group-hover:rotate-[-6deg] group-hover:bg-gradient-aurora group-hover:text-white group-hover:border-transparent transition-all duration-500 shadow-glow-sm">
// //                   <f.icon className="w-7 h-7 transition-transform duration-500 group-hover:scale-110" />
// //                   <span className="absolute inset-0 rounded-2xl ring-2 ring-primary/0 group-hover:ring-primary/40 group-hover:animate-ping-slow" />
// //                 </div>
// //                 <h3 className="relative font-display font-bold text-lg mb-2 text-foreground group-hover:text-primary transition-colors duration-300">{f.title}</h3>
// //                 <p className="relative text-muted-foreground text-sm leading-relaxed">{f.description}</p>
// //               </motion.div>
// //             );
// //           })}
// //         </div>
// //       </div>
// //     </section>
// //   );
// // }


// import { motion } from "framer-motion";
// // import homeImage from "@/assets/HOME15.jpeg";
// import home21 from "@/assets/home21.jpeg";

// import {
//   Award,
//   BrainCircuit,
//   Briefcase,
//   Rocket,
//   GraduationCap,
//   ShieldCheck,
// } from "lucide-react";

// export function WhyChoose() {
//   return (
//     <section className="relative pt-24 pb-6 lg:pt-32 lg:pb-8">
//       <div className="max-w-7xl mx-auto px-6 lg:px-8">

//         {/* Heading Section */}
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           className="text-center max-w-2xl mx-auto mb-16"
//         >
//           <span className="inline-block px-8 py-2.5 rounded-full glass border border-primary/30 text-base font-semibold tracking-widest uppercase text-primary-glow mb-4">
//             Why Skylant
//           </span>

//           <h2 className="text-4xl md:text-5xl font-bold leading-tight mb-4">
//             Built for the next generation of{" "}
//             <span className="text-gradient-primary">
//               creators & engineers
//             </span>
//           </h2>

//           <p className="text-muted-foreground text-lg">
//             A future-ready learning + delivery platform that scales with your ambition.
//           </p>
//         </motion.div>
//         <section className="relative w-full overflow-hidden rounded-[30px]">

//   {/* BACKGROUND IMAGE */}
//   <div className="relative h-[650px] md:h-[720px] lg:h-[780px] w-full">

//     <img
//       src={home21}
//       alt="Skylant Advantage"
//       className="absolute inset-0 w-full h-full object-cover"
//     />

//     {/* WHITE OVERLAY */}
//     <div className="absolute inset-0 bg-white/60"></div>

//     {/* CONTENT */}
//     <div className="relative z-10 h-full flex items-center">
//       <div className="max-w-7xl mx-auto w-full px-5 sm:px-8 lg:px-12">

//         <motion.div
//           initial={{ opacity: 0, x: -40 }}
//           whileInView={{ opacity: 1, x: 0 }}
//           transition={{ duration: 0.7 }}
//           viewport={{ once: true }}
//           className="max-w-[620px]"
//         >

//           {/* TOP TAG */}
//           <div className="inline-flex items-center bg-blue-600 text-white px-6 py-2 rounded-full text-sm md:text-base font-semibold tracking-wide mb-6 shadow-lg">
//             THE SKYLANT ADVANTAGE
//           </div>

//           {/* HEADING */}
//           <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight text-[#06132d]">
//             Empowering Skills.
//             <br />
//             Delivering Impact.
//             <br />
//             <span className="text-blue-600">
//               Building Futures.
//             </span>
//           </h2>

//           {/* BLUE LINE */}
//           <div className="w-28 h-1.5 bg-blue-600 rounded-full mt-6 mb-10"></div>

//           {/* FEATURES */}
//           <div className="space-y-5">

//             <div className="flex items-center gap-5">
//               <div className="min-w-[68px] h-[68px] bg-blue-600 rounded-2xl flex items-center justify-center shadow-xl">
//                 <Award className="w-8 h-8 text-white" />
//               </div>

//               <h3 className="text-xl sm:text-2xl font-semibold text-[#06132d]">
//                 Industry-Level Expertise
//               </h3>
//             </div>

//             <div className="flex items-center gap-5">
//               <div className="min-w-[68px] h-[68px] bg-blue-600 rounded-2xl flex items-center justify-center shadow-xl">
//                 <BrainCircuit className="w-8 h-8 text-white" />
//               </div>

//               <h3 className="text-xl sm:text-2xl font-semibold text-[#06132d]">
//                 AI-Powered Solutions
//               </h3>
//             </div>

//             <div className="flex items-center gap-5">
//               <div className="min-w-[68px] h-[68px] bg-blue-600 rounded-2xl flex items-center justify-center shadow-xl">
//                 <Briefcase className="w-8 h-8 text-white" />
//               </div>

//               <h3 className="text-xl sm:text-2xl font-semibold text-[#06132d]">
//                 Real Project Experience
//               </h3>
//             </div>

//             <div className="flex items-center gap-5">
//               <div className="min-w-[68px] h-[68px] bg-blue-600 rounded-2xl flex items-center justify-center shadow-xl">
//                 <Rocket className="w-8 h-8 text-white" />
//               </div>

//               <h3 className="text-xl sm:text-2xl font-semibold text-[#06132d]">
//                 Job-Oriented Training
//               </h3>
//             </div>

//             <div className="flex items-center gap-5">
//               <div className="min-w-[68px] h-[68px] bg-blue-600 rounded-2xl flex items-center justify-center shadow-xl">
//                 <GraduationCap className="w-8 h-8 text-white" />
//               </div>

//               <h3 className="text-xl sm:text-2xl font-semibold text-[#06132d]">
//                 Internship Opportunities
//               </h3>
//             </div>

//             <div className="flex items-center gap-5">
//               <div className="min-w-[68px] h-[68px] bg-blue-600 rounded-2xl flex items-center justify-center shadow-xl">
//                 <ShieldCheck className="w-8 h-8 text-white" />
//               </div>

//               <h3 className="text-xl sm:text-2xl font-semibold text-[#06132d]">
//                 Certification Support
//               </h3>
//             </div>

//           </div>
//         </motion.div>

//       </div>
//     </div>
//   </div>
// </section>

//         {/* IMAGE SECTION (replaces cards) */}
//         {/* <motion.div
//           initial={{ opacity: 0, y: 30 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           className="flex justify-center"
//         >
//           <img
//             src={homeImage}
//             alt="Why Skylant"
//             className="w-full max-w-5xl h-auto object-contain rounded-2xl shadow-lg"
//           />
//         </motion.div> */}
// {/* <motion.div
//   initial={{ opacity: 0, y: 30 }}
//   whileInView={{ opacity: 1, y: 0 }}
//   viewport={{ once: true }}
//   className="w-screen relative left-1/2 right-1/2 -ml-[50vw] -mr-[50vw] bg-white"
// >
//   <img
//     src={homeImage}
//     alt="Why Skylant"
//     className="
//       w-full
//       h-auto
//       block
//     "
//   />
// </motion.div>

//       </div>
//     </section>
//   );
// } */}


// // import { motion } from "framer-motion";
// // import homeImage from "@/assets/grow.png";

// // import {
// //   Award,
// //   BrainCircuit,
// //   Briefcase,
// //   Rocket,
// //   GraduationCap,
// //   ShieldCheck,
// // } from "lucide-react";

// // export function WhyChoose() {

// //   const features = [
// //     { icon: Award, title: "Industry-Level Expertise" },
// //     { icon: BrainCircuit, title: "AI-Powered Solutions" },
// //     { icon: Briefcase, title: "Real Project Experience" },
// //     { icon: Rocket, title: "Job-Oriented Training" },
// //     { icon: GraduationCap, title: "Internship Opportunities" },
// //     { icon: ShieldCheck, title: "Certification Support" },
// //   ];

// //   return (
// //     <section className="relative pt-24 pb-10">
// //       <div className="max-w-7xl mx-auto px-6 lg:px-8">

// //  <motion.div
// //           initial={{ opacity: 0, y: 20 }}
// //           whileInView={{ opacity: 1, y: 0 }}
// //           viewport={{ once: true }}
// //           className="text-center max-w-2xl mx-auto mb-16"
// //         >
// //           <span className="inline-block px-8 py-2.5 rounded-full glass border border-primary/30 text-base font-semibold tracking-widest uppercase text-primary-glow mb-4">
// //             Why Skylant
// //           </span>

// //           <h2 className="text-4xl md:text-5xl font-bold leading-tight mb-4">
// //             Built for the next generation of{" "}
// //             <span className="text-gradient-primary">
// //               creators & engineers
// //             </span>
// //           </h2>

// //           <p className="text-muted-foreground text-lg">
// //             A future-ready learning + delivery platform that scales with your ambition.
// //           </p>
// //         </motion.div>
// // {/* MAIN SECTION (ALWAYS SIDE BY SIDE) */}
// // <div className="grid grid-cols-2 gap-10 items-center min-h-[70vh]">

// //   {/* LEFT SIDE CONTENT */}
// //   <motion.div
// //     initial={{ opacity: 0, x: -40 }}
// //     whileInView={{ opacity: 1, x: 0 }}
// //     viewport={{ once: true }}
// //     className="flex flex-col justify-center"
// //   >

// //     {/* TAG */}
// //     <span className="inline-block px-6 py-2 rounded-full bg-blue-600 text-white text-sm font-semibold mb-4 w-fit">
// //       THE SKYLANT ADVANTAGE
// //     </span>

// //     {/* HEADING */}
// //     {/* <h2 className="text-3xl lg:text-4xl font-bold leading-snug mb-6">
// //       Empowering Skill. Delivering Impact.{" "}
// //       <span className="text-blue-600">
// //         Building Futures
// //       </span>
// //     </h2> */}

// //     {/* FEATURES */}
// //     <div className="space-y-5">
// //       {features.map((item, i) => {
// //         const Icon = item.icon;

// //         return (
// //           <div key={i} className="flex items-center gap-3">

// //             <div className="w-9 h-9 lg:w-10 lg:h-10 bg-blue-600 rounded-lg flex items-center justify-center">
// //               <Icon className="text-white w-5 h-5" />
// //             </div>

// //             <p className="font-medium text-gray-800 text-sm lg:text-base">
// //               {item.title}
// //             </p>

// //           </div>
// //         );
// //       })}
// //     </div>

// //   </motion.div>

// //   {/* RIGHT SIDE IMAGE */}
// //   <motion.div
// //     initial={{ opacity: 0, x: 40 }}
// //     whileInView={{ opacity: 1, x: 0 }}
// //     viewport={{ once: true }}
// //     className="flex items-center justify-center"
// //   >
// //     <img
// //       src={homeImage}
// //       alt="Why Skylant"
// //       className="w-full max-w-md lg:max-w-lg rounded-2xl shadow-lg object-cover"
// //     />
// //   </motion.div>

// // </div>
// //       </div>
// //     </section>
// //   );
// // }

import { motion } from "framer-motion";
import home21 from "@/assets/home21.jpeg";

import {
  Award,
  BrainCircuit,
  Briefcase,
  Rocket,
  GraduationCap,
  ShieldCheck,
} from "lucide-react";

export function WhyChoose() {
  return (
    <section className="relative pt-14 pb-6 lg:pt-16 lg:pb-8 overflow-hidden">

      {/* TOP HEADING */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-10"
        >
          <span className="inline-block px-7 py-2 rounded-full glass border border-primary/30 text-sm font-semibold tracking-widest uppercase text-primary-glow mb-4">
            Why Skylant
          </span>

          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight mb-4">
            Built for the next generation of{" "}
            <span className="text-gradient-primary">
              creators & engineers
            </span>
          </h2>

          <p className="text-muted-foreground text-base md:text-lg">
            A future-ready learning + delivery platform that scales with your ambition.
          </p>
        </motion.div>
      </div>

      {/* FULL WIDTH IMAGE SECTION */}
      <section className="relative w-full overflow-hidden">

        {/* IMAGE CONTAINER */}
        <div className="relative w-full min-h-[520px] md:min-h-[560px] lg:min-h-[600px]">

          {/* IMAGE */}
          <img
            src={home21}
            alt="Skylant Advantage"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />

          {/* LIGHT DARK OVERLAY */}
          <div className="absolute inset-0 bg-black/15"></div>

          {/* CONTENT */}
          <div className="relative z-10 w-full h-full flex items-center py-10 md:py-12">

            <div className="w-full px-4 sm:px-8 lg:px-16">

              <motion.div
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7 }}
                viewport={{ once: true }}
                className="
                  w-full
                  max-w-[560px]
                  bg-white/80
                  backdrop-blur-sm
                  rounded-[28px]
                  p-5
                  sm:p-6
                  lg:p-8
                  shadow-2xl
                  border border-white/40
                "
              >

                {/* TAG */}
                <div className="inline-flex items-center bg-blue-600 text-white px-4 py-2 rounded-full text-[11px] md:text-xs font-semibold tracking-wide mb-5 shadow-lg">
                  THE SKYLANT ADVANTAGE
                </div>

                {/* HEADING */}
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold leading-tight text-[#06132d]">
                  Empowering Skills.
                  <br />
                  Delivering Impact.
                  <br />
                  <span className="text-blue-600">
                    Building Futures.
                  </span>
                </h2>

                {/* LINE */}
                <div className="w-20 h-1 bg-blue-600 rounded-full mt-4 mb-6"></div>

                {/* FEATURES */}
                <div className="space-y-4">

                  {/* ITEM */}
                  <div className="flex items-center gap-4">
                    <div className="min-w-[50px] h-[50px] bg-blue-600 rounded-xl flex items-center justify-center shadow-lg">
                      <Award className="w-5 h-5 text-white" />
                    </div>

                    <h3 className="text-base md:text-lg font-semibold text-[#06132d]">
                      Industry-Level Expertise
                    </h3>
                  </div>

                  {/* ITEM */}
                  <div className="flex items-center gap-4">
                    <div className="min-w-[50px] h-[50px] bg-blue-600 rounded-xl flex items-center justify-center shadow-lg">
                      <BrainCircuit className="w-5 h-5 text-white" />
                    </div>

                    <h3 className="text-base md:text-lg font-semibold text-[#06132d]">
                      AI-Powered Solutions
                    </h3>
                  </div>

                  {/* ITEM */}
                  <div className="flex items-center gap-4">
                    <div className="min-w-[50px] h-[50px] bg-blue-600 rounded-xl flex items-center justify-center shadow-lg">
                      <Briefcase className="w-5 h-5 text-white" />
                    </div>

                    <h3 className="text-base md:text-lg font-semibold text-[#06132d]">
                      Real Project Experience
                    </h3>
                  </div>

                  {/* ITEM */}
                  <div className="flex items-center gap-4">
                    <div className="min-w-[50px] h-[50px] bg-blue-600 rounded-xl flex items-center justify-center shadow-lg">
                      <Rocket className="w-5 h-5 text-white" />
                    </div>

                    <h3 className="text-base md:text-lg font-semibold text-[#06132d]">
                      Job-Oriented Training
                    </h3>
                  </div>

                  {/* ITEM */}
                  <div className="flex items-center gap-4">
                    <div className="min-w-[50px] h-[50px] bg-blue-600 rounded-xl flex items-center justify-center shadow-lg">
                      <GraduationCap className="w-5 h-5 text-white" />
                    </div>

                    <h3 className="text-base md:text-lg font-semibold text-[#06132d]">
                      Internship Opportunities
                    </h3>
                  </div>

                  {/* ITEM */}
                  <div className="flex items-center gap-4">
                    <div className="min-w-[50px] h-[50px] bg-blue-600 rounded-xl flex items-center justify-center shadow-lg">
                      <ShieldCheck className="w-5 h-5 text-white" />
                    </div>

                    <h3 className="text-base md:text-lg font-semibold text-[#06132d]">
                      Certification Support
                    </h3>
                  </div>

                </div>
              </motion.div>

            </div>
          </div>
        </div>
      </section>
    </section>
  );
}