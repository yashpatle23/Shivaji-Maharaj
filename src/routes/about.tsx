import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { AIChatbot } from "@/components/AIChatbot";
// import { Eye, Target, BrainCircuit, Sparkles, ArrowRight, Rocket, Users, Award } from "lucide-react";
import { Eye, Target, BrainCircuit, Sparkles, ArrowRight, Rocket, Users, Award, MapPin, GraduationCap, Building2, BookOpen, Quote } from "lucide-react";
import { HeroBg } from "@/components/HeroBg";
import aboutBanner from "@/assets/about-banner.jpg";
// import { ImageStrip } from "@/components/ImageStrip";
import aboutImage from "@/assets/about1.jpg";
import leaderImg from "@/assets/leader.png";
import catAboutImg from "@/assets/CAT12.png";

// const aboutStripImages = [
//   "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=900&q=80",
//   "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=900&q=80",
//   "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=900&q=80",
//   "https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=900&q=80",
//   "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=900&q=80",
//   "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=900&q=80",
// ];

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Skylant" },
      { name: "description", content: "Skylant blends AI, digital growth, and education to power the next generation of creators." },
      { property: "og:title", content: "About — Skylant" },
      { property: "og:description", content: "Our mission, vision, and commitment to AI-powered growth." },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <div>
      <Navbar />
<section className="relative  w-full overflow-hidden -mt-2">
  
  <img
    src={aboutImage}
    alt="About Skylant"className="w-full h-[260px] sm:h-[320px] md:h-[500px] object-cover block"
  />

  {/* Text overlay (same as before) */}
  <div className="absolute inset-0 flex items-center justify-center">
   <div className="w-full text-center -translate-y-2 md:-translate-y-6 lg:-translate-y-10">
 <h1 className="text-white text-4xl md:text-6xl font-bold leading-tight mb-8 md:mb-12 translate-y-2 md:translate-y-4">
  About Us
</h1>

<p className="text-white/80 text-base md:text-lg">
  Skylant Tech Solutions
</p>
    </div>
  </div>

