import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, CheckCircle2, Sparkles, Wrench, Workflow, Zap } from "lucide-react";
import { type ReactNode } from "react";
import { AIChatbot } from "@/components/AIChatbot";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { HeroBg } from "@/components/HeroBg";
import { type MarketingCategory, marketingCategories } from "@/lib/marketing-categories";

type MarketingServicePageProps = {
  category: MarketingCategory;
};

export function MarketingServicePage({ category: cat }: MarketingServicePageProps) {
  const Icon = cat.icon;
  const accentGradient = getAccentGradient(cat.accent);

  return (
    <div>
      <Navbar />
      <main>
        <section className="relative pt-32 pb-16 md:pb-20 overflow-hidden">
          <HeroBg />

          <div className="relative z-10 max-w-5xl mx-auto px-6 lg:px-8">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-smooth mb-6"
            >
              <ArrowLeft className="w-4 h-4" /> Back to home
            </Link>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="flex flex-col md:flex-row items-start gap-6"
            >
              <div className={`shrink-0 w-16 h-16 md:w-20 md:h-20 rounded-2xl ${accentGradient} flex items-center justify-center text-primary-foreground shadow-glow`}>
                <Icon className="w-8 h-8 md:w-10 md:h-10" />
              </div>
              <div className="flex-1">
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass border border-primary/30 text-[11px] font-bold uppercase tracking-widest text-primary-glow">
                  <Sparkles className="w-3 h-3" /> Digital Marketing
                </span>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight tracking-tight mt-3">
                  <span className="text-foreground">{cat.name}</span>
                </h1>
                <p className="text-lg md:text-xl text-muted-foreground mt-3 max-w-2xl">{cat.tagline}</p>
              </div>
            </motion.div>
          </div>
        </section>

        <section className="py-12 md:py-16">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="p-7 md:p-10 rounded-3xl glass-strong border border-primary/20"
            >
              <span className="inline-block text-xs font-bold uppercase tracking-widest text-primary-glow mb-2">
                Description
              </span>
              <h2 className="text-2xl md:text-3xl font-bold mb-4">Full service overview</h2>
              <p className="text-base md:text-lg text-foreground/85 leading-relaxed">{cat.description}</p>
            </motion.div>
          </div>
        </section>

        <section className="py-12 md:py-16 bg-surface/40">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <SectionIntro eyebrow="What We Do" title="Focused execution" description="Clear deliverables handled by a specialist team." />
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {cat.whatWeDo.map((item, i) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  className="p-5 rounded-2xl bg-card border border-border hover:border-primary/40 hover:shadow-glow-sm transition-smooth flex items-start gap-3"
                >
                  <div className={`shrink-0 w-9 h-9 rounded-lg ${accentGradient} flex items-center justify-center text-primary-foreground`}>
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <span className="font-medium text-foreground">{item}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-12 md:py-16">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <SectionIntro eyebrow="Tools / Platforms" title="Platforms we use" icon={<Wrench className="w-3.5 h-3.5" />} />
            <div className="flex flex-wrap gap-3">
              {cat.tools.map((tool, i) => (
                <motion.div
                  key={tool}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.04, type: "spring", damping: 14 }}
                  className="px-4 py-2.5 rounded-full glass border border-primary/25 text-sm font-semibold text-foreground hover:border-primary/50 hover:scale-105 transition-smooth"
                >
                  {tool}
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-12 md:py-20 bg-surface/40">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <SectionIntro
              eyebrow="Strategy / Process"
              title="How we work"
              description="A practical four-phase process with clear checkpoints and reporting."
              icon={<Workflow className="w-3.5 h-3.5" />}
            />
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
              {cat.process.map((step, i) => (
                <motion.div
                  key={step.step}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="relative p-6 rounded-2xl bg-card border border-border hover:border-primary/40 hover:-translate-y-1 transition-smooth shadow-card"
                >
                  <div className={`absolute -top-4 left-6 w-10 h-10 rounded-xl ${accentGradient} flex items-center justify-center text-primary-foreground font-bold shadow-glow-sm`}>
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <h3 className="font-display font-bold text-lg mt-4 mb-2">{step.step}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{step.detail}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-12 md:py-16">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <SectionIntro eyebrow="Benefits" title="Why it matters" icon={<Zap className="w-3.5 h-3.5" />} />
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {cat.benefits.map((benefit, i) => (
                <motion.div
                  key={benefit}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.06 }}
                  className={`p-5 rounded-2xl text-primary-foreground ${accentGradient} shadow-glow-sm hover:scale-105 transition-spring`}
                >
                  <CheckCircle2 className="w-6 h-6 mb-2 opacity-90" />
                  <div className="font-semibold leading-snug">{benefit}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 md:py-24">
          <div className="max-w-5xl mx-auto px-6 lg:px-8">
            <div className="relative p-10 lg:p-16 rounded-3xl glass-strong border border-primary/30 text-center overflow-hidden">
              <div className="absolute inset-0 bg-gradient-aurora opacity-10" />
              <div className="relative">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">
                  Ready to grow with <span className="text-gradient-aurora">{cat.name}</span>?
                </h2>
                <p className="text-muted-foreground mb-7 max-w-xl mx-auto">
                  Tell us your goals and we’ll send back a tailored plan within 24 hours.
                </p>
                <div className="flex flex-wrap gap-3 justify-center">
                  <Link
                    to="/enquiry"
                    className="px-7 py-3.5 rounded-full bg-gradient-aurora text-primary-foreground font-semibold shadow-glow hover:shadow-elevated transition-smooth hover:scale-105 inline-flex items-center gap-2"
                  >
                    Get Started <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    to="/contact"
                    className="px-7 py-3.5 rounded-full glass border border-primary/30 text-foreground font-semibold hover:border-primary/60 transition-smooth hover:scale-105"
                  >
                    Contact us
                  </Link>
                </div>
              </div>
            </div>

            <div className="mt-12">
              <h3 className="text-lg font-bold mb-4">Explore other channels</h3>
              <div className="flex flex-wrap gap-2">
                {marketingCategories
                  .filter((c) => c.slug !== cat.slug)
                  .map((c) => (
                    <Link
                      key={c.slug}
                      to="/services/digital-marketing/$slug"
                      params={{ slug: c.slug }}
                      className="px-4 py-2 rounded-full bg-card border border-border text-sm font-medium hover:border-primary/40 hover:text-primary transition-smooth"
                    >
                      {c.name}
                    </Link>
                  ))}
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

function SectionIntro({
  eyebrow,
  title,
  description,
  icon,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  icon?: ReactNode;
}) {
  return (
    <div className="mb-10 max-w-2xl">
      <span className="text-xs font-bold uppercase tracking-widest text-primary-glow mb-2 inline-flex items-center gap-1.5">
        {icon} {eyebrow}
      </span>
      <h2 className="text-3xl md:text-4xl font-bold">{title}</h2>
      {description ? <p className="text-muted-foreground mt-3">{description}</p> : null}
    </div>
  );
}

function getAccentGradient(accent: MarketingCategory["accent"]) {
  if (accent === "violet") return "bg-gradient-violet";
  if (accent === "pink" || accent === "orange") return "bg-gradient-sunset";
  if (accent === "teal") return "bg-gradient-ocean";
  return "bg-gradient-primary";
}
