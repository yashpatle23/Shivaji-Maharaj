import { createFileRoute } from "@tanstack/react-router";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Sparkles, ArrowRight, CheckCircle2, Briefcase } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { AIChatbot } from "@/components/AIChatbot";
import { HeroBg } from "@/components/HeroBg";

export const Route = createFileRoute("/enquiry")({
  head: () => ({
    meta: [
      { title: "Enquiry — Skylant" },
      { name: "description", content: "Tell us about your project — service, requirements and budget. We respond within 24 hours." },
      { property: "og:title", content: "Enquiry — Skylant" },
      { property: "og:description", content: "Start a project with Skylant in minutes." },
    ],
  }),
  component: EnquiryPage,
});

const serviceOptions = [
  "Web Development",
  "Digital Marketing",
  "AI Solutions",
  "E-commerce",
  "Training & Internships",
  "Branding & Design",
];

const timelineOptions = ["ASAP", "1 month", "2-3 months", "Flexible"];

function EnquiryPage() {
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    phone: "",
    service: "",
    requirement: "",
    budget: 1.5,
    timeline: "1 month",
  });

  const update = <K extends keyof typeof form>(key: K, value: (typeof form)[K]) =>
    setForm((f) => ({ ...f, [key]: value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const budgetLabel =
    form.budget < 1 ? `< ₹1 Lakh` :
    form.budget >= 25 ? `₹25 Lakh+` :
    `₹${form.budget.toFixed(1)} Lakh`;

  return (
    <div>
      <Navbar />
      <main>
        <section className="relative pt-32 pb-20 overflow-hidden min-h-screen">
          <HeroBg />

          <div className="relative max-w-3xl mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center mb-10"
            >
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass border border-primary/30 text-xs font-semibold tracking-widest uppercase text-primary-glow mb-5">
                <Briefcase className="w-3.5 h-3.5" /> Project Enquiry
              </span>
              <h1 className="text-4xl md:text-5xl font-bold mb-4">
                Let's <span className="text-gradient-primary">build something great.</span>
              </h1>
              <p className="text-muted-foreground max-w-xl mx-auto">
                Share your project details — we'll come back with a roadmap, timeline and price within 24 hours.
              </p>
            </motion.div>

            <AnimatePresence mode="wait">
              {!submitted ? (
                <motion.form
                  key="form"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  onSubmit={handleSubmit}
                  className="glass-strong rounded-3xl border border-primary/30 shadow-elevated p-6 md:p-10"
                >
                  {/* Step indicator */}
                  <div className="flex items-center gap-2 mb-8">
                    {[1, 2, 3].map((s) => (
                      <div key={s} className="flex-1">
                        <div
                          className={`h-1.5 rounded-full transition-all duration-500 ${
                            step >= s ? "bg-gradient-primary" : "bg-primary/15"
                          }`}
                        />
                        <div className="text-[11px] mt-2 text-muted-foreground font-semibold">
                          Step {s} {s === 1 ? "· You" : s === 2 ? "· Project" : "· Budget"}
                        </div>
                      </div>
                    ))}
                  </div>

                  <AnimatePresence mode="wait">
                    {step === 1 && (
                      <motion.div
                        key="step1"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="space-y-5"
                      >
                        <Field label="Your name" required>
                          <input
                            required
                            value={form.name}
                            onChange={(e) => update("name", e.target.value)}
                            placeholder="Jane Doe"
                            className="w-full px-4 py-3 rounded-xl bg-background border border-primary/20 focus:border-primary focus:ring-2 focus:ring-primary/20 transition-smooth outline-none"
                          />
                        </Field>
                        <div className="grid md:grid-cols-2 gap-5">
                          <Field label="Email" required>
                            <input
                              required
                              type="email"
                              value={form.email}
                              onChange={(e) => update("email", e.target.value)}
                              placeholder="jane@company.com"
                              className="w-full px-4 py-3 rounded-xl bg-background border border-primary/20 focus:border-primary focus:ring-2 focus:ring-primary/20 transition-smooth outline-none"
                            />
                          </Field>
                          <Field label="Phone">
                            <input
                              type="tel"
                              value={form.phone}
                              onChange={(e) => update("phone", e.target.value)}
                              placeholder="+91 98765 43210"
                              className="w-full px-4 py-3 rounded-xl bg-background border border-primary/20 focus:border-primary focus:ring-2 focus:ring-primary/20 transition-smooth outline-none"
                            />
                          </Field>
                        </div>
                        <Field label="Company / Brand">
                          <input
                            value={form.company}
                            onChange={(e) => update("company", e.target.value)}
                            placeholder="Acme Inc."
                            className="w-full px-4 py-3 rounded-xl bg-background border border-primary/20 focus:border-primary focus:ring-2 focus:ring-primary/20 transition-smooth outline-none"
                          />
                        </Field>
                      </motion.div>
                    )}

                    {step === 2 && (
                      <motion.div
                        key="step2"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="space-y-5"
                      >
                        <Field label="Service required" required>
                          <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                            {serviceOptions.map((s) => (
                              <button
                                type="button"
                                key={s}
                                onClick={() => update("service", s)}
                                className={`px-3 py-2.5 rounded-xl border text-sm font-medium text-left transition-smooth ${
                                  form.service === s
                                    ? "bg-gradient-primary text-primary-foreground border-transparent shadow-glow-sm"
                                    : "bg-background border-primary/20 text-foreground hover:border-primary/50"
                                }`}
                              >
                                {s}
                              </button>
                            ))}
                          </div>
                        </Field>
                        <Field label="Project requirements" required>
                          <textarea
                            required
                            value={form.requirement}
                            onChange={(e) => update("requirement", e.target.value)}
                            rows={5}
                            placeholder="Tell us what you'd like to build, key features, and any references…"
                            className="w-full px-4 py-3 rounded-xl bg-background border border-primary/20 focus:border-primary focus:ring-2 focus:ring-primary/20 transition-smooth outline-none resize-none"
                          />
                        </Field>
                      </motion.div>
                    )}

                    {step === 3 && (
                      <motion.div
                        key="step3"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="space-y-7"
                      >
                        <div>
                          <div className="flex items-end justify-between mb-3">
                            <label className="text-sm font-semibold text-foreground">Budget</label>
                            <span className="text-2xl font-bold text-gradient-primary">{budgetLabel}</span>
                          </div>
                          <input
                            type="range"
                            min={0.5}
                            max={25}
                            step={0.5}
                            value={form.budget}
                            onChange={(e) => update("budget", parseFloat(e.target.value))}
                            className="w-full h-2 bg-primary/15 rounded-full appearance-none cursor-pointer accent-primary"
                          />
                          <div className="flex justify-between text-[11px] text-muted-foreground mt-2">
                            <span>₹50K</span>
                            <span>₹25 Lakh+</span>
                          </div>
                        </div>

                        <Field label="Timeline">
                          <div className="grid grid-cols-4 gap-2">
                            {timelineOptions.map((t) => (
                              <button
                                type="button"
                                key={t}
                                onClick={() => update("timeline", t)}
                                className={`px-3 py-2.5 rounded-xl border text-sm font-medium transition-smooth ${
                                  form.timeline === t
                                    ? "bg-gradient-primary text-primary-foreground border-transparent shadow-glow-sm"
                                    : "bg-background border-primary/20 text-foreground hover:border-primary/50"
                                }`}
                              >
                                {t}
                              </button>
                            ))}
                          </div>
                        </Field>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Nav buttons */}
                  <div className="flex items-center justify-between mt-8">
                    <button
                      type="button"
                      onClick={() => setStep((s) => Math.max(1, s - 1))}
                      disabled={step === 1}
                      className="px-5 py-2.5 rounded-full text-sm font-semibold text-muted-foreground hover:text-foreground disabled:opacity-30 disabled:cursor-not-allowed transition-smooth"
                    >
                      ← Back
                    </button>
                    {step < 3 ? (
                      <button
                        type="button"
                        onClick={() => setStep((s) => s + 1)}
                        className="px-6 py-3 rounded-full bg-gradient-primary text-primary-foreground font-semibold shadow-glow-sm hover:shadow-glow transition-smooth hover:scale-105 inline-flex items-center gap-2"
                      >
                        Continue <ArrowRight className="w-4 h-4" />
                      </button>
                    ) : (
                      <button
                        type="submit"
                        className="px-6 py-3 rounded-full bg-gradient-primary text-primary-foreground font-semibold shadow-glow-sm hover:shadow-glow transition-smooth hover:scale-105 inline-flex items-center gap-2"
                      >
                        Submit enquiry <Sparkles className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </motion.form>
              ) : (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="glass-strong rounded-3xl border border-primary/30 shadow-elevated p-10 text-center"
                >
                  <motion.div
                    initial={{ scale: 0, rotate: -45 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ type: "spring", damping: 12, delay: 0.1 }}
                    className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-primary flex items-center justify-center shadow-glow"
                  >
                    <CheckCircle2 className="w-10 h-10 text-primary-foreground" />
                  </motion.div>
                  <h2 className="text-3xl font-bold mb-3">Enquiry received! 🎉</h2>
                  <p className="text-muted-foreground max-w-md mx-auto mb-6">
                    Thank you, {form.name || "there"}. Our team will review your{" "}
                    <span className="text-foreground font-semibold">{form.service || "project"}</span>{" "}
                    requirement and respond within 24 hours.
                  </p>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setStep(1);
                      setForm({
                        name: "", email: "", company: "", phone: "",
                        service: "", requirement: "", budget: 1.5, timeline: "1 month",
                      });
                    }}
                    className="px-6 py-3 rounded-full glass border border-primary/30 text-foreground font-semibold hover:border-primary/60 transition-smooth"
                  >
                    Submit another enquiry
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </section>
      </main>
      <Footer />
      <AIChatbot />
    </div>
  );
}

function Field({ label, required, children }: { label: string; required?: boolean; children: React.ReactNode }) {
  return (
    <div>
      <label className="block text-sm font-semibold text-foreground mb-2">
        {label} {required && <span className="text-primary">*</span>}
      </label>
      {children}
    </div>
  );
}