</section>

      <main>
      <section className="relative pt-0 pb-12 overflow-hidden -mt-8">
          <HeroBg />

          <div className="relative z-10 max-w-6xl mx-auto px-6 lg:px-8">
            {/* Banner image between navbar and content */}
            {/* <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="relative mb-10 rounded-3xl overflow-hidden border border-primary/20 shadow-elevated aspect-[16/6]"
            >
              <img
                src={aboutBanner}
                alt="Skylant learners and mentors collaborating with AI"
                className="w-full h-full object-cover"
                width={1920}
                height={720}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
            </motion.div> */}

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="text-center max-w-3xl mx-auto"
            >
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-base font-semibold tracking-widest uppercase text-primary mb-5">
                <Sparkles className="w-3.5 h-3.5" /> About Skylant
              </span>
              <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
                We're building the future of <span className="text-gradient-primary">AI-powered work & learning</span>
              </h1>
              <p className="text-lg text-muted-foreground">
                Skylant is a hybrid of an industry-grade IT studio and a world-class learning platform.
                We deliver real services to brands and craft real careers for students — powered by AI at every step.
              </p>
            </motion.div>
          </div>
        </section>

        <section className="py-14">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 grid md:grid-cols-3 gap-6">
{[
  { icon: Eye, title: "Vision", body: "An open, AI-powered ecosystem where talent meets opportunity without barriers." },
  { icon: Target, title: "Mission", body: "Equip every learner with industry skills, real projects, and meaningful careers." },
  { icon: BrainCircuit, title: "Focus", body: "Combining AI, digital growth, and education to shape future-ready professionals." },
].map((p, i) => {
  const fromLeft = i % 2 === 0;

  return (
    <motion.div
      key={p.title}
      initial={{ opacity: 0, x: fromLeft ? -60 : 60, y: 20 }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ delay: i * 0.08, duration: 0.6, type: "spring", damping: 18 }}
      whileHover={{ y: -12, scale: 1.04 }}
      className="group relative p-8 rounded-3xl overflow-hidden
      bg-gradient-to-br from-white via-blue-50/40 to-blue-100/30
      border border-blue-200/40
      shadow-md hover:shadow-2xl
      transition-all duration-300"
    >

      {/* glowing moving background blobs */}
      <div className="absolute -top-10 -right-10 w-44 h-44 bg-blue-400/10 rounded-full blur-3xl animate-pulse" />
      <div className="absolute -bottom-10 -left-10 w-44 h-44 bg-cyan-400/10 rounded-full blur-3xl animate-pulse" />

      {/* animated gradient border */}
      <div className="absolute inset-0 rounded-3xl p-[1px] 
        bg-gradient-to-r from-blue-400 via-cyan-300 to-blue-500 
        opacity-40 group-hover:opacity-80 transition">
        <div className="w-full h-full rounded-3xl bg-white/80 backdrop-blur-xl" />
      </div>

      {/* content wrapper */}
      <div className="relative z-10">

        {/* ICON */}
        <div className="relative w-16 h-16 mb-6 rounded-2xl 
        bg-gradient-to-br from-blue-500 to-blue-700 
        flex items-center justify-center text-white 
        shadow-lg group-hover:scale-110 group-hover:rotate-[-6deg] transition">

          {/* glow dot */}
          <div className="absolute w-20 h-20 bg-blue-400/30 blur-xl rounded-full opacity-0 group-hover:opacity-100 transition" />

          <p.icon className="w-7 h-7" />
        </div>

        {/* TITLE */}
        <h3 className="text-2xl font-bold mb-3 text-gray-900 group-hover:text-blue-600 transition">
          {p.title}
        </h3>

        {/* TEXT */}
        <p className="text-gray-600 leading-relaxed">
          {p.body}
        </p>

        {/* bottom animated line */}
        <div className="absolute bottom-0 left-0 w-full h-[2px] bg-blue-100 overflow-hidden">
          <div className="h-full w-0 group-hover:w-full bg-gradient-to-r from-blue-500 to-cyan-400 transition-all duration-500" />
        </div>

        {/* corner glow dot */}
        <div className="absolute top-4 right-4 w-2 h-2 rounded-full bg-blue-500/40" />

      </div>
    </motion.div>
  );
})}
            {/* {[
              { icon: Eye, title: "Vision", body: "An open, AI-powered ecosystem where talent meets opportunity without barriers." },
              { icon: Target, title: "Mission", body: "Equip every learner with industry skills, real projects, and meaningful careers." },
              { icon: BrainCircuit, title: "Focus", body: "Combining AI, digital growth, and education to shape future-ready professionals." },
            ].map((p, i) => {
              const fromLeft = i % 2 === 0;
              return (
                <motion.div
                  key={p.title}
                  initial={{ opacity: 0, x: fromLeft ? -60 : 60, y: 20 }}
                  whileInView={{ opacity: 1, x: 0, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ delay: i * 0.08, duration: 0.6, type: "spring", damping: 18 }}
                  whileHover={{ y: -8, scale: 1.02 }}
                  className="group relative p-8 rounded-3xl bg-white border border-primary/15 shadow-card hover:shadow-elevated hover:border-primary/40 transition-all duration-300 overflow-hidden"
                >
                  <span className="pointer-events-none absolute -inset-px opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-[conic-gradient(from_0deg_at_50%_50%,oklch(0.68_0.20_255/0.10),oklch(0.92_0.08_165/0.10),oklch(0.46_0.25_264/0.10),oklch(0.68_0.20_255/0.10))] animate-spin-slow" />
                  <span className="pointer-events-none absolute top-0 left-6 right-6 h-0.5 rounded-b-full bg-gradient-aurora opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <span className="pointer-events-none absolute -top-10 -right-10 w-32 h-32 rounded-full bg-gradient-aurora opacity-0 group-hover:opacity-20 blur-2xl transition-opacity duration-500" />
                  <div className="relative w-14 h-14 rounded-2xl bg-gradient-to-br from-primary/15 to-primary/5 border border-primary/20 flex items-center justify-center text-primary mb-5 group-hover:scale-110 group-hover:rotate-[-6deg] group-hover:bg-gradient-aurora group-hover:text-white group-hover:border-transparent transition-all duration-500 shadow-glow-sm">
                    <p.icon className="w-7 h-7" />
                  </div>
                  <h3 className="relative font-display font-bold text-2xl mb-2 group-hover:text-primary transition-colors">{p.title}</h3>
                  <p className="relative text-base text-muted-foreground leading-relaxed">{p.body}</p>
                </motion.div>
              );
            })} */}
          </div>
        </section>

        {/* <ImageStrip images={aboutStripImages} /> */}
        <section className="py-20 relative">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center max-w-3xl mx-auto mb-14"
            >
              <span className="inline-block px-4 py-1.5 rounded-full bg-red-50 border border-red-300 text-base font-semibold tracking-widest uppercase text-red-600 mb-4">
                CAT India · Annual Meet 2026
              </span>
              <h2 className="text-4xl md:text-5xl font-bold leading-tight mb-4">
                New Initiatives — <span className="bg-gradient-to-r from-red-600 to-red-500 bg-clip-text text-transparent">More Courses. More Growth.</span>
              </h2>
              <p className="text-muted-foreground text-lg">
                In partnership with Center For Advanced Technologies (CAT India), Pune — a fresh wave of
                industry-aligned courses, workshops, and internship-driven programs for 2026.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { icon: Rocket, title: "Online Courses", body: "2–3 month focused tracks across in-demand skills, fees ₹5,000–30,000.", tag: "New Course" },
                { icon: Award, title: "Certified Expert in Accounting & Taxation", body: "12-month program: Tally, GST, Payroll, Advance Excel, OJT and live internship (₹5–7K/pm stipend).", tag: "Flagship" },
                { icon: Sparkles, title: "Diploma in Smart Office Executive", body: "6-month combo: MS-Office, Excel, Tally, social media & internet for office use. Eligibility: 10th pass.", tag: "Combo" },
                { icon: BrainCircuit, title: "Tally Professional (New Version)", body: "6-month deep-dive: Accounting & Taxation, Payroll and Inventory with certification.", tag: "Updated" },
                { icon: Users, title: "College & School Tie-Ups", body: "NEP 2020 + NAAC aligned skill workshops and structured internships, on-campus delivery.", tag: "Workshops" },
                { icon: Target, title: "AI for All — Social Initiative", body: "Workshop on practical AI literacy & cyber-safety in Marathi, Hindi, English. Just ₹750 with certificate.", tag: "Initiative" },
              ].map((p, i) => {
                const fromLeft = i % 2 === 0;
                return (
                  <motion.div
                    key={p.title}
                    initial={{ opacity: 0, x: fromLeft ? -60 : 60, y: 20 }}
                    whileInView={{ opacity: 1, x: 0, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ delay: i * 0.07, duration: 0.6, type: "spring", damping: 18 }}
                    whileHover={{ y: -8, scale: 1.02 }}
                    className="group relative p-7 rounded-2xl bg-white border border-red-200 shadow-card hover:shadow-elevated hover:border-red-400 transition-all duration-300 overflow-hidden"
                  >
                    <span className="pointer-events-none absolute -inset-px opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-[conic-gradient(from_0deg_at_50%_50%,oklch(0.65_0.22_25/0.12),oklch(0.85_0.15_40/0.10),oklch(0.55_0.24_20/0.12),oklch(0.65_0.22_25/0.12))] animate-spin-slow" />
                    <span className="pointer-events-none absolute top-0 left-6 right-6 h-0.5 rounded-b-full bg-gradient-to-r from-red-500 to-red-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <span className="pointer-events-none absolute -top-10 -right-10 w-32 h-32 rounded-full bg-gradient-to-br from-red-500 to-red-700 opacity-0 group-hover:opacity-20 blur-2xl transition-opacity duration-500" />
                    <div className="relative flex items-start justify-between mb-4">
                      <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-red-100 to-red-50 border border-red-200 flex items-center justify-center text-red-600 group-hover:scale-110 group-hover:rotate-[-6deg] group-hover:bg-gradient-to-br group-hover:from-red-600 group-hover:to-red-700 group-hover:text-white group-hover:border-transparent transition-all duration-500 shadow-glow-sm">
                        <p.icon className="w-7 h-7" />
                      </div>
                      <span className="text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full bg-red-50 text-red-600 border border-red-200">{p.tag}</span>
                    </div>
                    <h3 className="relative font-display font-bold text-lg mb-2 group-hover:text-red-600 transition-colors">{p.title}</h3>
                    <p className="relative text-base text-muted-foreground leading-relaxed">{p.body}</p>
                  </motion.div>
                );
              })}
            </div>

            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="mt-10 text-center text-sm text-muted-foreground italic"
            >
              "Think Positive · Act Smart · Achieve Big" — CAT India Vision 2026
            </motion.p>
          </div>
        </section>

        {/* About CAT India */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="rounded-3xl overflow-hidden border border-primary/20 shadow-glow-sm hover-lift">
                <img
                  src={catAboutImg}
                  alt="CAT India students — 25 years of IT education experience"
                  className="w-full h-auto object-cover"
                  loading="lazy"
                />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-red-500/10 border border-red-500/30 text-xs font-semibold tracking-widest uppercase text-red-600 mb-5">
                <MapPin className="w-3.5 h-3.5" /> Pune · Maharashtra · India
              </span>
              <h2 className="text-4xl md:text-5xl font-bold leading-tight mb-3">About <span className="text-red-600">CAT India</span></h2>
              <p className="text-lg text-muted-foreground mb-5">A trusted name in IT & computer education</p>
              <p className="text-foreground/85 leading-relaxed mb-4">
                CAT India is committed to making quality IT education accessible and practical. Our curriculum blends
                strong fundamentals with hands-on training so that learners gain real confidence to work in offices,
                labs, design studios and classrooms.
              </p>
              <p className="text-foreground/85 leading-relaxed mb-4">
                <span className="font-semibold text-foreground">Inclusive learning:</span> Whether you are from arts,
                commerce, science or non-IT background — our programs are designed to start from your level and grow with you.
              </p>
              <p className="text-foreground/85 leading-relaxed mb-6">
                <span className="font-semibold text-foreground">Industry connection:</span> We focus on skills that employers
                value — from MS-Office, Tally and programming to graphics, animation and hardware.
              </p>
              <Link to="/contact" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-red-600 hover:bg-red-700 text-white font-semibold shadow-lg shadow-red-500/30 transition-smooth hover:scale-105">
                Learn More About Us <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>
          </div>
        </section>

        {/* Reach & Impact */}
        {/* <section className="py-20">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center max-w-2xl mx-auto mb-14"
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-4">
                Our <span className="text-gradient-primary">Reach & Impact</span>
              </h2>
              <p className="text-muted-foreground">
                Over the last two decades, CAT India has grown into a strong partner network, touching thousands of
                lives through technology education.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-6">
              {[
                { icon: BookOpen, value: "135+", label: "Industry-relevant courses in IT, design, accounts, hardware and more." },
                { icon: Building2, value: "500+", label: "Training centers and academic partners across regions." },
                { icon: Users, value: "10,00,000+", label: "Learners trained and certified through CAT India programs." },
              ].map((s, i) => (
                <motion.div
                  key={s.value}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="relative p-6 rounded-3xl bg-gradient-to-br from-red-600 to-red-700 text-white text-center shadow-xl hover-lift overflow-hidden"
                >
                  <div className="absolute -top-10 -right-10 w-40 h-40 bg-primary-glow/20 rounded-full blur-3xl" />
                  <s.icon className="relative w-10 h-10 mx-auto mb-4 opacity-90" />
                  <div className="relative text-5xl font-display font-bold mb-3">{s.value}</div>
                  <p className="relative text-sm opacity-90 leading-relaxed">{s.label}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section> */}

{/* Reach & Impact */}
<section className="py-16">
  <div className="max-w-7xl mx-auto px-6 lg:px-8">
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="text-center max-w-2xl mx-auto mb-12"
    >
      <h2 className="text-3xl md:text-4xl font-bold mb-3">
        Our <span className="text-red-600">Reach & Impact</span>
      </h2>

      <p className="text-muted-foreground text-sm md:text-base">
        Over the last two decades, CAT India has grown into a strong partner
        network, touching thousands of lives through technology education.
      </p>
    </motion.div>

    <div className="grid md:grid-cols-3 gap-5 max-w-5xl mx-auto">
      {[
        {
          icon: BookOpen,
          value: "135+",
          label:
            "Industry-relevant courses in IT, design, accounts, hardware and more.",
        },
        {
          icon: Building2,
          value: "500+",
          label:
            "Training centers and academic partners across regions.",
        },
        {
          icon: Users,
          value: "10,00,000+",
          label:
            "Learners trained and certified through CAT India programs.",
        },
      ].map((s, i) => (
        <motion.div
          key={s.value}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.1 }}
          whileHover={{ y: -6, scale: 1.02 }}
          className="relative p-6 rounded-2xl bg-gradient-to-br from-red-600 to-red-700 text-white text-center shadow-xl overflow-hidden"
        >
          <div className="absolute -top-10 -right-10 w-28 h-28 bg-white/10 rounded-full blur-2xl" />

          <s.icon className="relative w-8 h-8 mx-auto mb-3 opacity-95" />

          <div className="relative text-4xl md:text-5xl font-bold mb-2">
            {s.value}
          </div>

          <p className="relative text-sm leading-relaxed text-white/90">
            {s.label}
          </p>
        </motion.div>
      ))}
    </div>
  </div>
