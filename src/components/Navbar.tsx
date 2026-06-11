import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Menu, X, Code2, Megaphone } from "lucide-react";
import { MarketingModal } from "@/components/MarketingModal";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [marketingOpen, setMarketingOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    handler();
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const openMarketing = () => {
    setMarketingOpen(true);
    setOpenDropdown(null);
    setMobileOpen(false);
  };

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-smooth ${
          scrolled
            ? "bg-blue-100 shadow-elevated py-1"
            : "bg-blue-100 py-2"
        }`}
      >
        <nav className="max-w-7xl mx-auto px-5 lg:px-8 h-[70px] flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group shrink-0">
            {/* <div className="relative w-20 h-20 group-hover:scale-105 transition-spring">
              <svg viewBox="0 0 64 64" className="w-20 h-20">
                <defs>
                  <linearGradient id="logoHex" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="oklch(0.68 0.20 255)" />
                    <stop offset="55%" stopColor="oklch(0.46 0.25 264)" />
                    <stop offset="100%" stopColor="oklch(0.38 0.22 270)" />
                  </linearGradient>
                </defs>

                <path d="M32 3 L57 17 L57 47 L32 61 L7 47 L7 17 Z" fill="url(#logoHex)" />

                <text
                  x="32"
                  y="40"
                  textAnchor="middle"
                  fontFamily="'Space Grotesk', system-ui, sans-serif"
                  fontWeight="800"
                  fontSize="22"
                  fill="white"
                  stroke="oklch(0.38 0.22 270)"
                  strokeWidth="1.2"
                >
                  SKY
                </text>
              </svg>
            </div> */}

            <div className="flex flex-col leading-none">
              <div className="flex items-baseline gap-1">
                <span className="font-display font-extrabold text-[34px] text-blue-600">
                  Skylant
                </span>
                {/* <span className="font-display font-extrabold text-[34px] text-blue-600 tracking-wide">
                  lant
                </span> */}
              </div>
              <span className="text-[12px] uppercase tracking-[0.30em] text-muted-foreground font-semibold mt-1.5">
                Tech Solutions
              </span>
            </div>
          </Link>

          {/* Desktop nav */}
          <div className="hidden xl:flex items-center gap-2">
            <NavLink to="/">Home</NavLink>
            <ServicesDropdown
              isOpen={openDropdown === "services"}
              onToggle={(o) => setOpenDropdown(o ? "services" : null)}
              onOpenMarketing={openMarketing}
            />
            <NavLink to="/training">Training</NavLink>
            <NavLink to="/about">About</NavLink>
            <NavLink to="/blog">Blog</NavLink>
            <NavLink to="/contact">Contact</NavLink>
          </div>

          {/* CTA */}
          <div className="hidden xl:flex items-center gap-3">
            <Link
              to="/enquiry"
              className="px-7 py-3 rounded-full bg-blue-950 text-white font-semibold text-[16px] shadow-glow hover:shadow-elevated hover:scale-105 active:scale-95 transition-spring"
            >
              Enquiry Now
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            className="xl:hidden p-2 text-foreground"
            onClick={() => setMobileOpen((o) => !o)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
          </button>
        </nav>

        {/* Mobile menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="xl:hidden glass-strong overflow-hidden"
            >
              <div className="px-6 py-6 flex flex-col gap-2">
                <MobileLink to="/" onClick={() => setMobileOpen(false)}>Home</MobileLink>
                <div className="px-4 pt-2 pb-1 text-xs uppercase tracking-widest text-primary-glow font-bold">Services</div>
                <MobileLink to="/services/web-development" onClick={() => setMobileOpen(false)}>Web Development</MobileLink>
                <MobileLink to="/services/digital-marketing" onClick={() => setMobileOpen(false)}>Digital Marketing</MobileLink>
                <MobileLink to="/training" onClick={() => setMobileOpen(false)}>Training</MobileLink>
                <MobileLink to="/about" onClick={() => setMobileOpen(false)}>About</MobileLink>
                <MobileLink to="/blog" onClick={() => setMobileOpen(false)}>
                   Blog
                </MobileLink>
                <MobileLink to="/contact" onClick={() => setMobileOpen(false)}>Contact</MobileLink>
                <Link
                  to="/enquiry"
                  onClick={() => setMobileOpen(false)}
                  className="mt-3 px-5 py-3 rounded-full bg-blue-950 text-white font-semibold text-center shadow-glow-sm"
                >
                  Enquiry Now
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>

      <MarketingModal open={marketingOpen} onClose={() => setMarketingOpen(false)} />
    </>
  );
}

function NavLink({ to, children }: { to: string; children: React.ReactNode }) {
  return (
    <Link
      to={to}
      className="px-6 py-3 text-[18px] font-semibold text-foreground/80 hover:text-foreground transition-smooth relative group"
      activeProps={{ className: "text-foreground" }}
    >
      {children}
      <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-0 h-[3px] rounded-full bg-gradient-aurora group-hover:w-10 transition-all duration-300" />
    </Link>
  );
}

function MobileLink({ to, children, onClick }: { to: string; children: React.ReactNode; onClick: () => void }) {
  return (
    <Link
      to={to}
      onClick={onClick}
      className="px-4 py-3 text-lg font-semibold text-foreground hover:bg-primary/10 rounded-lg transition-smooth"
    >
      {children}
    </Link>
  );
}

function ServicesDropdown({
  isOpen,
  onToggle,
}: {
  isOpen: boolean;
  onToggle: (open: boolean) => void;
  onOpenMarketing: () => void;
}) {
  return (
    <div
      className="relative"
      onMouseEnter={() => onToggle(true)}
      onMouseLeave={() => onToggle(false)}
    >
      <button
        className="px-6 py-3 text-[18px] font-semibold text-foreground/80 hover:text-foreground transition-smooth flex items-center gap-1"
        onClick={() => onToggle(!isOpen)}
      >
        Services
        <ChevronDown
          className={`w-5 h-5 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
        />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-80 glass-strong rounded-2xl p-2 shadow-elevated"
          >
            <Link
              to="/services/web-development"
              className="flex items-start gap-3 px-3 py-3 rounded-xl hover:bg-primary/10 transition-smooth group"
            >
              <div className="shrink-0 w-10 h-10 rounded-lg bg-gradient-primary flex items-center justify-center text-primary-foreground shadow-glow-sm group-hover:scale-110 transition-spring">
                <Code2 className="w-5 h-5" />
              </div>
              <div className="flex-1">
                <div className="text-sm font-semibold text-foreground">Web Development</div>
                <div className="text-xs text-muted-foreground">Websites, web apps & e-commerce</div>
              </div>
            </Link>

            <Link
              to="/services/digital-marketing"
              className="w-full flex items-start gap-3 px-3 py-3 rounded-xl hover:bg-primary/10 transition-smooth group text-left"
            >
              <div className="shrink-0 w-10 h-10 rounded-lg bg-gradient-sunset flex items-center justify-center text-white shadow-glow-sm group-hover:scale-110 transition-spring">
                <Megaphone className="w-5 h-5" />
              </div>
              <div className="flex-1">
                <div className="text-sm font-semibold text-foreground">Digital Marketing</div>
                <div className="text-xs text-muted-foreground">Full landing page — explore all 9 channels</div>
              </div>
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}