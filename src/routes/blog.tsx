import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  Search,
  Calendar,
  Clock,
  ArrowRight,
  Brain,
  Code2,
  TerminalSquare,
  Briefcase,
  Sparkles,
  Mail,
  Tag,
  ChevronDown,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export const Route = createFileRoute("/blog")({
  head: () => ({
    meta: [
      { title: "Blog — Skylant Tech Solution | AI, Web Dev & Career Insights" },
      {
        name: "description",
        content:
          "Insights, tutorials and career tips on AI & ML, Web Development, Python, and tech careers from the Skylant Tech Solution team.",
      },
      { property: "og:title", content: "Skylant Blog — Learn. Build. Grow." },
      {
        property: "og:description",
        content: "Premium tech articles on AI, web, Python and career growth.",
      },
      { rel: "canonical", href: "/blog" },
    ],
  }),
  component: BlogPage,
});

/* ---------------- data ---------------- */

const CATEGORIES = [
  { name: "All", icon: Sparkles },
  { name: "AI & ML", icon: Brain },
  { name: "Web Development", icon: Code2 },
  { name: "Python", icon: TerminalSquare },
  { name: "Career Tips", icon: Briefcase },
] as const;

type Post = {
  id: number;
  title: string;
  excerpt: string;
  category: string;
  author: string;
  date: string;
  read: string;
  image: string;
  featured?: boolean;
};

const POSTS: Post[] = [
  {
    id: 1,
    title: "How AI is Reshaping Modern Web Development in 2026",
    excerpt:
      "From AI-assisted coding to intelligent UX, discover how machine learning is rewriting the rules of building for the web.",
    category: "AI & ML",
    author: "Ananya Sharma",
    date: "May 18, 2026",
    read: "8 min",
    image:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=1600&q=80&auto=format&fit=crop",
    featured: true,
  },
  {
    id: 2,
    title: "Building Scalable React Apps with TanStack Start",
    excerpt: "A practical guide to type-safe routing, server functions, and SSR.",
    category: "Web Development",
    author: "Rahul Verma",
    date: "May 12, 2026",
    read: "10 min",
    image:
      "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=1200&q=80&auto=format&fit=crop",
  },
  {
    id: 3,
    title: "Python for Data Science: A 2026 Roadmap",
    excerpt: "Libraries, projects and certifications that actually land jobs.",
    category: "Python",
    author: "Meera Iyer",
    date: "May 9, 2026",
    read: "7 min",
    image:
      "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=1200&q=80&auto=format&fit=crop",
  },
  {
    id: 4,
    title: "Cracking Your First Tech Interview: A Realistic Plan",
    excerpt: "What to study, what to skip, and how to stand out in 30 days.",
    category: "Career Tips",
    author: "Karan Patel",
    date: "May 5, 2026",
    read: "6 min",
    image:
      "https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=1200&q=80&auto=format&fit=crop",
  },
  {
    id: 5,
    title: "Fine-tuning LLMs without Burning Your GPU Budget",
    excerpt: "LoRA, QLoRA and serverless tricks for lean ML teams.",
    category: "AI & ML",
    author: "Sneha Roy",
    date: "Apr 29, 2026",
    read: "9 min",
    image:
      "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=1200&q=80&auto=format&fit=crop",
  },
  {
    id: 6,
    title: "Designing APIs Developers Actually Love",
    excerpt: "Naming, versioning and DX principles from top SaaS teams.",
    category: "Web Development",
    author: "Aditya Nair",
    date: "Apr 22, 2026",
    read: "5 min",
    image:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=1200&q=80&auto=format&fit=crop",
  },
  {
    id: 7,
    title: "Async Python: From asyncio Basics to Production",
    excerpt: "Patterns that scale and pitfalls to avoid.",
    category: "Python",
    author: "Priya Singh",
    date: "Apr 14, 2026",
    read: "8 min",
    image:
      "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=1200&q=80&auto=format&fit=crop",
  },
];

