import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { motion } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { AIChatbot } from "@/components/AIChatbot";
import { Mail, Phone, MapPin, Send, Sparkles, CheckCircle2 } from "lucide-react";
import { HeroBg } from "@/components/HeroBg";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Skylant" },
      { name: "description", content: "Get in touch with Skylant for services, training enquiries, and partnerships." },
      { property: "og:title", content: "Contact — Skylant" },
      { property: "og:description", content: "Reach out — we typically respond within a few hours." },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", phone: "", service: "Web Development", message: "" });

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
    setForm({ name: "", email: "", phone: "", service: "Web Development", message: "" });
  };

  return (
    <div>
      <Navbar />
      <main>
        <section className="relative pt-36 pb-20 overflow-hidden">
          <HeroBg />

          <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 grid lg:grid-cols-2 gap-12">
            {/* LEFT: info */}
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-xs font-semibold tracking-widest uppercase text-primary mb-5">
                <Sparkles className="w-3.5 h-3.5" /> Get in touch
              </span>
              <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-5">
                Let’s create the future with <span className="text-gradient-primary">AI and innovation.</span>
              </h1>
              <p className="text-muted-foreground mb-10 text-lg max-w-md">
                Whether it's a new project, training enquiry, or partnership — drop us a line.
              </p>

              <div className="space-y-4">
                {[
                  { icon: Mail, label: "hello@skylant.in", sub: "Drop us an email anytime" },
                  { icon: Phone, label: "+91 98765 43210", sub: "Mon–Sat, 10am–7pm IST" },
                  { icon: MapPin, label: "Bengaluru, India", sub: "Working globally, remote-first" },
                ].map((c) => (
                  <div key={c.label} className="flex items-start gap-4 p-4 rounded-2xl glass border border-primary/15 hover:border-primary/40 hover-lift">
                    <div className="w-12 h-12 rounded-xl bg-gradient-primary flex items-center justify-center shadow-glow-sm shrink-0">
                      <c.icon className="w-5 h-5 text-primary-foreground" />
                    </div>
                    <div>
                      <div className="font-semibold">{c.label}</div>
                      <div className="text-xs text-muted-foreground">{c.sub}</div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* RIGHT: form */}
            <motion.form
              onSubmit={onSubmit}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="p-8 rounded-3xl glass-strong border border-primary/30 shadow-elevated space-y-4"
            >
              <Field label="Your Name" value={form.name} onChange={(v) => setForm({ ...form, name: v })} required />
              <div className="grid sm:grid-cols-2 gap-4">
                <Field label="Email" type="email" value={form.email} onChange={(v) => setForm({ ...form, email: v })} required />
                <Field label="Phone" type="tel" value={form.phone} onChange={(v) => setForm({ ...form, phone: v })} />
              </div>

              <div>
                <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Service Interest</label>
                <select
                  value={form.service}
                  onChange={(e) => setForm({ ...form, service: e.target.value })}
                  className="w-full bg-input/60 border border-primary/20 rounded-xl px-4 py-3 text-foreground focus:outline-none focus:border-primary focus:shadow-glow-sm transition-smooth"
                >
                  {["Web Development", "Digital Marketing", "AI Solutions", "Training & Internship", "Other"].map((s) => (
                    <option key={s} className="bg-surface">{s}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Message</label>
                <textarea
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  rows={4}
                  required
                  className="w-full bg-input/60 border border-primary/20 rounded-xl px-4 py-3 text-foreground focus:outline-none focus:border-primary focus:shadow-glow-sm transition-smooth resize-none"
                  placeholder="Tell us about your project or learning goals…"
                />
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-xl bg-gradient-primary text-primary-foreground font-semibold shadow-glow-sm hover:shadow-glow transition-smooth hover:scale-[1.02] active:scale-95"
              >
                {submitted ? (
                  <>
                    <CheckCircle2 className="w-5 h-5" /> Message sent!
                  </>
                ) : (
                  <>
                    Send Message <Send className="w-4 h-4" />
                  </>
                )}
              </button>
            </motion.form>
          </div>
        </section>
      </main>
      <Footer />
      <AIChatbot />
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
  type = "text",
  required,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">{label}{required && " *"}</label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required={required}
        className="w-full bg-input/60 border border-primary/20 rounded-xl px-4 py-3 text-foreground focus:outline-none focus:border-primary focus:shadow-glow-sm transition-smooth"
      />
    </div>
  );
}