</section>
        {/* Leadership */}
        {/* <section className="py-20">
          <div className="max-w-5xl mx-auto px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-4">Leadership</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                CAT India is led by passionate educationists who believe in technology as a tool for transformation.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="grid md:grid-cols-[260px,1fr] gap-10 items-center p-8 md:p-12 rounded-3xl glass border border-primary/20"
            >
              <div className="flex flex-col items-center text-center">
                <div className="w-44 h-44 rounded-full overflow-hidden shadow-glow-sm ring-4 ring-primary/20">
                  <img
                    src={leaderImg}
                    alt="Mr. Avinash Wadkar — Founder & Director, CAT India"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="mt-5 font-bold text-lg">Mr. Avinash Wadkar</div>
                <div className="text-sm text-red-600 font-semibold">
                  Founder & Director, CAT India
                </div>
              </div>
              <div>
              <Quote className="w-8 h-8 text-red-600 mb-4" />
                <p className="text-foreground/85 leading-relaxed mb-4">
                  With over two decades of experience in IT education and skill development, Mr. Avinash Wadkar has been
                  instrumental in building CAT India's strong network of centers and industry-linked programs. His focus
                  has always been on keeping courses practical, affordable and aligned with the latest trends in technology.
                </p>
                <p className="text-foreground/85 leading-relaxed">
                  Under his leadership, CAT India has enabled thousands of learners to build careers in programming,
                  accounts, design, hardware, teaching and more — while also supporting training centers with curriculum,
                  exams and guidance.
                </p>
              </div>
            </motion.div>
          </div>
        </section>

        <section className="py-20">
          <div className="max-w-5xl mx-auto px-6 lg:px-8">
            <div className="relative p-10 lg:p-16 rounded-3xl glass-strong border border-primary/30 text-center overflow-hidden">
              <div className="absolute inset-0 bg-gradient-mesh opacity-50" />
              <div className="relative">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">
                  Join our <span className="text-gradient-primary">growing community</span>
                </h2>
                <Link to="/contact" className="mt-2 inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-gradient-primary text-primary-foreground font-semibold shadow-glow-sm hover:shadow-glow transition-smooth hover:scale-105">
                  Get in touch <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </section> */}
{/* Leadership */}
<section className="py-20 bg-gradient-to-b from-white via-red-50 to-white">
  <div className="max-w-6xl mx-auto px-6 lg:px-8">

    {/* Heading */}
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="text-center mb-12"
    ><h2 className="text-4xl md:text-5xl font-bold mb-4 text-red-600">
  Leadership