const POPULAR = POSTS.slice(0, 4);
const TAGS = [
  "React",
  "TypeScript",
  "AI",
  "LLM",
  "Python",
  "Django",
  "Career",
  "Interview",
  "SaaS",
  "Tailwind",
];

const FAQS = [
  {
    q: "How often does Skylant publish new articles?",
    a: "We publish 2–3 in-depth articles every week, written by practicing engineers and instructors at Skylant Tech Solution.",
  },
  {
    q: "Can I contribute as a guest author?",
    a: "Yes — pitch your topic via the Contact page. We feature curated guest posts from developers, ML engineers and tech leaders.",
  },
  {
    q: "Do you offer training based on these articles?",
    a: "Most articles map to a full course or workshop. Visit the Training page to see live cohorts and self-paced tracks.",
  },
  {
    q: "How do I stay updated with new posts?",
    a: "Subscribe to our newsletter below — we send a weekly digest with the best new articles, tools and job openings.",
  },
];

/* ---------------- page ---------------- */

function BlogPage() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string>("All");

  const filtered = useMemo(() => {
    return POSTS.filter((p) => {
      const matchesCat = category === "All" || p.category === category;
      const matchesQ =
        !query ||
        p.title.toLowerCase().includes(query.toLowerCase()) ||
        p.excerpt.toLowerCase().includes(query.toLowerCase());
      return matchesCat && matchesQ;
    });
  }, [query, category]);

  const featured = POSTS.find((p) => p.featured) ?? POSTS[0];
  const grid = filtered.filter((p) => p.id !== featured.id);

  return (
    <div className="relative bg-[oklch(0.985_0.005_240)] min-h-screen">
      <Navbar />

      <main className="pt-[120px]">
        {/* HERO */}
        <section className="relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-mesh opacity-60 pointer-events-none" />
          <div className="max-w-7xl mx-auto px-5 lg:px-8 py-16 lg:py-24 relative">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center max-w-3xl mx-auto"
            >
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-[0.18em]">
                <Sparkles className="w-3.5 h-3.5" /> Skylant Blog
              </span>
              <h1 className="mt-6 font-display text-5xl lg:text-7xl font-extrabold tracking-tight text-foreground">
                Insights to <span className="text-gradient-aurora">build, learn & grow</span>
              </h1>
              <p className="mt-6 text-lg lg:text-xl text-muted-foreground leading-relaxed">
                Deep-dive articles on AI, web development, Python and tech careers — written by
                engineers who build production software every day.
              </p>

              {/* Search */}
              <div className="mt-10 relative max-w-2xl mx-auto">
                <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search articles, topics, authors…"
                  className="w-full pl-14 pr-32 py-4 rounded-full bg-white border border-border shadow-card text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
                />
                <button className="absolute right-2 top-1/2 -translate-y-1/2 px-5 py-2.5 rounded-full bg-gradient-aurora text-white font-semibold text-sm shadow-glow-sm hover:scale-105 transition-spring">
                  Search
                </button>
              </div>

              {/* Category chips */}
              <div className="mt-8 flex flex-wrap gap-2.5 justify-center">
                {CATEGORIES.map((c) => {
                  const Icon = c.icon;
                  const active = category === c.name;
                  return (
                    <button
                      key={c.name}
                      onClick={() => setCategory(c.name)}
                      className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold border transition-smooth ${
                        active
                          ? "bg-gradient-aurora text-white border-transparent shadow-glow-sm"
                          : "bg-white text-foreground/80 border-border hover:border-primary/40 hover:text-primary"
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      {c.name}
                    </button>
                  );
                })}
              </div>
            </motion.div>
          </div>
        </section>

        {/* FEATURED */}
        <section className="max-w-7xl mx-auto px-5 lg:px-8 py-12">
          <SectionHeader eyebrow="Featured" title="This week's must-read" />
          <motion.article
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mt-8 grid lg:grid-cols-2 gap-0 bg-white rounded-3xl overflow-hidden shadow-elevated border border-border hover-lift group"
          >
            <div className="relative aspect-[16/11] lg:aspect-auto overflow-hidden">
              <img
                src={featured.image}
                alt={featured.title}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <span className="absolute top-5 left-5 px-3 py-1 rounded-full bg-white/90 backdrop-blur text-primary text-xs font-bold uppercase tracking-wider">
                {featured.category}
              </span>
            </div>
            <div className="p-8 lg:p-12 flex flex-col justify-center">
              <div className="flex items-center gap-4 text-xs text-muted-foreground font-medium">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5" /> {featured.date}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5" /> {featured.read}
                </span>
              </div>
              <h2 className="mt-4 font-display text-3xl lg:text-4xl font-bold text-foreground leading-tight">
                {featured.title}
              </h2>
              <p className="mt-4 text-muted-foreground text-lg leading-relaxed">
                {featured.excerpt}
              </p>
              <div className="mt-6 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-aurora flex items-center justify-center text-white font-bold text-sm">
                    {featured.author.charAt(0)}
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-foreground">{featured.author}</div>
                    <div className="text-xs text-muted-foreground">Senior Engineer</div>
                  </div>
                </div>
                <button className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-foreground text-background font-semibold text-sm hover:bg-primary transition-smooth">
                  Read more <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.article>
        </section>

        {/* CATEGORIES GRID */}
        <section className="max-w-7xl mx-auto px-5 lg:px-8 py-12">
          <SectionHeader eyebrow="Browse" title="Explore by category" />
          <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-5">
            {CATEGORIES.filter((c) => c.name !== "All").map((c, i) => {
              const Icon = c.icon;
              const count = POSTS.filter((p) => p.category === c.name).length;
              return (
                <motion.button
                  key={c.name}
                  onClick={() => setCategory(c.name)}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.05 }}
                  className="group text-left p-6 rounded-2xl bg-white border border-border shadow-card hover:shadow-elevated hover:border-primary/40 hover:-translate-y-1 transition-all"
                >
                  <div className="w-12 h-12 rounded-xl bg-gradient-aurora flex items-center justify-center text-white shadow-glow-sm group-hover:scale-110 transition-spring">
                    <Icon className="w-6 h-6" />
                  </div>
                  <div className="mt-5 font-display text-lg font-bold text-foreground">
                    {c.name}
                  </div>
                  <div className="mt-1 text-sm text-muted-foreground">
                    {count} article{count === 1 ? "" : "s"}
                  </div>
                </motion.button>
              );
            })}
          </div>
        </section>

        {/* LISTING + SIDEBAR */}
        <section className="max-w-7xl mx-auto px-5 lg:px-8 py-12">
          <div className="grid lg:grid-cols-[1fr_340px] gap-10">
            {/* Posts grid */}
            <div>
              <SectionHeader
                eyebrow="Latest"
                title={category === "All" ? "All articles" : category}
              />
              <div className="mt-8 grid sm:grid-cols-2 gap-6">
                {grid.map((p, i) => (
                  <PostCard key={p.id} post={p} index={i} />
                ))}
                {grid.length === 0 && (
                  <div className="col-span-full p-10 text-center bg-white rounded-2xl border border-border text-muted-foreground">
                    No articles match your search. Try a different keyword.
                  </div>
                )}
              </div>
            </div>

            {/* Sidebar */}
            <aside className="space-y-6 lg:sticky lg:top-28 self-start">
              <SidebarCard title="Search">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <input
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search…"
                    className="w-full pl-10 pr-3 py-2.5 rounded-lg bg-secondary border border-border text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
                  />
                </div>
              </SidebarCard>

              <SidebarCard title="Popular posts">
                <ul className="space-y-4">
                  {POPULAR.map((p, i) => (
                    <li key={p.id} className="flex gap-3 group cursor-pointer">
                      <div className="shrink-0 w-7 h-7 rounded-md bg-gradient-aurora text-white text-xs font-bold flex items-center justify-center">
                        {i + 1}
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-foreground leading-snug group-hover:text-primary transition-smooth line-clamp-2">
                          {p.title}
                        </div>
                        <div className="mt-1 text-xs text-muted-foreground">
                          {p.date} · {p.read}
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              </SidebarCard>

              <SidebarCard title="Tags">
                <div className="flex flex-wrap gap-2">
                  {TAGS.map((t) => (
                    <span
                      key={t}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-secondary text-xs font-semibold text-foreground/80 hover:bg-primary hover:text-white transition-smooth cursor-pointer"
                    >
                      <Tag className="w-3 h-3" /> {t}
                    </span>
                  ))}
                </div>
              </SidebarCard>

              <div className="p-6 rounded-2xl bg-gradient-aurora text-white shadow-glow">
                <Mail className="w-7 h-7" />
                <h4 className="mt-3 font-display text-xl font-bold">Weekly digest</h4>
                <p className="mt-1 text-sm text-white/85">
                  The best from Skylant — straight to your inbox.
                </p>
                <input
                  placeholder="you@email.com"
                  className="mt-4 w-full px-4 py-2.5 rounded-lg bg-white/15 border border-white/30 text-sm placeholder:text-white/70 focus:outline-none focus:ring-2 focus:ring-white/40"
                />
                <button className="mt-3 w-full py-2.5 rounded-lg bg-white text-primary font-semibold text-sm hover:bg-white/90 transition-smooth">
                  Subscribe
                </button>
              </div>
            </aside>
          </div>
        </section>

        {/* NEWSLETTER */}
        <section className="max-w-7xl mx-auto px-5 lg:px-8 py-16">
          <div className="relative overflow-hidden rounded-3xl bg-white border border-border shadow-elevated p-10 lg:p-16 text-center">
            <div className="absolute inset-0 bg-gradient-mesh opacity-50 pointer-events-none" />
            <div className="relative max-w-2xl mx-auto">
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-primary">
                Newsletter
              </span>
              <h3 className="mt-3 font-display text-3xl lg:text-5xl font-extrabold text-foreground">
                Join 12,000+ developers
              </h3>
              <p className="mt-4 text-muted-foreground text-lg">
                One curated email a week. No spam, ever.
              </p>
              <form
                onSubmit={(e) => e.preventDefault()}
                className="mt-8 flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
              >
                <input
                  type="email"
                  required
                  placeholder="Enter your email"
                  className="flex-1 px-5 py-3.5 rounded-full bg-white border border-border shadow-card text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
                />
                <button className="px-7 py-3.5 rounded-full bg-gradient-aurora text-white font-semibold shadow-glow hover:scale-105 transition-spring">
                  Subscribe
                </button>
              </form>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="max-w-3xl mx-auto px-5 lg:px-8 py-16">
          <SectionHeader eyebrow="FAQ" title="Frequently asked questions" centered />
          <div className="mt-10 space-y-3">
            {FAQS.map((f, i) => (
              <FaqItem key={i} q={f.q} a={f.a} />
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="max-w-7xl mx-auto px-5 lg:px-8 pb-20">
          <div
            className="relative overflow-hidden rounded-3xl p-10 lg:p-16 text-white text-center"
            style={{
              background:
                "linear-gradient(135deg, #0F172A 0%, #1e3a8a 55%, #2563EB 100%)",
            }}
          >
            <div className="absolute -top-20 -left-20 w-[400px] h-[400px] rounded-full bg-[#38BDF8]/25 blur-[120px]" />
            <div className="absolute -bottom-20 -right-20 w-[400px] h-[400px] rounded-full bg-[#2563EB]/40 blur-[120px]" />
            <div className="relative max-w-2xl mx-auto">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-xs font-bold uppercase tracking-[0.18em]">
                <Sparkles className="w-3.5 h-3.5" /> Join Skylant
              </span>
              <h3 className="mt-5 font-display text-4xl lg:text-6xl font-extrabold tracking-tight">
                Ready to level up your tech career?
              </h3>
              <p className="mt-5 text-lg text-white/80">
                Live cohorts, internships, mentorship and industry projects — all in one place.
              </p>
              <div className="mt-8 flex flex-wrap gap-3 justify-center">
                <a
                  href="/enquiry"
                  className="px-7 py-3.5 rounded-full bg-white text-[#0F172A] font-semibold shadow-elevated hover:scale-105 transition-spring"
                >
                  Get Started
                </a>
                <a
                  href="/training"
                  className="px-7 py-3.5 rounded-full bg-white/10 border border-white/30 font-semibold hover:bg-white/20 transition-smooth"
                >
                  Explore Training
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

/* ---------------- pieces ---------------- */

function SectionHeader({
  eyebrow,
  title,
  centered,
}: {
  eyebrow: string;
  title: string;
  centered?: boolean;
}) {
  return (
    <div className={centered ? "text-center" : ""}>
      <span className="text-xs font-bold uppercase tracking-[0.18em] text-primary">
        {eyebrow}
      </span>
      <h2 className="mt-2 font-display text-3xl lg:text-4xl font-extrabold text-foreground tracking-tight">
        {title}
      </h2>
    </div>
  );
}

function PostCard({ post, index }: { post: Post; index: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className="group bg-white rounded-2xl overflow-hidden border border-border shadow-card hover:shadow-elevated hover:-translate-y-1 transition-all flex flex-col"
    >
      <div className="relative aspect-[16/10] overflow-hidden">
        <img
          src={post.image}
          alt={post.title}
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white/95 text-primary text-[10px] font-bold uppercase tracking-wider">
          {post.category}
        </span>
      </div>
      <div className="p-6 flex flex-col flex-1">
        <div className="flex items-center gap-3 text-xs text-muted-foreground font-medium">
          <span className="inline-flex items-center gap-1">
            <Calendar className="w-3 h-3" /> {post.date}
          </span>
          <span className="inline-flex items-center gap-1">
            <Clock className="w-3 h-3" /> {post.read}
          </span>
        </div>
        <h3 className="mt-3 font-display text-xl font-bold text-foreground leading-snug group-hover:text-primary transition-smooth">
          {post.title}
        </h3>
        <p className="mt-2 text-sm text-muted-foreground leading-relaxed flex-1">
          {post.excerpt}
        </p>
        <div className="mt-5 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-gradient-aurora flex items-center justify-center text-white font-bold text-xs">
              {post.author.charAt(0)}
            </div>
            <span className="text-xs font-semibold text-foreground">{post.author}</span>
          </div>
          <button className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:gap-2 transition-all">
            Read <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </motion.article>
  );
}

function SidebarCard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="p-5 rounded-2xl bg-white border border-border shadow-card">
      <h4 className="font-display text-sm font-bold uppercase tracking-wider text-foreground/70 mb-4">
        {title}
      </h4>
      {children}
    </div>
  );
}

function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="bg-white rounded-2xl border border-border shadow-card overflow-hidden">
      <button
        onClick={() => setOpen((o) => !o)}
        className="w-full flex items-center justify-between gap-4 p-5 text-left"
      >
        <span className="font-semibold text-foreground">{q}</span>
        <ChevronDown
          className={`w-5 h-5 text-primary shrink-0 transition-transform ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>
      <motion.div
        initial={false}
        animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }}
        transition={{ duration: 0.25 }}
        className="overflow-hidden"
      >
        <p className="px-5 pb-5 text-muted-foreground leading-relaxed">{a}</p>
      </motion.div>
    </div>
  );
}
