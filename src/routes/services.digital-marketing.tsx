import { createFileRoute, Link, Outlet, useLocation } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  Sparkles,
  ArrowRight,
  ArrowDown,
  TrendingUp,
  Target,
  BarChart3,
  Rocket,
  Shield,
  Zap,
  CheckCircle2,
  Globe,
  Layers,
  Users,
  Search,
  PenTool,
  LineChart,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { AIChatbot } from "@/components/AIChatbot";
import { marketingCategories } from "@/lib/marketing-categories";
import { HeroBg } from "@/components/HeroBg";
import { HeroVisualMarketing } from "@/components/HeroVisualMarketing";

const categoryRoutes = {
  seo: "/services/digital-marketing/seo",
  "social-media": "/services/digital-marketing/social-media",
  "content-creation": "/services/digital-marketing/content-creation",
  "video-creation": "/services/digital-marketing/video-creation",
  ppc: "/services/digital-marketing/ppc",
  "email-marketing": "/services/digital-marketing/email-marketing",
  analytics: "/services/digital-marketing/analytics",
  "influencer-marketing": "/services/digital-marketing/influencer-marketing",
  "affiliate-marketing": "/services/digital-marketing/affiliate-marketing",
} as const;

// const categoryImages: Record<string, string> = {
//   seo: "https://images.unsplash.com/photo-1432888622747-4eb9a8efeb07?auto=format&fit=crop&w=1000&q=80",
//   "social-media": "https://images.unsplash.com/photo-1611926653458-09294b3142bf?auto=format&fit=crop&w=1000&q=80",
//   "content-creation": "https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=1000&q=80",
//   "video-creation": "https://images.unsplash.com/photo-1492619375914-88005aa9e8fb?auto=format&fit=crop&w=1000&q=80",
//   ppc: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1000&q=80",
//   "email-marketing": "https://images.unsplash.com/photo-1557200134-90327ee9fafa?auto=format&fit=crop&w=1000&q=80",
//   analytics: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1000&q=80",
//   "influencer-marketing": "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=1000&q=80",
//   "affiliate-marketing": "https://images.unsplash.com/photo-1556742031-c6961e8560b0?auto=format&fit=crop&w=1000&q=80",
// };
const categoryImages: Record<string, string> = {
  seo: seoImg,
  "social-media": socialMediaImg,
  "content-creation": contentCreationImg,
  "video-creation": videoCreationImg,
  ppc: ppcImg,
  "email-marketing": emailMarketingImg,
  analytics: analyticsImg,
  "influencer-marketing": influencerMarketingImg,
  "affiliate-marketing": affiliateMarketingImg,
};
import seoImg from "@/assets/seo.jpg";
import socialMediaImg from "@/assets/social-media.jpg";
import contentCreationImg from "@/assets/content-creation.jpg";
import videoCreationImg from "@/assets/video-creation.jpg";
import ppcImg from "@/assets/ppc.jpg";
import emailMarketingImg from "@/assets/email-marketing.jpg";
import analyticsImg from "@/assets/analytics.jpg";
import influencerMarketingImg from "@/assets/influencer-marketing.jpg";
import affiliateMarketingImg from "@/assets/affiliate-marketing.jpg";
import skylantVideo from "@/assets/SKYLANT TECH SOLUTIONS (3).mp4";
// import SBIMG from "@/assets/SB.png";


export const Route = createFileRoute("/services/digital-marketing")({
  head: () => ({
    meta: [
      { title: "Digital Marketing — Skylant" },
      {
        name: "description",
        content:
          "Skylant's full-service digital marketing — SEO, PPC, social, content, video, email, analytics, influencer & affiliate marketing — built for measurable growth.",
      },
      { property: "og:title", content: "Digital Marketing — Skylant" },
      {
        property: "og:description",
        content: "Explore SEO, PPC, social, content, video, email, analytics & more — all on one page.",
      },
    ],
  }),
  component: DigitalMarketingLayout,
});

function DigitalMarketingLayout() {
  const { pathname } = useLocation();

  if (pathname === "/services/digital-marketing") {
    return <DigitalMarketingLanding />;
  }

  return <Outlet />;
}

