import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
// import { motion } from "framer-motion";
// import { useState } from "react";
// import { AnimatePresence } from "framer-motion";
// import { useEffect } from "react";
import {
  Sparkles, ArrowRight, Code2, Globe, ShoppingCart, Briefcase, User, Building2,
  Layers, Smartphone, Server, Palette, Cloud, Wrench, Rocket, Search, Shield, Zap,
  CheckCircle2, ClipboardList, Compass, PenTool, BarChart3, Plus, Minus, HelpCircle,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { AIChatbot } from "@/components/AIChatbot";
import { VideoHero } from "@/components/VideoHero";
// import { HeroVisual } from "@/components/HeroVisual";
import { HeroVisualWebDev } from "@/components/HeroVisualWebDev";
import heroVideo from "@/assets/hero-webdev.mp4.asset.json";
import wdUiUx from "@/assets/ui-ux.png";
import wdFrontend from "@/assets/frontend.png";
import wdBackend from "@/assets/backend.png";
import wdFullstack from "@/assets/full-stack.png";
import wdHosting from "@/assets/hosting.png";
import wdMaintenance from "@/assets/maintenance.png";

import webdevelopment from "@/assets/web-developmnt.png";
import mobile from "@/assets/mobile.png";
import dashboard from "@/assets/dashboard-ui.png";
import analitical from "@/assets/analitical.png";
import lapi from "@/assets/laptip-code.png";
import b2b from "@/assets/b2b2.png";
import b2c from "@/assets/b2c.png";
import portfolio from "@/assets/portfolio.png";
import business from "@/assets/business.png";
import ecommerce from "@/assets/ecoooo.png";
import customapp from "@/assets/custom-web.png";

export const Route = createFileRoute("/services/web-development")({
  head: () => ({
    meta: [
      { title: "Web Development Services — Skylant" },
      { name: "description", content: "B2B, B2C, e-commerce, PWAs and custom web apps built with React, Next.js and Node — fast, scalable, SEO-ready." },
      { property: "og:title", content: "Web Development — Skylant" },
      { property: "og:description", content: "Premium websites and web apps engineered to scale your brand." },
    ],
  }),
  component: WebDevelopmentPage,
});

/* ─────────────────────────  DATA  ───────────────────────── */

const serviceTypes = [
  {
    icon: Building2,
    name: "B2B Websites",
    desc: "Professional platforms built to generate leads, trust, and long-term business relationships.",
    img: b2b,
  },
  {
    icon: ShoppingCart,
    name: "B2C Websites",
    desc: "Customer-focused websites that deliver seamless shopping experience.",
    img: b2c,
  },
  {
    icon: User,
    name: "Portfolio Websites",
    desc: "Showcase skills, projects and achievements beautifully.",
    img: portfolio,
  },
  {
    icon: Briefcase,
    name: "Business Websites",
    desc: "Informative websites that build credibility and convert visitors.",
    img: business,
  },
  {
    icon: ShoppingCart,
    name: "E-commerce Websites",
    desc: "Online stores designed to boost sales and scale fast.",
    img: ecommerce,
  },
  {
    icon: Code2,
    name: "Custom Web Applications",
    desc: "Powerful and scalable web apps for your business needs.",
    img: customapp,
  },
];

const websiteTypes = [
  { icon: Globe, name: "Static Websites", desc: "Same content for everyone — like a digital brochure." },
  { icon: Server, name: "Dynamic Websites", desc: "Content changes for each user, like Facebook feeds." },
  { icon: Smartphone, name: "Responsive Websites", desc: "Looks great on phone, tablet and laptop." },
  { icon: Layers, name: "CMS-Based Websites", desc: "You can edit content yourself without coding." },
  { icon: Zap, name: "Progressive Web Apps", desc: "Website that feels and works like a phone app." },
];

const provide = [
  { icon: Palette, name: "UI/UX Design", desc: "Research-led design, wireframes, prototypes and modern UI systems.", image: wdUiUx },
  { icon: Code2, name: "Frontend Development", desc: "React, Next.js, TypeScript — clean, responsive and performance-focused.", image: wdFrontend },
  { icon: Server, name: "Backend Development", desc: "Node.js, PHP, REST & GraphQL APIs — secure, fast and scalable.", image: wdBackend },
  { icon: Layers, name: "Full Stack Development", desc: "End-to-end product engineering handled by one focused team.", image: wdFullstack },
  { icon: Cloud, name: "Hosting & Deployment", desc: "Cloud-native CI/CD pipelines, domain setup and SEO basics.", image: wdHosting },
  { icon: Wrench, name: "Support & Maintenance", desc: "Ongoing updates, security, backups and 24/7 technical support.", image: wdMaintenance },
];

// const tech = [
//   "HTML", "CSS", "JavaScript", "TypeScript", "React", "Next.js",
//   "Node.js", "PHP", "MongoDB", "MySQL", "Git", "GitHub", "Tailwind CSS",
//   "Vercel", "Figma", "Docker",
// ];

// const tech = [
//   { name: "HTML", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" },
//   { name: "CSS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" },
//   { name: "JavaScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
//   { name: "TypeScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg" },
//   { name: "React", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
//   { name: "Next.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg" },
//   { name: "Node.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" },
//   { name: "PHP", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg" },
//   { name: "MongoDB", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg" },
//   { name: "MySQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg" },
//   { name: "Git", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg" },
//   { name: "GitHub", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg" },
// ];

const tech = [
  "HTML", "CSS", "JavaScript", "TypeScript", "React", "Next.js",
  "Node.js", "PHP", "MongoDB", "MySQL", "Git", "GitHub", "Cloud Hosting",
];

const process = [
  { icon: Compass, name: "Discover", desc: "We understand your goals, audience, competitors and requirements." },
  { icon: ClipboardList, name: "Plan", desc: "We create sitemap, wireframes and choose the right tech stack." },
  { icon: PenTool, name: "Design", desc: "We design UI/UX that's modern, user-friendly and conversion-focused." },
  { icon: Code2, name: "Develop", desc: "We build fast, secure and scalable websites with clean code." },
  { icon: Rocket, name: "Launch", desc: "We test, optimise and deploy your website for the world." },
  { icon: BarChart3, name: "Grow", desc: "We track performance and provide ongoing support to grow." },
];

const whyUs = [
  { icon: Palette, title: "Pixel-perfect design", desc: "Clean, modern and brand-focused designs that convert." },
  { icon: Zap, title: "Performance first", desc: "Optimised for speed, Core Web Vitals and best performance." },
  { icon: Search, title: "SEO ready", desc: "Built with SEO best practices to rank higher on Google." },
  { icon: Shield, title: "Secure & reliable", desc: "Secure code, regular backups and 24/7 uptime monitoring." },
  { icon: Rocket, title: "Scalable & future-ready", desc: "Easy to scale as your business grows, without limitations." },
  { icon: CheckCircle2, title: "Transparent process", desc: "Clear communication, regular updates and honest timelines." },
];

const faqs = [
  { q: "How long does it take to build a website?", a: "It depends on the complexity. A standard website takes 1–3 weeks, while custom websites may take 4–8 weeks." },
  { q: "Do you build mobile-friendly websites?", a: "Yes — every website we build is fully responsive and optimised for mobile, tablet and desktop." },
  { q: "Will I be able to edit my website?", a: "Absolutely. We can integrate a CMS so you can update text, images and content yourself without any code." },
  { q: "Do you provide domain and hosting?", a: "Yes — we handle domain registration, secure cloud hosting, SSL and ongoing deployment for you." },
  { q: "What is the cost of a website?", a: "Pricing depends on scope. Share your requirements and we'll send a tailored quote within 24 hours." },
];

const showcaseImages = [
  webdevelopment,
  analitical,
  mobile,
  dashboard,
  lapi,
];

const showcaseLabels = [
  "Web Development",
  "Analytics",
  "Mobile UI",
  "Dashboard",
  "Code",
];

/* ─────────────────────────  PAGE  ───────────────────────── */

function WebDevelopmentPage() {
  return (
    <div>
      <Navbar />
      <main>
        <VideoHero
          videoUrl={heroVideo.url}
          badge={
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass border border-primary/30 text-xs font-semibold tracking-widest uppercase text-primary-glow">
              <Sparkles className="w-3.5 h-3.5" /> Web Development
            </span>
          }
          title={
            <>
              <span className="text-foreground">End-to end</span><br />
              <span className="text-gradient-primary">Web development</span>{" "}
              <span className="text-foreground">services</span>
            </>
          }
          description={
            <>
              From idea to deployment, we built fast, secure and scalable websites that grow your business..
            </>
          }
          ctas={
            <>
              <Link
                to="/enquiry"
                className="group px-7 py-3.5 rounded-full bg-gradient-primary text-primary-foreground font-semibold shadow-glow-sm hover:shadow-glow transition-smooth hover:scale-105 inline-flex items-center gap-2"
              >
                Start a project <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <a
                href="#offerings"
                className="px-7 py-3.5 rounded-full glass border border-primary/30 text-foreground font-semibold hover:border-primary/60 transition-smooth"
              >
                Explore offerings
              </a>
            </>
          }
          floatingChips={[
            { label: "React + Next.js", icon: <Code2 className="w-4 h-4" /> },
            { label: "AI-Powered", icon: <Sparkles className="w-4 h-4" /> },
            { label: "SEO Ready", icon: <Search className="w-4 h-4" /> },
            { label: "Scalable", icon: <Cloud className="w-4 h-4" /> },
          ]}
          rightVisual={
  <HeroVisualWebDev
    icon={Code2}
    accent="primary"
    chips={[
      { label: "React + Next.js", icon: <Code2 className="w-3.5 h-3.5" /> },
      { label: "AI-Powered", icon: <Sparkles className="w-3.5 h-3.5" /> },
      { label: "SEO Ready", icon: <Search className="w-3.5 h-3.5" /> },
      { label: "Scalable Cloud", icon: <Cloud className="w-3.5 h-3.5" /> },
    ]}
  />
}
        //   rightVisual={
        //     <HeroVisual
        //       icon={Code2}
        //       accent="primary"
        //       chips={[
        //         { label: "React + Next.js", icon: <Code2 className="w-3.5 h-3.5" /> },
        //         { label: "AI-Powered", icon: <Sparkles className="w-3.5 h-3.5" /> },
        //         { label: "SEO Ready", icon: <Search className="w-3.5 h-3.5" /> },
        //         { label: "Scalable Cloud", icon: <Cloud className="w-3.5 h-3.5" /> },
        //       ]}
        //     />
        //   }
        />
               {/* Showcase carousel */}
                <WebDevShowcase />

     
        {/* What we provide
        <PanelSection
          id="offerings"
          eyebrow="What we provide"
          title={<>End-to-end <span className="text-gradient-primary">web development</span> services</>}
          intro="From idea to deployment, we build fast, secure and scalable websites that grow your business."
        >
          <div className="grid sm:grid-cols-2 gap-x-8 gap-y-6">
            {provide.map((p, i) => (
              <FeatureRow key={p.name} index={i} icon={p.icon} title={p.name} desc={p.desc} />
            ))}
          </div>
        </PanelSection> */}

        {/* Services Type */}
       <Section id="services" eyebrow="Services type" title="What kind of websites we build">

  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
    
    {serviceTypes.map((s, i) => (
      <motion.div
        key={s.name}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: i * 0.06 }}
        className="group relative rounded-2xl overflow-hidden border border-primary/15 bg-card shadow-card hover:shadow-elevated transition-all"
      >

        {/* IMAGE */}
        <div className="relative aspect-[16/10] overflow-hidden">
          <img
            src={s.img}
            alt={s.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
          />

          {/* ICON */}
          <div className="absolute top-3 left-3 w-10 h-10 rounded-lg glass border border-primary/30 flex items-center justify-center text-primary-glow">
            <s.icon className="w-5 h-5" />
          </div>
        </div>

        {/* CONTENT */}
        <div className="p-5">
          <h3 className="font-bold text-lg group-hover:text-primary transition-colors">
            {s.name}
          </h3>
          <p className="text-sm text-muted-foreground mt-1">
            {s.desc}
          </p>
        </div>

      </motion.div>
    ))}

  </div>

</Section>

        {/* Website types — illustrated rows */}
        {/* <PanelSection
          eyebrow="Site architectures"
          title={<>Every <span className="text-gradient-primary">website type</span> covered</>}
          intro="Static, dynamic, responsive, CMS-driven or progressive — we pick the right architecture for your goals."
        >
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {websiteTypes.map((w, i) => (
              <ArchCard key={w.name} index={i} icon={w.icon} name={w.name} desc={w.desc} />
            ))}
          </div>
        </PanelSection> */}

        {/* Tools / tech */}
     {/* ================= TECHNOLOGY STACK (FIXED SAFE VERSION) ================= */}
{/* <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-5">

  {tech.map((t, i) => (
    <motion.div
      key={t.name}
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: i * 0.03 }}
      className="group flex flex-col items-center gap-2 p-4 rounded-xl border border-primary/15 bg-card hover:shadow-glow-sm transition"
    >
      <img
        src={t.icon}
        alt={t.name}
        className="w-10 h-10 object-contain"
      />

      <p className="text-sm font-semibold group-hover:text-primary">
        {t.name}
      </p>
    </motion.div>
  ))}

</div> */}
{/* <section className="py-14">

  <div className="max-w-7xl mx-auto px-6 lg:px-8">

    {/* HEADING */}
    

{/* Technology */}
<Section eyebrow="Technology used" title="Modern-technologies for digital solution">

  <div className="relative overflow-hidden rounded-2xl border border-blue-200/40 bg-gradient-to-br from-blue-50 via-white to-blue-100 p-4 md:p-5 shadow-elevated">

    {/* Glow */}
    <div className="absolute top-0 left-0 w-32 h-32 bg-blue-200/20 blur-3xl rounded-full" />
    <div className="absolute bottom-0 right-0 w-32 h-32 bg-cyan-200/20 blur-3xl rounded-full" />
<div className="relative z-10">

      {/* LEFT CONTENT */}
      {/* <div>

        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full border border-blue-300/40 bg-blue-100 text-blue-700 text-[10px] font-semibold tracking-widest uppercase mb-3">
          Technologies
        </span>

        <h2 className="text-xl md:text-2xl font-semibold leading-snug text-gray-900 mb-3">
          Modern technologies for digital solutions
        </h2>

        <p className="text-gray-600 text-sm leading-relaxed">
          Fast, scalable and future-ready stack.
        </p>

      </div> */}

      {/* TECH GRID */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">

        {[
          {
            name: "React",
            icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
          },
          {
            name: "Next.js",
            icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg",
          },
          {
            name: "TypeScript",
            icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",
          },
          {
            name: "JavaScript",
            icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
          },
          {
            name: "Tailwind",
            icon: "https://www.vectorlogo.zone/logos/tailwindcss/tailwindcss-icon.svg",
          },
          {
            name: "HTML5",
            icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
          },
          {
            name: "CSS3",
            icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",
          },
          {
            name: "Node.js",
            icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
          },
          {
            name: "MongoDB",
            icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg",
          },
          {
            name: "Firebase",
            icon: "https://www.vectorlogo.zone/logos/firebase/firebase-icon.svg",
          },
          {
            name: "GitHub",
            icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg",
          },
          {
            name: "MySQL",
            icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg",
          },
        ].map((tech, i) => (

          <motion.div
            key={tech.name}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.03 }}
            whileHover={{ y: -3 }}
            className="group flex items-center gap-2 rounded-xl border border-blue-200/50 bg-blue-100 backdrop-blur-md px-3 py-4 hover:border-blue-400 transition-all duration-300 shadow-sm"
          >

            {/* REAL LOGO */}
            <div className="w-10 h-10 rounded-lg bg-blue-400 flex items-center justify-center shrink-0 border border-blue-100">
              <img
                src={tech.icon}
                alt={tech.name}
                className="w-8 h-8 object-contain"
              />
            </div>

            {/* TEXT */}
            <h3 className="text-lg font-medium text-gray-800 leading-none">
              {tech.name}
            </h3>

          </motion.div>

        ))}

      </div>

    </div>
  </div>
</Section>


{/* what we provide  */}
<Section eyebrow="What we provide" title="End-to-end engineering">
  <div className="grid md:grid-cols-2 gap-5">
    {provide.map((p, i) => (
      <motion.div
        key={p.name}
        initial={{ opacity: 0, x: i % 2 === 0 ? -24 : 24 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ delay: i * 0.05 }}
        className="group flex items-stretch gap-4 rounded-2xl overflow-hidden border border-primary/15 bg-card hover:border-primary/40 hover:shadow-elevated transition-all"
      >
        {/* IMAGE SECTION */}
        <div className="relative w-32 shrink-0 overflow-hidden">
          <img
            src={p.image}   // ✅ correct from your array
            alt={p.name}
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
          />

          {/* dark overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/10 to-transparent" />

          {/* icon overlay */}
          <div className="absolute inset-0 flex items-center justify-center text-white">
            <p.icon className="w-7 h-7" />
          </div>
        </div>

        {/* TEXT SECTION */}
        <div className="py-4 pr-5 flex-1">
          <h3 className="font-display font-semibold text-base text-foreground group-hover:text-primary transition-colors">
            {p.name}
          </h3>

          <p className="text-sm text-muted-foreground mt-0.5">
            {p.desc}
          </p>
        </div>
      </motion.div>
    ))}
  </div>
</Section>
        {/* Our process — horizontal connected steps */}
        {/* <PanelSection
          eyebrow="Our process"
          title={<>How we <span className="text-gradient-primary">build</span> your website</>}
          intro="A clear, step-by-step process to turn your idea into a high-performing website."
        >
          <ProcessTimeline steps={process} />
        </PanelSection> */}

        {/* Why choose us */}
        {/* <PanelSection
          eyebrow="Why choose us"
          title={<>Your <span className="text-gradient-primary">growth</span> partner, not just a developer.</>}
          intro="We build high-performance websites that drive real business results."
        >
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {whyUs.map((w, i) => (
              <WhyCard key={w.title} index={i} icon={w.icon} title={w.title} desc={w.desc} />
            ))}
          </div>
        </PanelSection> */}

        {/* FAQ */}
        {/* <PanelSection
          eyebrow="FAQ"
          title={<>Common <span className="text-gradient-primary">questions</span></>}
          intro="Answers to the most common questions about our web development services."
        >
          <FaqList items={faqs} />
        </PanelSection> */}

        {/* CTA */}
        <section className="py-20">
          <div className="max-w-5xl mx-auto px-6 lg:px-8">
            <div className="relative p-10 lg:p-16 rounded-3xl glass-strong border border-primary/30 text-center overflow-hidden">
              <div className="absolute inset-0 bg-gradient-mesh opacity-50" />
              <div className="relative">
                <span className="inline-block text-xs font-bold uppercase tracking-widest text-primary-glow mb-3">
                  Ready to start?
                </span>
                <h2 className="text-3xl md:text-4xl font-bold mb-4">
                  Let's build your <span className="text-gradient-primary">dream website</span>
                </h2>
                <p className="text-muted-foreground mb-6 max-w-xl mx-auto">
                  Share your project details and we'll send you a custom plan, timeline and quote within 24 hours.
                </p>
                <Link
                  to="/enquiry"
                  className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-gradient-primary text-primary-foreground font-semibold shadow-glow-sm hover:shadow-glow transition-smooth hover:scale-105"
                >
                  Send enquiry <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <AIChatbot />
    </div>
  );
}

