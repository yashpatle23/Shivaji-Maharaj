import { motion, AnimatePresence } from "framer-motion";
import { Link } from "@tanstack/react-router";
import { X, ArrowRight, Sparkles } from "lucide-react";
import { useEffect } from "react";
import { marketingCategories } from "@/lib/marketing-categories";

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

interface MarketingModalProps {
  open: boolean;
  onClose: () => void;
}

export function MarketingModal({ open, onClose }: MarketingModalProps) {
  // Close on ESC
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          className="fixed inset-0 z-[200] bg-foreground/50 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ type: "spring", damping: 22, stiffness: 240 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-5xl my-8 glass-strong rounded-3xl border border-white/30 shadow-elevated overflow-hidden"
          >
            {/* Decorative gradient header */}
            <div className="relative px-6 md:px-10 pt-8 pb-6 bg-gradient-aurora">
              <div className="absolute inset-0 opacity-20"
                style={{
                  backgroundImage:
                    "radial-gradient(circle at 20% 30%, rgba(255,255,255,0.4), transparent 50%), radial-gradient(circle at 80% 60%, rgba(255,255,255,0.3), transparent 50%)",
                }}
              />
              <button
                onClick={onClose}
                aria-label="Close"
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/20 hover:bg-white/30 backdrop-blur-md border border-white/30 flex items-center justify-center text-white transition-smooth"
              >
                <X className="w-4 h-4" />
              </button>
              <div className="relative">
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-[11px] font-bold uppercase tracking-widest text-white">
                  <Sparkles className="w-3 h-3" /> Digital Marketing
                </span>
                <h2 className="font-display text-2xl md:text-3xl font-bold text-white mt-3">
                  Pick your growth channel
                </h2>
                <p className="text-white/85 text-sm md:text-base mt-1 max-w-xl">
                  Choose a channel to open its dedicated full service page.
                </p>
              </div>
            </div>

            {/* Grid of subcategories */}
            <div className="p-5 md:p-7 max-h-[58vh] overflow-y-auto">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {marketingCategories.map((cat, i) => {
                  const Icon = cat.icon;
                  const route = categoryRoutes[cat.slug as keyof typeof categoryRoutes];

                  if (!route) return null;

                  return (
                    <motion.div
                      key={cat.slug}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.05 + i * 0.025 }}
                    >
                      <Link
                        to={route}
                        onClick={onClose}
                        className="group relative block p-4 rounded-2xl bg-card border border-border hover:border-primary/50 hover:shadow-glow-sm transition-smooth h-full overflow-hidden"
                      >
                        <div className="relative z-10 flex items-start gap-3">
                          <div className={`shrink-0 w-11 h-11 rounded-xl flex items-center justify-center text-white shadow-glow-sm group-hover:scale-110 transition-spring ${
                            cat.accent === "violet" ? "bg-gradient-violet" :
                            cat.accent === "pink" || cat.accent === "orange" ? "bg-gradient-sunset" :
                            cat.accent === "teal" ? "bg-gradient-ocean" :
                            "bg-gradient-primary"
                          }`}>
                            <Icon className="w-5 h-5" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="font-semibold text-foreground text-sm group-hover:text-primary transition-smooth flex items-center gap-1">
                              {cat.name}
                              <ArrowRight className="w-3.5 h-3.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                            </div>
                            <div className="text-xs text-muted-foreground mt-0.5 line-clamp-2">{cat.tagline}</div>
                          </div>
                        </div>
                        <div className="absolute inset-0 bg-gradient-to-br from-primary/0 to-primary/0 group-hover:from-primary/5 group-hover:to-primary/10 transition-smooth" />
                      </Link>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {/* Footer CTA */}
            <div className="px-6 md:px-10 py-5 border-t border-border bg-surface flex flex-col sm:flex-row items-center justify-between gap-3">
              <p className="text-sm text-muted-foreground text-center sm:text-left">
                Not sure which channel? <span className="text-foreground font-medium">We'll recommend the right mix.</span>
              </p>
              <Link
                to="/enquiry"
                onClick={onClose}
                className="px-5 py-2.5 rounded-full bg-gradient-primary text-primary-foreground text-sm font-semibold shadow-glow-sm hover:shadow-glow transition-smooth hover:scale-105 inline-flex items-center gap-2"
              >
                Talk to us <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
