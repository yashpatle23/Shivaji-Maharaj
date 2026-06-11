// // Homepage route
// import { createFileRoute } from "@tanstack/react-router";
// import { Navbar } from "@/components/Navbar";
// import { Hero } from "@/components/Hero";
// import { WhyChoose } from "@/components/WhyChoose";
// import { TrainingSection } from "@/components/TrainingSection";
// import { Brands } from "@/components/Brands";
// import { Achievements } from "@/components/Achievements";
// import { AIChatbot } from "@/components/AIChatbot";
// import { Footer } from "@/components/Footer";

// export const Route = createFileRoute("/")({
//   head: () => ({
//     meta: [
//       { title: "Skylant — AI-Powered Web, Marketing & Training Platform" },
//       {
//         name: "description",
//         content:
//           "Skylant delivers premium web development, digital marketing, AI solutions, and job-ready training, internships & certifications.",
//       },
//       { property: "og:title", content: "Skylant — Build. Market. Learn. Grow." },
//       {
//         property: "og:description",
//         content: "AI-powered IT services and industry-grade training platform.",
//       },
//     ],
//   }),
//   component: Index,
// });

// function Index() {
//   return (
//     <div className="relative">
//       <Navbar />
//       <main>
//         <Hero />
//         <WhyChoose />
//         <TrainingSection />
//         <Brands />
//         <Achievements />
//       </main>
//       <Footer />
//       <AIChatbot />
//     </div>
//   );
// }



import bgImage from "@/assets/web_dev_background.png";

// Homepage route
import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { WhyChoose } from "@/components/WhyChoose";
import { TrainingSection } from "@/components/TrainingSection";
import { Brands } from "@/components/Brands";
import { Achievements } from "@/components/Achievements";
import { AIChatbot } from "@/components/AIChatbot";
import { Footer } from "@/components/Footer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Skylant — AI-Powered Web, Marketing & Training Platform" },
      {
        name: "description",
        content:
          "Skylant delivers premium web development, digital marketing, AI solutions, and job-ready training, internships & certifications.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="relative">
      <Navbar />

      <main>
        <Hero />
        <WhyChoose />
        <TrainingSection />
        <Brands />

        {/* NEW TECH SECTION */}

        <section
  className="relative overflow-hidden py-16 lg:py-20"
  style={{
    backgroundImage: `url(${bgImage})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
  }}
>
  {/* Overlay */}
  <div className="absolute inset-0 bg-[#021B3A]/75"></div>

  {/* Content */}
  <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">

    <span className="inline-block px-4 py-2 rounded-full bg-blue-500/20 border border-blue-400/30 text-blue-200 text-xs md:text-sm font-semibold tracking-wide mb-5">
      SKYLANT DIGITAL SOLUTIONS
    </span>

    <h2 className="text-3xl md:text-5xl font-bold leading-tight text-white mb-6">
      Build Smarter Careers &
      <span className="block text-blue-400">
        Future-Ready Digital Solutions
      </span>
    </h2>

    <p className="max-w-3xl mx-auto text-base md:text-lg leading-8 text-blue-100/90 mb-8">
      Skylant empowers students, startups, and businesses with
      AI-powered technologies, modern web development,
      digital marketing solutions, real-world internships,
      and industry-focused training programs designed for
      the future tech world.
    </p>

    {/* Working Button */}
    <a href="/contact">
      <button className="px-8 py-3 rounded-full bg-blue-500 hover:bg-blue-600 transition-all duration-300 text-white font-semibold text-base shadow-[0_0_25px_rgba(59,130,246,0.4)]">
        Contact Us
      </button>
    </a>

  </div>
</section>

        <Achievements />
      </main>

      <Footer />
      <AIChatbot />
    </div>
  );
}