/* ─────────────────────────  COMPONENTS  ───────────────────────── */

function PanelSection({
  id,
  eyebrow,
  title,
  intro,
  children,
}: {
  id?: string;
  eyebrow: string;
  title: React.ReactNode;
  intro?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="py-10 md:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative rounded-3xl glass-strong border border-primary/20 p-6 sm:p-10 lg:p-14 overflow-hidden"
        >
          <div className="pointer-events-none absolute inset-0 bg-gradient-mesh opacity-20" />
          <div className="relative grid lg:grid-cols-12 gap-8 lg:gap-12">
            <div className="lg:col-span-4">
              <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-primary-glow mb-3">
                {eyebrow}
              </span>
              <h2 className="font-display font-bold text-3xl md:text-4xl lg:text-[2.6rem] leading-[1.1] tracking-tight">
                {title}
              </h2>
              {intro && (
                <p className="mt-4 text-muted-foreground text-base md:text-lg leading-relaxed">
                  {intro}
                </p>
              )}
            </div>
            <div className="lg:col-span-8">{children}</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function FeatureRow({
  index,
  icon: Icon,
  title,
  desc,
}: {
  index: number;
  icon: React.ElementType;
  title: string;
  desc: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05 }}
      className="group flex items-start gap-4"
    >
      <div className="shrink-0 w-12 h-12 rounded-xl bg-primary/10 border border-primary/30 flex items-center justify-center text-primary-glow group-hover:bg-gradient-primary group-hover:text-primary-foreground group-hover:scale-110 transition-spring">
        <Icon className="w-5 h-5" />
      </div>
      <div className="min-w-0">
        <h3 className="font-display font-bold text-lg leading-tight mb-1">{title}</h3>
        <p className="text-sm text-muted-foreground leading-relaxed">{desc}</p>
      </div>
    </motion.div>
  );
}

