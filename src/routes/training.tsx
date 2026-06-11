import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, AnimatePresence } from "framer-motion";
import { useMemo, useState } from "react";
import {
  Sparkles, ArrowRight, Search, Code2, Megaphone, BrainCircuit, FileCode2, Database, Palette,
  Star, Clock, Users, Award, Trophy, Briefcase, GraduationCap, Laptop, Building2, Globe, CheckCircle2,MapPin,X,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { AIChatbot } from "@/components/AIChatbot";
import { VideoHero } from "@/components/VideoHero";
import { HeroVisualTraining } from "@/components/HeroVisualTraining";
import heroVideo from "@/assets/hero-training.mp4.asset.json";
import fullStackImg from "@/assets/full-stack1.png";
import pythonImg from "@/assets/python.png";
import dataScienceImg from "@/assets/data-science.png";
import machineLearningImg from "@/assets/machine-learning.png";
import javaImg from "@/assets/Java.png";
import webDevImg from "@/assets/web-dev12.png";
import dataAnalystImg from "@/assets/data-analyst.png";
import businessAnalystImg from "@/assets/business-analyst.png";
import djangoImg from "@/assets/django.png";
import placementImg from "@/assets/PLACEMENT.png";
import liveProgramImg from "@/assets/LIVE-PROGRAME.png";
import industryProjectImg from "@/assets/INDUSTRI-PROJECT.png";
import certificateImg from "@/assets/CERTIFICATE.png";

export const Route = createFileRoute("/training")({
  head: () => ({
    meta: [
      { title: "Training, Internships & Certifications — Skylant" },
      { name: "description", content: "Live cohort training in Web, Python, AI, Data Science, Web Design & Digital Marketing — with internships, live projects and certification." },
      { property: "og:title", content: "Training & Internships — Skylant" },
      { property: "og:description", content: "Job-ready learning paths with real internships, live projects and certificates." },
    ],
  }),
  component: TrainingPage,
});

// type Course = {
//   id: string;
//   name: string;
//   category: string;
//   level: "Beginner" | "Intermediate" | "Advanced";
//   duration: string;
//   rating: number;
//   enrolled: number;
//   badge?: "Trending" | "Popular" | "New";
//   icon: React.ElementType;
// };

type Course = {
  id: string;
  name: string;
  description: string;
  category: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  duration: string;
  rating: number;
  enrolled: number;
  badge?: "Trending" | "Popular" | "New";
  icon: React.ElementType;
  mode: ("Online" | "Offline" | "Hybrid")[];
 
};

// const allCourses: Course[] = [
//   { id: "fullstack", name: "Full Stack Web Development", category: "Web", level: "Intermediate", duration: "16 weeks", rating: 4.9, enrolled: 2410, badge: "Trending", icon: Code2 },
//   { id: "python", name: "Python Programming", category: "Programming", level: "Beginner", duration: "10 weeks", rating: 4.8, enrolled: 1820, badge: "Popular", icon: FileCode2 },
//   { id: "ds", name: "Data Science", category: "AI & Data", level: "Advanced", duration: "14 weeks", rating: 4.9, enrolled: 980, badge: "Trending", icon: Database },
//   { id: "design", name: "Web Designing", category: "Design", level: "Beginner", duration: "8 weeks", rating: 4.7, enrolled: 1340, icon: Palette },
//   { id: "ai", name: "AI & Machine Learning Basics", category: "AI & Data", level: "Intermediate", duration: "12 weeks", rating: 4.9, enrolled: 1180, badge: "New", icon: BrainCircuit },
//   { id: "dm", name: "Digital Marketing Course", category: "Marketing", level: "Beginner", duration: "10 weeks", rating: 4.8, enrolled: 2050, badge: "Popular", icon: Megaphone },
// ];

const allCourses: Course[] = [
  {
    id: "fullstack",
    name: "Full Stack Web Development",
    description:
      "Learn frontend + backend development using React, Node.js, Express and databases with real-world projects.",
    category: "Web",
    level: "Intermediate",
    duration: "16 weeks",
    rating: 4.9,
    enrolled: 2410,
    badge: "Trending",
    icon: Code2,
    
  mode: ["Online", "Offline", "Hybrid"],

 
  },
  {
    id: "python",
    name: "Python Programming",
    description:
      "Master Python from basics to advanced level with problem solving, projects and real coding practice.",
    category: "Programming",
    level: "Beginner",
    duration: "10 weeks",
    rating: 4.8,
    enrolled: 1820,
    badge: "Popular",
    icon: FileCode2,

  mode: ["Online", "Offline", "Hybrid"],
   
    
  },
  {
    id: "ds",
    name: "Data Science",
    description:
      "Learn data analysis, visualization, statistics and machine learning using real datasets and tools.",
    category: "AI & Data",
    level: "Advanced",
    duration: "14 weeks",
    rating: 4.9,
    enrolled: 980,
    badge: "Trending",
    icon: Database,

  mode: ["Online", "Offline", "Hybrid"],
    
  },
  {
    id: "ml",
    name: "Machine Learning & AI",
    description:
      "Understand AI models, training, prediction, neural networks and real-world ML applications.",
    category: "AI & Data",
    level: "Advanced",
    duration: "16 weeks",
    rating: 4.9,
    enrolled: 1500,
    badge: "New",
    icon: BrainCircuit,

  mode: ["Online", "Offline", "Hybrid"],
    
  },
  {
    id: "web",
    name: "Web Development",
    description:
      "Build responsive websites using HTML, CSS, JavaScript and modern frontend frameworks.",
    category: "Web",
    level: "Beginner",
    duration: "8 weeks",
    rating: 4.7,
    enrolled: 1340,
    icon: Code2,

  mode: ["Online", "Offline", "Hybrid"],
   
  },
  {
    id: "dataAnalyst",
    name: "Data Analyst",
    description:
      "Learn Excel, SQL, Power BI and data visualization to become a job-ready data analyst.",
    category: "AI & Data",
    level: "Intermediate",
    duration: "12 weeks",
    rating: 4.8,
    enrolled: 1100,
    icon: Database,

  mode: ["Online", "Offline", "Hybrid"],
    
  },
  {
    id: "businessAnalyst",
    name: "Business Analyst",
    description:
      "Understand business requirements, process analysis, documentation and stakeholder communication.",
    category: "Business",
    level: "Beginner",
    duration: "10 weeks",
    rating: 4.7,
    enrolled: 900,
    icon: Briefcase,

  mode: ["Online", "Offline", "Hybrid"],
    
  },
  {
    id: "java",
    name: "Java Developer",
    description:
      "Learn Java programming, OOP concepts, backend development and build enterprise-level applications.",
    category: "Programming",
    level: "Intermediate",
    duration: "12 weeks",
    rating: 4.8,
    enrolled: 1200,
    badge: "Popular",
    icon: FileCode2,

  mode: ["Online", "Offline", "Hybrid"],
    
  },
  {
    id: "django",
    name: "Django Developer",
    description:
      "Build powerful web applications using Python Django framework with database integration.",
    category: "Web",
    level: "Intermediate",
    duration: "12 weeks",
    rating: 4.8,
    enrolled: 1000,
    icon: Code2,

  mode: ["Online", "Offline", "Hybrid"],
    
  },
];

// const allCourses: Course[] = [
//   {
//     id: "fullstack",
//     name: "Full Stack Web Development",
//     category: "Web",
//     level: "Intermediate",
//     duration: "16 weeks",
//     rating: 4.9,
//     enrolled: 2410,
//     badge: "Trending",
//     icon: Code2,
//   },
//   {
//     id: "python",
//     name: "Python Programming",
//     category: "Programming",
//     level: "Beginner",
//     duration: "10 weeks",
//     rating: 4.8,
//     enrolled: 1820,
//     badge: "Popular",
//     icon: FileCode2,
//   },
//   {
//     id: "ds",
//     name: "Data Science",
//     category: "AI & Data",
//     level: "Advanced",
//     duration: "14 weeks",
//     rating: 4.9,
//     enrolled: 980,
//     badge: "Trending",
//     icon: Database,
//   },
//   {
//     id: "ml",
//     name: "Machine Learning & AI",
//     category: "AI & Data",
//     level: "Advanced",
//     duration: "16 weeks",
//     rating: 4.9,
//     enrolled: 1500,
//     badge: "New",
//     icon: BrainCircuit,
//   },
//   {
//     id: "web",
//     name: "Web Development",
//     category: "Web",
//     level: "Beginner",
//     duration: "8 weeks",
//     rating: 4.7,
//     enrolled: 1340,
//     icon: Code2,
//   },
//   {
//     id: "dataAnalyst",
//     name: "Data Analyst",
//     category: "AI & Data",
//     level: "Intermediate",
//     duration: "12 weeks",
//     rating: 4.8,
//     enrolled: 1100,
//     icon: Database,
//   },
//   {
//     id: "businessAnalyst",
//     name: "Business Analyst",
//     category: "Business",
//     level: "Beginner",
//     duration: "10 weeks",
//     rating: 4.7,
//     enrolled: 900,
//     icon: Briefcase,
//   },
//   {
//     id: "java",
//     name: "Java Developer",
//     category: "Programming",
//     level: "Intermediate",
//     duration: "12 weeks",
//     rating: 4.8,
//     enrolled: 1200,
//     icon: FileCode2,
//   },
//   {
//     id: "django",
//     name: "Django Developer",
//     category: "Web",
//     level: "Intermediate",
//     duration: "12 weeks",
//     rating: 4.8,
//     enrolled: 1000,
//     icon: Code2,
//   },
// ];

const categoryFilters = ["All", "Web", "Programming", "AI & Data", "Design", "Marketing"];
const levelFilters: ("All" | Course["level"])[] = ["All", "Beginner", "Intermediate", "Advanced"];

const trainingModes = [
  { icon: Globe, name: "Online Training", desc: "Live cohort classes from anywhere" },
  { icon: Building2, name: "Offline Training", desc: "On-site labs with mentor access" },
  { icon: Laptop, name: "Hybrid Learning", desc: "Best of both — flexible & focused" },
];

// const valueAdds = [
//   { icon: Briefcase, title: "Internship Opportunities", desc: "Paid internships with hiring partners" },
//   { icon: Code2, title: "Live Projects", desc: "Ship real client work, not toy demos" },
//   { icon: Users, title: "Job Support", desc: "Mock interviews + resume reviews" },
//   { icon: Award, title: "Certification", desc: "Industry-recognised completion certs" },
//   { icon: Trophy, title: "Portfolio Building", desc: "Personal portfolio site included" },
//   { icon: GraduationCap, title: "Career Mentorship", desc: "1:1 with senior practitioners" },
// ];

// const valueAdds = [
//   {
//     title: "Live Internship Program",
//     desc: "Work on real company projects with expert mentorship.",
//     icon: Briefcase,
//     image: "/images/internship.jpg",
//     points: [
//       "Real-time project experience",
//       "Mentor guidance",
//       "Certificate included",
//     ],
//   },

//   {
//     title: "Placement Assistance",
//     desc: "Resume building, mock interviews & hiring support.",
//     icon: Trophy,
//     image: "/images/placement.jpg",
//     points: [
//       "ATS Resume Support",
//       "Interview Preparation",
//       "Job referrals",
//     ],
//   },

//   {
//     title: "Industry Projects",
//     desc: "Build portfolio-ready projects using latest technologies.",
//     icon: Laptop,
//     image: "/images/project.jpg",
//     points: [
//       "GitHub portfolio",
//       "Team collaboration",
//       "Deployment training",
//     ],
//   },

//   {
//     title: "Certification Program",
//     desc: "Receive industry-recognized certification after completion.",
//     icon: Award,
//     image: "/images/certificate.jpg",
//     points: [
//       "Verified certificate",
//       "LinkedIn ready",
//       "Skill assessment",
//     ],
//   },
// ];

const valueAdds = [
  {
    title: "Live Internship Program",
    desc: "Work on real company projects with expert mentorship.",
    icon: Briefcase,
    image: liveProgramImg,
    points: [
      "Real-time project experience",
      "Mentor guidance",
      "Certificate included",
    ],
  },

  {
    title: "Placement Assistance",
    desc: "Resume building, mock interviews & hiring support.",
    icon: Trophy,
    image: placementImg,
    points: [
      "ATS Resume Support",
      "Interview Preparation",
      "Job referrals",
    ],
  },

  {
    title: "Industry Projects",
    desc: "Build portfolio-ready projects using latest technologies.",
    icon: Laptop,
    image: industryProjectImg,
    points: [
      "GitHub portfolio",
      "Team collaboration",
      "Deployment training",
    ],
  },

  {
    title: "Certification Program",
    desc: "Receive industry-recognized certification after completion.",
    icon: Award,
    image: certificateImg,
    points: [
      "Verified certificate",
      "LinkedIn ready",
      "Skill assessment",
    ],
  },
];

function TrainingPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [level, setLevel] = useState<"All" | Course["level"]>("All");
  const [enrollMode, setEnrollMode] = useState<string | null>(null);

const [form, setForm] = useState({
  name: "",
  email: "",
  phone: "",
  course: "",
  city: "",
});

const [submitted, setSubmitted] = useState(false);
const initialForm = {
  name: "",
  email: "",
  phone: "",
  course: "",
  city: "",
};

  const filtered = useMemo(() => {
    return allCourses.filter((c) => {
      const matchSearch = c.name.toLowerCase().includes(search.toLowerCase());
      const matchCat = category === "All" || c.category === category;
      const matchLevel = level === "All" || c.level === level;
      return matchSearch && matchCat && matchLevel;
    });
  }, [search, category, level]);

  const popular = allCourses.filter((c) => c.badge === "Popular" || c.enrolled > 1500).slice(0, 3);

  return (
    <div>
      <Navbar />
      <main>
        <VideoHero
          videoUrl={heroVideo.url}
          badge={
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass border border-primary/30 text-xs font-semibold tracking-widest uppercase text-primary-glow">
              <Sparkles className="w-3.5 h-3.5" /> AI-Matched Learning Paths
            </span>
          }
          title={
            <>
              <span className="text-foreground">Skylant Tech</span><br />
              <span className="text-gradient-primary">Training</span>{" "}
              <span className="text-foreground">& Internship Programs</span>
            </>
          }
          description={
            <>
              Live mentor-led cohorts, AI-personalised learning paths, paid internships, and
              guaranteed portfolio projects to make you genuinely hire-ready.
            </>
          }
          ctas={
            <>
              <a
                href="#courses"
                className="group px-7 py-3.5 rounded-full bg-gradient-primary text-primary-foreground font-semibold shadow-glow-sm hover:shadow-glow transition-smooth hover:scale-105 inline-flex items-center gap-2"
              >
                Browse courses <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
              <Link
                to="/enquiry"
                className="px-7 py-3.5 rounded-full glass border border-primary/30 text-foreground font-semibold hover:border-primary/60 transition-smooth"
              >
                Talk to a counsellor
              </Link>
            </>
          }
          floatingChips={[
            { label: "5K+ Students", icon: <Users className="w-4 h-4" /> },
            { label: "Live Projects", icon: <Code2 className="w-4 h-4" /> },
            { label: "Internships", icon: <Briefcase className="w-4 h-4" /> },
            { label: "Certified", icon: <Award className="w-4 h-4" /> },
          ]}
          rightVisual={
            <HeroVisualTraining
              icon={GraduationCap}
              accent="aurora"
              chips={[
                { label: "5K+ Students", icon: <Users className="w-3.5 h-3.5" /> },
                { label: "Live Projects", icon: <Code2 className="w-3.5 h-3.5" /> },
                { label: "Internships", icon: <Briefcase className="w-3.5 h-3.5" /> },
                { label: "Certified", icon: <Award className="w-3.5 h-3.5" /> },
              ]}
            />
          }
        />

        {/* Popular */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-8 flex items-end justify-between flex-wrap gap-4">
              <div>
                <span className="inline-block text-base font-bold uppercase tracking-widest text-primary-glow mb-2">
                  Trending
                </span>
                <h2 className="text-3xl md:text-4xl font-bold">Popular this week</h2>
              </div>
            </motion.div>
            <div className="grid md:grid-cols-3 gap-5">
              {popular.map((c, i) => (
                <CourseCard key={c.id} course={c} index={i} />
              ))}
            </div>
          </div>
        </section>

        {/* All courses w/ filters */}
        <section id="courses" className="py-16">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-8">
              <span className="inline-block text-base font-bold uppercase tracking-widest text-primary-glow mb-2">
                Course catalogue
              </span>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Find your next skill</h2>
              {/* Mode pills */}
{/* <div className="flex flex-wrap items-center gap-2 mb-6">
  <MapPin className="w-4 h-4 text-primary-glow" />

  {["Online", "Offline", "Hybrid"].map((m) => (
    <button
      key={m}
      onClick={() => setEnrollMode(m)}
      className="px-4 py-1.5 rounded-full bg-background border border-primary/20 text-sm font-medium text-foreground hover:border-primary hover:text-primary-glow hover:shadow-glow-sm transition-smooth"
    >
      {m}
    </button>
  ))}
</div> */}

              {/* Search + filters */}
              <div className="grid md:grid-cols-[1fr_auto] gap-4 items-start">
                <div className="relative">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <input
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search courses…"
                    className="w-full pl-11 pr-4 py-3 rounded-2xl bg-background border border-primary/20 focus:border-primary focus:ring-2 focus:ring-primary/20 transition-smooth outline-none"
                  />
                </div>
              </div>

              <div className="flex flex-wrap gap-2 mt-4">
                {categoryFilters.map((c) => (
                  <button
                    key={c}
                    onClick={() => setCategory(c)}
                    className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-smooth ${
                      category === c
                        ? "bg-gradient-primary text-primary-foreground shadow-glow-sm"
                        : "bg-primary/10 text-primary-glow hover:bg-primary/20"
                    }`}
                  >
                    {c}
                  </button>
                ))}
                <span className="w-px bg-border mx-2" />
                {levelFilters.map((l) => (
                  <button
                    key={l}
                    onClick={() => setLevel(l)}
                    className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-smooth ${
                      level === l
                        ? "bg-foreground text-background"
                        : "bg-background border border-primary/15 text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {l}
                  </button>
                ))}
              </div>
            </motion.div>

            <AnimatePresence mode="popLayout">
              {filtered.length > 0 ? (
                <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {filtered.map((c, i) => (
                    <CourseCard key={c.id} course={c} index={i} />
                  ))}
                </motion.div>
              ) : (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="p-12 text-center rounded-3xl glass border border-primary/20"
                >
                  <p className="text-muted-foreground">No courses match those filters. Try widening your search.</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </section>

        {/* Training modes */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-8">
              <span className="inline-block text-base font-bold uppercase tracking-widest text-primary-glow mb-2">
                Training modes
              </span>
              <h2 className="text-3xl md:text-4xl font-bold">Learn the way that suits you</h2>
            </motion.div>
            <div className="grid md:grid-cols-3 gap-5">
              {trainingModes.map((m, i) => {
                const fromLeft = i % 2 === 0;
                return (
                  <motion.button
                    key={m.name}
                    type="button"
                   onClick={() => {
                   setSubmitted(false);
                   setForm(initialForm);
                    setEnrollMode(m.name.split(" ")[0]);
                    }}
                    initial={{ opacity: 0, x: fromLeft ? -50 : 50, y: 20 }}
                    whileInView={{ opacity: 1, x: 0, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ delay: i * 0.08, duration: 0.55, type: "spring", damping: 18 }}
                    whileHover={{ y: -8, scale: 1.02 }}
                    className="group relative p-7 rounded-3xl bg-white border border-primary/15 shadow-card hover:shadow-elevated hover:border-primary/40 transition-all duration-300 overflow-hidden"
                  >
                    <span className="pointer-events-none absolute -inset-px opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-[conic-gradient(from_0deg_at_50%_50%,oklch(0.68_0.20_255/0.10),oklch(0.92_0.08_165/0.10),oklch(0.46_0.25_264/0.10),oklch(0.68_0.20_255/0.10))] animate-spin-slow" />
                    <span className="pointer-events-none absolute top-0 left-6 right-6 h-0.5 rounded-b-full bg-gradient-aurora opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <div className="relative w-14 h-14 rounded-2xl bg-gradient-to-br from-primary/15 to-primary/5 border border-primary/20 flex items-center justify-center text-primary mb-4 group-hover:scale-110 group-hover:rotate-[-6deg] group-hover:bg-gradient-aurora group-hover:text-white group-hover:border-transparent transition-all duration-500 shadow-glow-sm">
                      <m.icon className="w-7 h-7" />
                    </div>
                    <h3 className="relative font-display font-bold text-xl mb-1 group-hover:text-primary transition-colors">{m.name}</h3>
                    <p className="relative text-base text-muted-foreground">{m.desc}</p>
                  </motion.button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Internships + value adds */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-10">
              <span className="inline-block text-base font-bold uppercase tracking-widest text-primary-glow mb-2">
                Internships & value-adds
              </span>
              <h2 className="text-3xl md:text-4xl font-bold">More than a course — a career</h2>
            </motion.div>
<div className="flex flex-col gap-6 mb-12">
  {valueAdds.map((v, i) => {
    const reverse = i % 2 !== 0;

    return (
      <motion.div
        key={v.title}
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: i * 0.08 }}
        className={`
          group relative overflow-hidden
          rounded-3xl border border-primary/15
          bg-white shadow-card hover:shadow-elevated
          transition-all duration-500

          flex flex-col md:flex-row
          ${reverse ? "md:flex-row-reverse" : ""}
        `}
      >

        {/* IMAGE SIDE */}
        <div className="md:w-[42%] relative overflow-hidden">
          <img
            src={v.image}
            alt={v.title}
            className="
              w-full h-full object-cover
              min-h-[260px]
              group-hover:scale-105
              transition-transform duration-700
            "
          />

          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 via-transparent to-transparent" />
        </div>

        {/* CONTENT SIDE */}
        <div className="md:w-[58%] p-6 md:p-8 flex flex-col justify-center relative">

          {/* Glow */}
          <div className="absolute top-0 right-0 w-40 h-40 bg-primary/5 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-all duration-500" />

         {/* ICON + TITLE */}
<div className="relative z-10 flex items-center gap-4 mb-4">

  {/* ICON */}
  <div
    className="
      w-14 h-14 rounded-2xl
      bg-gradient-to-br from-primary/15 to-primary/5
      border border-primary/20
      flex items-center justify-center
      text-primary
      shrink-0
      group-hover:scale-110
      group-hover:rotate-[-6deg]
      group-hover:bg-gradient-aurora
      group-hover:text-white
      transition-all duration-500
    "
  >
    <v.icon className="w-7 h-7" />
  </div>

  {/* TITLE */}
  <div>
    <h3 className="text-2xl font-bold group-hover:text-primary transition-colors">
      {v.title}
    </h3>

    <p className="text-sm text-primary font-medium mt-1">
      Industry-focused practical training
    </p>
  </div>

</div>

          {/* DESCRIPTION */}
          <p className="relative z-10 text-muted-foreground leading-relaxed mb-5">
            {v.desc}
          </p>

          {/* POINTS */}
          <div className="relative z-10 grid sm:grid-cols-2 gap-3">
            {v.points?.map((point, idx) => (
              <div
                key={idx}
                className="
                  flex items-center gap-2
                  text-sm text-foreground/80
                "
              >
                <div className="w-2 h-2 rounded-full bg-primary" />
                <span>{point}</span>
              </div>
            ))}
          </div>

        </div>
      </motion.div>
    );
  })}
</div>

            {/* <div className="flex flex-col gap-5 mb-10">
  {valueAdds.map((v, i) => {
    const fromLeft = i % 2 === 0;

    return (
      <motion.div
        key={v.title}
        initial={{ opacity: 0, x: fromLeft ? -50 : 50, y: 20 }}
        whileInView={{ opacity: 1, x: 0, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ delay: i * 0.06, duration: 0.55, type: "spring", damping: 18 }}
        whileHover={{ y: -8, scale: 1.02 }}
       className={`
  group relative p-5 rounded-2xl bg-white border border-primary/15
  shadow-card hover:shadow-elevated hover:border-primary/40
  transition-all duration-300 overflow-hidden
  w-full sm:w-[85%] md:w-[55%] lg:w-[45%]
  ${fromLeft ? "self-start" : "self-end"}
`}
      >
        <span className="pointer-events-none absolute -inset-px opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-[conic-gradient(from_0deg_at_50%_50%,oklch(0.68_0.20_255/0.10),oklch(0.92_0.08_165/0.10),oklch(0.46_0.25_264/0.10),oklch(0.68_0.20_255/0.10))] animate-spin-slow" />

        <span className="pointer-events-none absolute top-0 left-6 right-6 h-0.5 rounded-b-full bg-gradient-aurora opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        <div className="relative w-12 h-12 rounded-xl bg-gradient-to-br from-primary/15 to-primary/5 border border-primary/20 flex items-center justify-center text-primary mb-3 group-hover:scale-110 group-hover:rotate-[-6deg] group-hover:bg-gradient-aurora group-hover:text-white group-hover:border-transparent transition-all duration-500 shadow-glow-sm">
          <v.icon className="w-6 h-6" />
        </div>

        <h3 className="relative font-display font-bold text-lg mb-1 group-hover:text-primary transition-colors">
          {v.title}
        </h3>

        <p className="relative text-base text-muted-foreground">
          {v.desc}
        </p>
      </motion.div>
    );
  })}
</div> */}

            {/* Internship CTA banner */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="relative p-8 md:p-12 rounded-3xl glass-strong border border-primary/30 overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-mesh opacity-50" />
              <div className="relative grid md:grid-cols-[1fr_auto] gap-6 items-center">
                <div>
                  <h3 className="text-2xl md:text-3xl font-bold mb-2">
                    Apply for a <span className="text-gradient-primary">paid internship</span>
                  </h3>
                  <p className="text-muted-foreground max-w-xl">
                    Limited cohorts every quarter — work on real client projects with mentor support
                    and earn a stipend while you learn.
                  </p>
                  <ul className="flex flex-wrap gap-x-5 gap-y-2 mt-4 text-sm">
                    <li className="inline-flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-primary-glow" /> Paid stipend</li>
                    <li className="inline-flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-primary-glow" /> Real client work</li>
                    <li className="inline-flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-primary-glow" /> Letter & certificate</li>
                  </ul>
                </div>
                <Link
                  to="/enquiry"
                  className="px-7 py-3.5 rounded-full bg-gradient-primary text-primary-foreground font-semibold shadow-glow-sm hover:shadow-glow transition-smooth hover:scale-105 inline-flex items-center gap-2 whitespace-nowrap"
                >
                  Apply now <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
      <AIChatbot />
      <AnimatePresence>
  {enrollMode && (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4"
      onClick={() => setEnrollMode(null)}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        onClick={(e) => e.stopPropagation()}
       className="relative w-full max-w-md rounded-3xl bg-white p-8 shadow-2xl">
        <button
  onClick={() => {
  setSubmitted(false);
  setForm(initialForm);
  setEnrollMode(null);
}}
  className="absolute top-4 right-4 p-2 rounded-full hover:bg-gray-100 transition">

  <X className="w-5 h-5 text-gray-600" />
</button>
      
        <h2 className="text-2xl font-bold mb-2">
          {enrollMode} Enrollment
        </h2>

        <p className="text-gray-500 mb-6">
          Fill this form and our team will contact you.
        </p>

<form
  onSubmit={(e) => {
    e.preventDefault();

    const phone = (
      e.currentTarget.elements.namedItem("phone") as HTMLInputElement
    ).value;

    if (!/^\d{10}$/.test(phone)) {
      alert("Phone number must contain exactly 10 digits");
      return;
    }

    setSubmitted(true);

    setTimeout(() => {
      setForm(initialForm);
      setSubmitted(false);
      setEnrollMode(null);
    }, 800);
  }}
  className="space-y-4"
>
   {submitted && (
    <div className="mb-4 rounded-xl bg-green-100 text-green-700 px-4 py-3 text-sm font-medium">
      ✓ Enrollment submitted successfully!
    </div>
  )}
          <input
            type="text"
            placeholder="Full Name"
            className="w-full border rounded-xl px-4 py-3"
            required
          />

          <input
            type="email"
            placeholder="Email"
            className="w-full border rounded-xl px-4 py-3"
            required
          />

                <input
          name="phone"
          type="tel"
          placeholder="Phone Number"
          className="w-full border rounded-xl px-4 py-3"
          pattern="[0-9]{10}"
          maxLength={10}
          title="Phone number must contain exactly 10 digits"
          required
        />

          <select
  className="w-full border rounded-xl px-4 py-3"
  required
>
  <option value="">Select Domain</option>
  <option value="Python">Python Programming</option>
  <option value="Java">Java developer</option>
  <option value="Full Stack Development">Full Stack web Development</option>
  <option value="Web Development">Web Development</option>
  <option value="Data Science">Data Science</option>
  <option value="Machine Learning & AI">Machine Learning & AI</option>
  <option value="Data Analyst">Data Analyst</option>
  <option value="Business Analyst">Business Analyst</option>
  <option value="Django">Django Developer</option>
</select>

          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-black text-white font-semibold"
          >
            Submit
          </button>
        </form>
      </motion.div>
    </motion.div>
  )}
</AnimatePresence>
    </div>
  );
}

// const courseImages: Record<string, string> = {
//   fullstack: "https://images.unsplash.com/photo-1593720213428-28a5b9e94613?auto=format&fit=crop&w=900&q=80",
//   python: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=900&q=80",
//   ds: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=80",
//   design: "https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?auto=format&fit=crop&w=900&q=80",
//   ai: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=900&q=80",
//   dm: "https://images.unsplash.com/photo-1611926653458-09294b3142bf?auto=format&fit=crop&w=900&q=80",
// };

// const courseImages: Record<string, string> = {
//   fullstack: fullStackImg,
//   python: pythonImg,
//   ds: dataScienceImg,
//   design: webDevImg,
//   ai: machineLearningImg,
//   dm: webDevImg,
// };

const courseImages: Record<string, string> = {
  fullstack: fullStackImg,
  python: pythonImg,
  ds: dataScienceImg,
  ml: machineLearningImg,
  web: webDevImg,
  dataAnalyst: dataAnalystImg,
  businessAnalyst: businessAnalystImg,
  java: javaImg,
  django: djangoImg,
};

function CourseCard({ course, index }: { course: Course; index: number }) {
  const Icon = course.icon;
  const badgeColor =
    course.badge === "Trending" ? "bg-gradient-primary text-primary-foreground" :
    course.badge === "Popular" ? "bg-foreground text-background" :
    "bg-primary/10 text-primary-glow border border-primary/30";

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05 }}
      whileHover={{ y: -6 }}
      className="relative rounded-3xl glass-strong border border-primary/20 hover:border-primary/50 hover:shadow-glow-sm transition-smooth group flex flex-col overflow-hidden"
    >
      {/* AI image header */}
      <div className="relative aspect-[16/9] overflow-hidden">
        <img
          src={courseImages[course.id] ?? courseImages.fullstack}
          alt={course.name}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        />
        {/* <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-background/10 to-transparent" /> */}
        {course.badge && (
          <span className={`absolute top-3 right-3 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest shadow-glow-sm ${badgeColor}`}>
            {course.badge}
          </span>
        )}
        <div className="absolute bottom-3 left-3 w-12 h-12 rounded-2xl bg-gradient-primary flex items-center justify-center text-primary-foreground shadow-glow group-hover:scale-110 group-hover:rotate-3 transition-spring">
          <Icon className="w-6 h-6" />
        </div>
      </div>

      <div className="p-6 flex flex-col flex-1">
        <h3 className="font-display font-bold text-xl mb-1">{course.name}</h3>
        <p className="text-sm text-muted-foreground mb-3 line-clamp-3">
  {course.description}
</p>
<div className="flex flex-wrap gap-2 mb-3">
  {course.mode.map((m) => (
    <span
      key={m}
      className="px-3 py-1 rounded-full bg-background border border-primary/20 text-[11px] font-medium text-foreground hover:border-primary hover:text-primary-glow transition-smooth"
    >
      {m}
    </span>
  ))}
</div>
        <div className="text-xs text-muted-foreground mb-3">{course.category} · {course.level}</div>

        <div className="mb-4">
          <div className="flex items-center justify-between text-[11px] text-muted-foreground mb-1.5">
            <span>Job-readiness</span>
            <span className="text-primary-glow font-semibold">{85 + index}%</span>
          </div>
          <div className="h-1.5 rounded-full bg-primary/15 overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: `${85 + index}%` }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, delay: 0.2 }}
              className="h-full bg-gradient-primary rounded-full"
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs text-muted-foreground mb-5">
          <span className="inline-flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {course.duration}</span>
          <span className="inline-flex items-center gap-1"><Users className="w-3.5 h-3.5" /> {course.enrolled.toLocaleString()}</span>
          <span className="inline-flex items-center gap-1"><Star className="w-3.5 h-3.5 fill-primary-glow text-primary-glow" /> {course.rating}</span>
        </div>

        <Link
          to="/enquiry"
          className="mt-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-gradient-primary text-primary-foreground text-sm font-semibold shadow-glow-sm hover:shadow-glow transition-smooth group/btn"
        >
          Enroll now <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
        </Link>
      </div>
    </motion.div>
  );
}
