import { Link } from "@tanstack/react-router";
import { Sparkles, Mail, Phone, MapPin, Linkedin, Twitter, Instagram, Github } from "lucide-react";

// Navy blue footer palette
const NAVY = "#0b1733";
const NAVY_DEEP = "#060f24";

export function Footer() {
  return (
    <footer
      className="relative mt-20 overflow-hidden text-white"
      style={{
        background: `linear-gradient(180deg, ${NAVY} 0%, ${NAVY_DEEP} 100%)`,
      }}
    >
      {/* Subtle ambient blue glows on navy */}
      <div className="absolute inset-0 pointer-events-none opacity-60">
        <div className="absolute -top-32 -left-20 w-[520px] h-[420px] rounded-full bg-[#1d4ed8]/30 blur-[140px]" />
        <div className="absolute -bottom-32 -right-20 w-[520px] h-[420px] rounded-full bg-[#60a5fa]/20 blur-[140px]" />
      </div>

      {/* Top hairline gradient */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#60a5fa]/60 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-5 gap-6 sm:gap-8 lg:gap-10 mb-12">
          {/* Brand */}
          <div className="col-span-3 sm:col-span-4 lg:col-span-2 space-y-4">
            <Link to="/" className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#3b82f6] to-[#1d4ed8] flex items-center justify-center shadow-[0_8px_30px_-6px_rgba(59,130,246,0.6)] ring-1 ring-white/15">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <span className="font-display font-extrabold text-2xl tracking-tight">
                <span className="bg-gradient-to-r from-[#93c5fd] to-[#60a5fa] bg-clip-text text-transparent">Skylant</span>
              </span>
            </Link>
            <p className="text-blue-100/70 text-sm max-w-xs leading-relaxed">
              Premium IT services + AI-powered training for the next generation of digital creators.
            </p>
            <div className="flex gap-3 pt-2">
              {[
                { Icon: Linkedin, href: "https://www.linkedin.com/", label: "LinkedIn" },
                { Icon: Twitter, href: "https://twitter.com/", label: "Twitter" },
                { Icon: Instagram, href: "https://www.instagram.com/", label: "Instagram" },
                { Icon: Github, href: "https://github.com/", label: "GitHub" },
              ].map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-[#1d4ed8] hover:border-[#60a5fa]/60 hover:scale-110 transition-all duration-300 text-blue-100/80 hover:text-white"
                  aria-label={label}
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          <FooterCol
            title="Company"
            links={[
              { label: "Home", to: "/" },
              { label: "About", to: "/about" },
              { label: "Contact", to: "/contact" },
            ]}
          />
          <FooterCol
            title="Services"
            links={[
              { label: "Web Development", to: "/services/web-development" },
              { label: "Digital Marketing", to: "/services/digital-marketing" },
              { label: "Enquiry", to: "/enquiry" },
            ]}
          />
          <FooterCol
            title="Training"
            links={[
              { label: "Web Development", to: "/training" },
              { label: "Digital Marketing", to: "/training" },
              { label: "AI & ML", to: "/training" },
              { label: "Internships", to: "/training" },
            ]}
          />
        </div>

        {/* Contact strip */}
        <div className="grid grid-cols-3 gap-3 md:gap-4 py-8 border-y border-white/10">
          <ContactItem icon={Mail} label="hello@skylant.in" />
          <ContactItem icon={Phone} label="+91 98765 43210" />
          <ContactItem icon={MapPin} label="Bengaluru, India" />
        </div>

        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-blue-100/60">
          <div>© {new Date().getFullYear()} Skylant. All rights reserved.</div>
          <div className="flex gap-5">
            <Link to="/privacy" className="hover:text-white transition-colors">Privacy</Link>
            <Link to="/terms" className="hover:text-white transition-colors">Terms</Link>
            <Link to="/cookies" className="hover:text-white transition-colors">Cookies</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: { label: string; to: string }[] }) {
  return (
    <div>
      <h4 className="font-display font-bold text-xs uppercase tracking-[0.2em] text-[#93c5fd] mb-4">
        {title}
      </h4>
      <ul className="space-y-2.5">
        {links.map((l) => (
          <li key={l.label}>
            <Link
              to={l.to}
              className="text-sm text-blue-100/75 hover:text-white transition-colors inline-flex items-center gap-1.5 group"
            >
              <span className="w-0 group-hover:w-3 h-px bg-[#60a5fa] transition-all duration-300" />
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

function ContactItem({ icon: Icon, label }: { icon: React.ElementType; label: string }) {
  return (
    <div className="flex flex-col sm:flex-row items-center sm:items-center gap-2 sm:gap-3 text-center sm:text-left">
      <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-[#93c5fd] shrink-0">
        <Icon className="w-4 h-4" />
      </div>
      <span className="text-[11px] sm:text-sm text-blue-50/95 break-all sm:break-normal">{label}</span>
    </div>
  );
}