function DigitalMarketingLanding() {
  return (
    <div>
      <Navbar />
      <main>
        {/* HERO */}
        <section className="relative min-h-[88vh] flex items-center pt-32 pb-20 overflow-hidden bg-white">
          <HeroBg />

          <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 w-full grid lg:grid-cols-[1.2fr_1fr] gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
            >
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 backdrop-blur-md border border-primary/20 text-[11px] font-bold uppercase tracking-[0.18em] text-primary">
                <Sparkles className="w-3.5 h-3.5" /> Digital Marketing
              </span>
              <h1 className="mt-5 text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.05] tracking-tight text-foreground">
                Grow Your Business with{" "}
                <span className="text-gradient-aurora">Performance Marketing</span>
              </h1>
              <p className="mt-5 text-base md:text-lg text-muted-foreground leading-relaxed max-w-2xl">
                From SEO to paid ads, content to influencer partnerships — we run end-to-end digital
                marketing programmes designed to deliver measurable ROAS, audience growth and brand lift.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="#channels"
                  className="px-7 py-3.5 rounded-full bg-gradient-aurora text-white font-semibold shadow-glow hover:shadow-elevated transition-smooth hover:scale-105 active:scale-95 inline-flex items-center gap-2"
                >
                  Explore Channels <ArrowDown className="w-4 h-4" />
                </a>
                <Link
                  to="/enquiry"
                  className="px-7 py-3.5 rounded-full bg-white/70 backdrop-blur-xl border border-primary/20 text-foreground font-semibold hover:bg-white hover:border-primary/40 transition-smooth hover:scale-105 inline-flex items-center gap-2"
                >
                  Get a Quote <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              {/* Stats strip */}
              <div className="mt-12 flex flex-wrap items-center gap-8 text-muted-foreground">
                <div>
                  <div className="text-3xl font-bold text-foreground">9+</div>
                  <div className="text-xs uppercase tracking-wider">Channels</div>
                </div>
                <div className="w-px h-10 bg-border" />
                <div>
                  <div className="text-3xl font-bold text-foreground">200+</div>
                  <div className="text-xs uppercase tracking-wider">Campaigns</div>
                </div>
                <div className="w-px h-10 bg-border" />
                <div>
                  <div className="text-3xl font-bold text-foreground">3.4x</div>
                  <div className="text-xs uppercase tracking-wider">Avg. ROAS</div>
                </div>
              </div>
            </motion.div>

            <div className="block">
              <HeroVisualMarketing
                icon={TrendingUp}
                accent="aurora"
                chips={[
                  { label: "SEO", icon: <Globe className="w-3.5 h-3.5" /> },
                  { label: "Paid Ads", icon: <Target className="w-3.5 h-3.5" /> },
                  { label: "Analytics", icon: <BarChart3 className="w-3.5 h-3.5" /> },
                  { label: "Growth", icon: <Rocket className="w-3.5 h-3.5" /> },
                ]}
              />
            </div>
          </div>
        </section>

        {/* CHANNELS SECTION */}
        <section id="channels" className="relative py-24 bg-background">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-center max-w-2xl mx-auto mb-14"
            >
              <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-primary/10 border border-primary/20 text-[15px] font-bold uppercase tracking-widest text-primary">
                <TrendingUp className="w-3.5 h-3.5" /> Our Channels
              </span>
              <h2 className="mt-4 text-3xl md:text-4xl font-bold tracking-tight">
                Pick your <span className="text-gradient-aurora">growth channel</span>
              </h2>
              <p className="mt-4 text-muted-foreground">
                Every channel is run end-to-end by a dedicated team. Click a card to explore the full service page.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {marketingCategories.map((cat, i) => {
                const Icon = cat.icon;
                const route = categoryRoutes[cat.slug as keyof typeof categoryRoutes];
                if (!route) return null;

                return (
                  <motion.div
                    key={cat.slug}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.4, delay: i * 0.05 }}
                  >
                    <Link
                      to={route}
                      className="group relative block rounded-2xl bg-card border border-border hover:border-primary/50 hover:shadow-elevated transition-smooth h-full overflow-hidden"
                    >
                      {/* Image header */}
                      <div className="relative aspect-[16/9] overflow-hidden">
                        <img
                          src={categoryImages[cat.slug] ?? ""}
                          alt={cat.name}
                          loading="lazy"
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                        />
                       
                    <div className="absolute inset-0 bg-transparent" />
                        <div
                          className={`absolute bottom-3 left-3 w-12 h-12 rounded-xl flex items-center justify-center text-white shadow-glow-sm group-hover:scale-110 transition-spring ${
                            cat.accent === "violet"
                              ? "bg-gradient-violet"
                              : cat.accent === "pink" || cat.accent === "orange"
                              ? "bg-gradient-sunset"
                              : cat.accent === "teal"
                              ? "bg-gradient-ocean"
                              : "bg-gradient-primary"
                          }`}
                        >
                          <Icon className="w-5 h-5" />
                        </div>
                        <ArrowRight className="absolute top-3 right-3 w-4 h-4 text-white/80 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                      </div>

                      <div className="p-6 bg-blue-50">
                        <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-smooth">
                          {cat.name}
                        </h3>
                        <p className="mt-1 text-sm text-muted-foreground">{cat.tagline}</p>
                        <p className="mt-3 text-sm text-muted-foreground/80 line-clamp-3 leading-relaxed">
                          {cat.description}
                        </p>

                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {cat.benefits.slice(0, 3).map((b) => (
                            <span
                              key={b}
                              className="text-[10px] px-2 py-0.5 rounded-full bg-primary/8 text-primary/80 border border-primary/15 font-medium"
                            >
                              {b}
                            </span>
                          ))}
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                );
              })}
            </div>

            {/* Footer CTA */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="mt-16 p-8 md:p-10 rounded-3xl bg-gradient-to-br from-primary/10 via-card to-card border border-primary/20 flex flex-col md:flex-row items-center justify-between gap-6"
            >
              <div>
                <h3 className="text-2xl font-bold tracking-tight">Not sure which channel?</h3>
                <p className="mt-2 text-muted-foreground max-w-lg">
                  Tell us your goals and we'll recommend the right mix of channels, budget, and timeline.
                </p>
              </div>
              <Link
                to="/enquiry"
                className="shrink-0 px-7 py-3.5 rounded-full bg-gradient-primary text-primary-foreground font-semibold shadow-glow hover:shadow-elevated transition-smooth hover:scale-105 inline-flex items-center gap-2"
              >
                Talk to us <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>
          </div>
        </section>

        {/* WHAT WE PROVIDE */}
      {/* WHAT WE PROVIDE */}
<DMSection
  eyebrow="What we provide"
  title="End-to-end digital marketing services"
>
  <div className="relative rounded-[40px] border border-blue-500/20 bg-[#06101d] p-6 md:p-10 overflow-hidden">

    {/* BLUE GLOW */}
    <div className="absolute top-0 left-0 w-72 h-72 bg-blue-500/10 blur-3xl rounded-full" />
    <div className="absolute bottom-0 right-0 w-72 h-72 bg-cyan-500/10 blur-3xl rounded-full" />

    {/* TOP 4 CARDS */}
    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 relative z-10">

      {/* CARD 1 */}
      <motion.div
        whileHover={{ y: -8 }}
        className="rounded-[30px] bg-gradient-to-br from-blue-500/20 to-blue-500/5 border border-blue-400/20 p-6 min-h-[250px] backdrop-blur-xl"
      >
        <div className="w-14 h-14 rounded-2xl bg-blue-500 flex items-center justify-center text-white shadow-lg">
          <Target className="w-6 h-6" />
        </div>

        <h3 className="mt-7 text-xl font-bold text-white">
          Marketing Strategy
        </h3>

        <p className="mt-3 text-sm text-blue-100/80 leading-relaxed">
          We create marketing plans based on your business goals, target audience and growth opportunities.
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          <span className="px-3 py-1 rounded-full bg-blue-500/10 border border-blue-400/20 text-xs text-blue-200">
            Planning
          </span>

          <span className="px-3 py-1 rounded-full bg-blue-500/10 border border-blue-400/20 text-xs text-blue-200">
            Audience
          </span>
        </div>
      </motion.div>

      {/* CARD 2 */}
      <motion.div
        whileHover={{ y: -8 }}
        className="rounded-[30px] bg-gradient-to-br from-cyan-500/20 to-blue-500/5 border border-cyan-400/20 p-6 min-h-[250px] backdrop-blur-xl"
      >
        <div className="w-14 h-14 rounded-2xl bg-cyan-500 flex items-center justify-center text-white shadow-lg">
          <Search className="w-6 h-6" />
        </div>

        <h3 className="mt-7 text-xl font-bold text-white">
          SEO & Google Ads
        </h3>

        <p className="mt-3 text-sm text-blue-100/80 leading-relaxed">
          Improve search rankings and run targeted ads that bring quality traffic and real business leads.
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          <span className="px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-400/20 text-xs text-cyan-200">
            SEO
          </span>

          <span className="px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-400/20 text-xs text-cyan-200">
            Ads
          </span>
        </div>
      </motion.div>

      {/* CARD 3 */}
      <motion.div
        whileHover={{ y: -8 }}
        className="rounded-[30px] bg-gradient-to-br from-indigo-500/20 to-blue-500/5 border border-indigo-400/20 p-6 min-h-[250px] backdrop-blur-xl"
      >
        <div className="w-14 h-14 rounded-2xl bg-indigo-500 flex items-center justify-center text-white shadow-lg">
          <Users className="w-6 h-6" />
        </div>

        <h3 className="mt-7 text-xl font-bold text-white">
          Social Media Growth
        </h3>

        <p className="mt-3 text-sm text-blue-100/80 leading-relaxed">
          Build your online presence with engaging social media content, campaigns and audience interaction.
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          <span className="px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-400/20 text-xs text-indigo-200">
            Content
          </span>

          <span className="px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-400/20 text-xs text-indigo-200">
            Engagement
          </span>
        </div>
      </motion.div>

      {/* CARD 4 */}
      <motion.div
        whileHover={{ y: -8 }}
        className="rounded-[30px] bg-gradient-to-br from-sky-500/20 to-blue-500/5 border border-sky-400/20 p-6 min-h-[250px] backdrop-blur-xl"
      >
        <div className="w-14 h-14 rounded-2xl bg-sky-500 flex items-center justify-center text-white shadow-lg">
          <PenTool className="w-6 h-6" />
        </div>

        <h3 className="mt-7 text-xl font-bold text-white">
          Creative Content
        </h3>

        <p className="mt-3 text-sm text-blue-100/80 leading-relaxed">
          We design posts, videos, ad creatives and website content that attract attention and increase conversions.
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          <span className="px-3 py-1 rounded-full bg-sky-500/10 border border-sky-400/20 text-xs text-sky-200">
            Reels
          </span>

          <span className="px-3 py-1 rounded-full bg-sky-500/10 border border-sky-400/20 text-xs text-sky-200">
            Creatives
          </span>
        </div>
      </motion.div>
    </div>

    {/* BOTTOM 2 CARDS */}
    <div className="grid md:grid-cols-2 gap-5 mt-5 relative z-10">

      {/* ANALYTICS */}
      <motion.div
        whileHover={{ y: -8 }}
        className="rounded-[30px] bg-gradient-to-br from-blue-600/20 to-cyan-500/5 border border-blue-500/20 p-7 min-h-[260px] backdrop-blur-xl"
      >
        <div className="w-14 h-14 rounded-2xl bg-blue-600 flex items-center justify-center text-white shadow-lg">
          <LineChart className="w-6 h-6" />
        </div>

        <h3 className="mt-7 text-2xl font-bold text-white">
          Analytics & Reports
        </h3>

        <p className="mt-4 text-sm text-blue-100/80 leading-relaxed max-w-xl">
          Track website traffic, campaign performance and customer behaviour with detailed reports and insights.
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          <span className="px-3 py-1 rounded-full bg-blue-500/10 border border-blue-400/20 text-xs text-blue-200">
            Reports
          </span>

          <span className="px-3 py-1 rounded-full bg-blue-500/10 border border-blue-400/20 text-xs text-blue-200">
            Tracking
          </span>

          <span className="px-3 py-1 rounded-full bg-blue-500/10 border border-blue-400/20 text-xs text-blue-200">
            Insights
          </span>
        </div>
      </motion.div>

      {/* CRO */}
      <motion.div
        whileHover={{ y: -8 }}
        className="rounded-[30px] bg-gradient-to-br from-indigo-600/20 to-cyan-500/5 border border-indigo-500/20 p-7 min-h-[260px] backdrop-blur-xl"
      >
        <div className="w-14 h-14 rounded-2xl bg-indigo-600 flex items-center justify-center text-white shadow-lg">
          <Zap className="w-6 h-6" />
        </div>

        <h3 className="mt-7 text-2xl font-bold text-white">
          Conversion Optimisation
        </h3>

        <p className="mt-4 text-sm text-blue-100/80 leading-relaxed max-w-xl">
          Improve landing pages and customer journeys to turn more visitors into enquiries, sales and leads.
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          <span className="px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-400/20 text-xs text-indigo-200">
            Funnels
          </span>

          <span className="px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-400/20 text-xs text-indigo-200">
            Optimisation
          </span>

          <span className="px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-400/20 text-xs text-indigo-200">
            Growth
          </span>
        </div>
      </motion.div>
    </div>
  </div>
</DMSection>

{/* middle section*/} 
<DMSection eyebrow="" title="">
 <div className="w-screen relative left-1/2 right-1/2 -ml-[50vw] -mr-[50vw] py-2 md:py-3">
  

    {/* VIDEO WRAPPER */}
    <div className="relative overflow-hidden rounded-[30px] md:rounded-[40px] border border-blue-200 bg-black h-[260px] md:h-[400px] lg:h-[560px] shadow-2xl">

      <video
        className="absolute inset-0 w-full h-full object-fill"
        autoPlay
        loop
        muted
        playsInline
      >
        <source src={skylantVideo} type="video/mp4" />
      </video>

      {/* overlay */}
      <div className="absolute inset-0 bg-black/20" />

    </div>

  </div>
</DMSection>





        {/* OUR PROCESS */}
       
{/* OUR PROCESS */}
{/* OUR PROCESS */}
<DMSection
  eyebrow="Our process"
  title="How we drive measurable growth"
>
  <div className="relative overflow-hidden rounded-[40px] border border-blue-100 bg-gradient-to-br from-white via-[#f7fbff] to-[#eef6ff] p-6 md:p-10">

    {/* BG GLOW */}
    <div className="absolute top-0 right-0 w-[350px] h-[350px] bg-blue-400/10 blur-3xl rounded-full" />
    <div className="absolute bottom-0 left-0 w-[280px] h-[280px] bg-cyan-400/10 blur-3xl rounded-full" />

    {/* CENTER ZIGZAG LINE */}
    <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 -translate-x-1/2 z-0">

      <svg
        width="180"
        height="100%"
        viewBox="0 0 180 1200"
        preserveAspectRatio="none"
        className="h-full"
      >
        <path
          d="
          M90 70
          L140 190
          L90 310
          L140 430
          L90 550
          L140 670
          L90 790
          L140 910
          L90 1030
          "
          fill="none"
          stroke="#2563eb"
          strokeWidth="5"
          strokeLinecap="round"
          opacity="0.18"
        />

        {[70, 190, 310, 430, 550, 670, 790, 910, 1030].map((y, i) => (
          <g key={i}>
            <circle cx="90" cy={y} r="12" fill="#2563eb" opacity="0.15" />
            <circle cx="90" cy={y} r="5" fill="#2563eb" />
          </g>
        ))}
      </svg>
    </div>

    {/* CARDS */}
    <div className="relative z-10 flex flex-col -space-y-4 lg:-space-y-16">

      {[
        {
          title: "Research & Discovery",
          desc: "We analyse your business, audience and competitors before planning campaigns.",
          gradient: "from-cyan-500 to-blue-500",
          tag: "Research",
          step: "01",
        },

        {
          title: "Strategy & Planning",
          desc: "We create the right marketing roadmap and campaign strategy for growth.",
          gradient: "from-blue-500 to-indigo-500",
          tag: "Planning",
          step: "02",
        },

        {
          title: "Campaign Launch",
          desc: "Ads, SEO and social campaigns are launched with proper tracking setup.",
          gradient: "from-indigo-500 to-sky-500",
          tag: "Execution",
          step: "03",
        },

        {
          title: "Performance Optimisation",
          desc: "Campaigns are continuously improved using analytics and A/B testing.",
          gradient: "from-sky-500 to-cyan-500",
          tag: "Optimise",
          step: "04",
        },

        {
          title: "Scaling & Reporting",
          desc: "Successful campaigns are scaled with transparent reports and insights.",
          gradient: "from-cyan-500 to-indigo-500",
          tag: "Scaling",
          step: "05",
        },
      ].map((card, i) => (
        <motion.div
          key={card.title}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.08 }}
          className={`flex relative ${
            i % 2 === 0
              ? "justify-start"
              : "justify-end"
          }`}
        >

          {/* CARD */}
          <motion.div
            whileHover={{ y: -5 }}
            className={`
              relative overflow-visible
              w-full lg:w-[46%]
              rounded-[26px]
              border border-blue-100
              bg-white/90
              backdrop-blur-xl
              p-5
              shadow-[0_10px_40px_rgba(37,99,235,0.08)]
              transition-all duration-500
            `}
          >

            {/* TOP BORDER */}
            <div
              className={`absolute top-0 left-0 h-1 w-full rounded-t-full bg-gradient-to-r ${card.gradient}`}
            />

            {/* CONNECTOR */}
            <div
              className={`
                hidden lg:block absolute top-1/2 -translate-y-1/2
                h-[2px] w-10 bg-blue-500/25
                ${
                  i % 2 === 0
                    ? "right-[-40px]"
                    : "left-[-40px]"
                }
              `}
            />

            {/* CONTENT */}
            <div className="flex items-start gap-4">

              {/* STEP */}
              <div
                className={`min-w-[58px] h-[58px] rounded-2xl bg-gradient-to-br ${card.gradient} flex items-center justify-center text-white font-bold text-sm shadow-lg`}
              >
                {card.step}
              </div>

              <div>

                {/* TAG */}
                <div
                  className={`inline-flex px-3 py-1 rounded-full bg-gradient-to-r ${card.gradient} text-white text-[11px] font-semibold`}
                >
                  {card.tag}
                </div>

                {/* TITLE */}
                <h3 className="mt-3 text-lg font-bold text-slate-900">
                  {card.title}
                </h3>

                {/* DESC */}
                <p className="mt-2 text-sm leading-relaxed text-slate-600 max-w-sm">
                  {card.desc}
                </p>

                {/* FOOTER TAG */}
                <div className="mt-4 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100">
                  <CheckCircle2 className="w-3.5 h-3.5 text-blue-600" />
                  <span className="text-[11px] font-medium text-slate-700">
                    Growth Focused
                  </span>
                </div>

              </div>
            </div>
          </motion.div>
        </motion.div>
      ))}
    </div>
  </div>