function ArchCard({
  index,
  icon: Icon,
  name,
  desc,
}: {
  index: number;
  icon: React.ElementType;
  name: string;
  desc: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.06 }}
      whileHover={{ y: -4 }}
      className="group p-5 rounded-2xl bg-card/50 border border-primary/15 hover:border-primary/50 hover:shadow-glow-sm transition-smooth"
    >
      <div className="w-11 h-11 rounded-xl bg-gradient-primary text-primary-foreground flex items-center justify-center shadow-glow-sm mb-3 group-hover:rotate-6 transition-spring">
        <Icon className="w-5 h-5" />
      </div>
      <h3 className="font-display font-bold text-base leading-tight mb-1">{name}</h3>
      <p className="text-sm text-muted-foreground leading-relaxed">{desc}</p>
    </motion.div>
  );
}

function ProcessTimeline({ steps }: { steps: { icon: React.ElementType; name: string; desc: string }[] }) {
  return (
    <div className="relative">
      {/* connecting dotted line - desktop only */}
      <div className="hidden lg:block absolute top-8 left-[6%] right-[6%] border-t-2 border-dashed border-primary/30" />
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 relative">
        {steps.map((s, i) => (
          <motion.div
            key={s.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            className="flex flex-col items-center text-center"
          >
            <div className="relative w-16 h-16 rounded-full bg-gradient-primary text-primary-foreground flex items-center justify-center shadow-glow-sm mb-3 ring-4 ring-background">
              <s.icon className="w-7 h-7" />
            </div>
            <h3 className="font-display font-bold text-base leading-tight mb-1">{s.name}</h3>
            <p className="text-xs text-muted-foreground leading-relaxed">{s.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function WhyCard({
  index,
  icon: Icon,
  title,
  desc,
}: {
  index: number;
  icon: React.ElementType;
  title: string;
  desc: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05 }}
      whileHover={{ y: -4 }}
      className="group p-6 rounded-2xl bg-card/60 border border-primary/15 hover:border-primary/50 hover:shadow-glow-sm transition-smooth"
    >
      <div className="w-11 h-11 rounded-xl bg-primary/10 border border-primary/30 text-primary-glow flex items-center justify-center mb-3 group-hover:bg-gradient-primary group-hover:text-primary-foreground transition-spring">
        <Icon className="w-5 h-5" />
      </div>
      <h3 className="font-display font-bold text-lg leading-tight mb-2">{title}</h3>
      <p className="text-sm text-muted-foreground leading-relaxed">{desc}</p>
    </motion.div>
  );
}

function FaqList({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="flex flex-col gap-3">
      {items.map((it, i) => {
        const isOpen = open === i;
        return (
          <motion.div
            key={it.q}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.04 }}
            className={`rounded-2xl border transition-smooth ${
              isOpen
                ? "bg-primary/5 border-primary/40 shadow-glow-sm"
                : "bg-card/50 border-primary/15 hover:border-primary/30"
            }`}
          >
            <button
              onClick={() => setOpen(isOpen ? null : i)}
              className="w-full flex items-center gap-4 text-left p-5"
              aria-expanded={isOpen}
            >
              <span className="shrink-0 w-9 h-9 rounded-lg bg-primary/15 text-primary-glow flex items-center justify-center">
                <HelpCircle className="w-4 h-4" />
              </span>
              <span className="flex-1 font-display font-semibold text-base md:text-lg text-foreground">
                {it.q}
              </span>
              <span className="shrink-0 w-8 h-8 rounded-full border border-primary/30 flex items-center justify-center text-primary-glow">
                {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
              </span>
            </button>
            {isOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="px-5 pb-5 pl-[4.5rem] text-sm md:text-base text-muted-foreground leading-relaxed"
              >
                {it.a}
              </motion.div>
            )}
          </motion.div>
        );
      })}
    </div>
  );
}

function WebDevShowcase() {
  const [slide, setSlide] = useState(0);

  useEffect(() => {
    const t = setInterval(
      () => setSlide((s) => (s + 1) % showcaseImages.length),
      3000
    );
    return () => clearInterval(t);
  }, []);

  return (
    <section className="pt-6 pb-14 md:pt-8 md:pb-16">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
        
        {/* LEFT SIDE TEXT */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <span className="inline-block text-xl font-bold uppercase tracking-widest text-primary-glow mb-6">
            Our Work
          </span>

          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            From Business Websites,{" "}
            <span className="text-gradient-primary">
              to advance web applications.
            </span>
          </h2>

          <p className="text-muted-foreground leading-relaxed">
            we create modern, user-friendly, and professional websites that help businesses build a strong online presence.
          </p>
        </motion.div>

        {/* RIGHT SIDE IMAGE SLIDER */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative group"
        >
          <div className="relative aspect-[4/3] rounded-3xl overflow-hidden border border-primary/20 shadow-elevated">
            
            <AnimatePresence mode="sync">
              <motion.img
                key={slide}
                src={showcaseImages[slide]}
                alt={showcaseLabels[slide]}
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.9, ease: "easeInOut" }}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
            </AnimatePresence>

            {/* overlay */}
            <div className="absolute inset-0 bg-gradient-to-tr from-background/50 via-transparent to-primary/10 pointer-events-none" />

            {/* label */}
            <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-background/70 backdrop-blur-sm border border-primary/30 text-xs font-mono font-semibold text-foreground">
              {showcaseLabels[slide]}
            </div>

            {/* dots */}
            <div className="absolute bottom-4 right-4 flex gap-1.5">
              {showcaseImages.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setSlide(i)}
                  className={`h-1.5 rounded-full transition-all ${
                    i === slide
                      ? "w-6 bg-primary-glow"
                      : "w-1.5 bg-white/40 hover:bg-white/70"
                  }`}
                />
              ))}
            </div>

          </div>
        </motion.div>

      </div>
    </section>
  );
}

function Section({
  id,
  eyebrow,
  title,
  children,
}: {
  id?: string;
  eyebrow: string;
  title: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="py-14">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        <div className="mb-8">
          <span className="text-sm font-bold uppercase tracking-widest text-primary-glow">
            {eyebrow}
          </span>

          <h2 className="text-3xl md:text-4xl font-bold mt-2">
            {title}
          </h2>
        </div>

        {children}
      </div>
    </section>
  );
}