</h2>

      <p className="text-muted-foreground max-w-2xl mx-auto">
  <span className="text-red-600 font-semibold">CAT India</span> is led by passionate educationists who believe in
  technology as a tool for transformation.
</p>
    </motion.div>

    {/* Main Card */}
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
     className="flex flex-col md:flex-row items-center md:items-start gap-14 
bg-gradient-to-r from-white via-red-50 to-red-100 
border border-red-200 rounded-3xl p-8 md:p-12 shadow-xl"
    >

      {/* LEFT SIDE CONTENT */}
      <div className="flex-1">

        <Quote className="w-8 h-8 text-red-600 mb-4" />

        <p className="text-gray-700 leading-relaxed mb-5 text-lg">
          With over two decades of experience in IT education and skill
          development, Mr. Avinash Wadkar has been instrumental in
          building CAT India’s strong network of centers and
          industry-linked programs. His focus has always been on keeping
          courses practical, affordable and aligned with the latest
          trends in technology.
        </p>

        <p className="text-gray-700 leading-relaxed text-lg">
          Under his leadership, CAT India has enabled thousands of
          learners to build careers in programming, accounts, design,
          hardware, teaching and more — while also supporting training
          centers with curriculum, exams and guidance.
        </p>

      </div>

      {/* RIGHT SIDE IMAGE */}
      <div className="flex flex-col items-center text-center min-w-[240px]">

        <div className="w-40 h-40 rounded-full overflow-hidden ring-4 ring-red-500/20 shadow-lg">
          <img
            src={leaderImg}
            alt="Mr. Avinash Wadkar"
            className="w-full h-full object-cover"
          />
        </div>

        <h3 className="mt-5 text-2xl font-bold text-gray-900">
          Mr. Avinash Wadkar
        </h3>

        <p className="text-red-600 font-medium text-lg mt-1">
          Founder & Director, CAT India
        </p>
      </div>

    </motion.div>
  </div>
</section>
      </main>
      <Footer />
      <AIChatbot />
    </div>
  );
}