</DMSection>

        {/* FAQ */}
        {/* FAQ */}
{/* FAQ */}
{/* FAQ */}
{/* FAQ */}
<DMSection
  eyebrow="FAQ"
  title="Questions people usually ask"
>
  <div className="relative overflow-hidden rounded-[36px] border border-blue-500/10 bg-gradient-to-br from-[#07111f] via-[#0b1830] to-[#0d1d3b] p-5 md:p-8">

    {/* BG GLOW */}
    <div className="absolute top-0 left-0 w-[300px] h-[300px] bg-blue-500/10 blur-3xl rounded-full" />
    <div className="absolute bottom-0 right-0 w-[280px] h-[280px] bg-cyan-500/10 blur-3xl rounded-full" />

    <div className="relative z-10 flex flex-col gap-4">

      {[
        {
          q: "How long does digital marketing take to show results?",
          a: "Paid ads can start generating traffic and leads within a few weeks, while SEO and content marketing usually take a few months to build strong long-term growth.",
        },

        {
          q: "Which marketing channels are best for my business?",
          a: "The right channels depend on your goals, audience and budget. We help choose the best mix of SEO, paid ads, social media and content marketing.",
        },

        {
          q: "Will I receive reports and campaign updates?",
          a: "Yes. You receive regular reports with traffic, leads, campaign performance and optimisation insights so you always know what is working.",
        },

        {
          q: "Do you also create content and ad creatives?",
          a: "Absolutely. We create ad creatives, reels, social media content, landing pages and marketing assets designed for engagement and conversions.",
        },
      ].map((item, i) => (
        <motion.details
          key={item.q}
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.05 }}
          className="group overflow-hidden rounded-[24px] border border-blue-400/10 bg-gradient-to-r from-blue-500/10 via-blue-500/5 to-cyan-500/10 backdrop-blur-xl"
        >

          {/* QUESTION */}
          <summary className="list-none cursor-pointer px-5 py-5 md:px-6 flex items-center justify-between gap-5">

            <h3 className="text-[16px] md:text-[18px] font-semibold text-white leading-snug">
              {item.q}
            </h3>

            {/* PLUS */}
            <div className="relative min-w-[32px] h-8 rounded-full bg-white/10 border border-white/10 flex items-center justify-center">
              <span className="text-white text-lg leading-none group-open:rotate-45 transition-transform duration-300">
                +
              </span>
            </div>
          </summary>

          {/* ANSWER */}
          <div className="px-5 md:px-6 pb-5">
            <div className="rounded-[18px] border border-blue-400/10 bg-gradient-to-br from-[#102348] to-[#0d1c38] p-5">

              <p className="text-[14px] md:text-[15px] leading-relaxed text-blue-100/80">
                {item.a}
              </p>

            </div>
          </div>
        </motion.details>
      ))}
    </div>
  </div>
</DMSection>
        {/* FINAL CTA */}
        <section className="py-20">
          <div className="max-w-5xl mx-auto px-6 lg:px-8">
            <div className="relative p-10 lg:p-16 rounded-3xl bg-gradient-to-br from-primary/10 via-card to-card border border-primary/30 text-center overflow-hidden">
              <div className="relative">
                <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">
                  Ready to grow? <span className="text-gradient-aurora">Let's build your plan.</span>
                </h2>
                <p className="text-muted-foreground mb-6 max-w-xl mx-auto">
                  Share your goals and we'll send back a recommended channel mix, budget and 90-day roadmap within 24 hours.
                </p>
                <Link
                  to="/enquiry"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-gradient-aurora text-white font-semibold shadow-glow hover:shadow-elevated transition-smooth hover:scale-105"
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

function DMSection({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="py-6 md:py-8 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-10"
        >
          <span className="inline-block text-base font-bold uppercase tracking-widest text-primary mb-2">
            {eyebrow}
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">{title}</h2>
        </motion.div>
        {children}
      </div>
    </section>
  );
}

function DMCard({
  index,
  icon,
  title,
  desc,
}: {
  index: number;
  icon: React.ReactNode;
  title: string;
  desc: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.06 }}
      whileHover={{ y: -4 }}
      className="p-6 rounded-2xl bg-card border border-border hover:border-primary/40 hover:shadow-elevated transition-smooth group"
    >
      <div className="w-11 h-11 rounded-xl bg-gradient-aurora flex items-center justify-center text-white shadow-glow-sm mb-3 group-hover:scale-110 transition-spring">
        {icon}
      </div>
      <h3 className="font-display font-bold text-lg mb-1 text-foreground">{title}</h3>
      <p className="text-sm text-muted-foreground">{desc}</p>
    </motion.div>
  );
}
