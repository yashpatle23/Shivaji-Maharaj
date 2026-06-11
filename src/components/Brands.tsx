import { motion } from "framer-motion";
import { Handshake } from "lucide-react";
import MSSDS from "@/assets/MSSDS.png";
import COMPTIA from "@/assets/COMPTIA.png";
import GTT from "@/assets/GTT.png";
import PARIWAR from "@/assets/PARIWAR.png";
import CAT from "@/assets/CAT.png";
import ALLINDIA from "@/assets/ALL-INDIA.png";
import CRISTIL from "@/assets/CRISTIL.png";
import ADOBE from "@/assets/adobe-logo.jpg";

const brands = [
  MSSDS,
  COMPTIA,
  GTT,
  PARIWAR,
  CAT,
  ALLINDIA,
  CRISTIL,
  ADOBE,
];

export function Brands() {
  return (
    <section className="relative pt-6 pb-20 border-y border-primary/10">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass border border-primary/30 text-sm font-semibold tracking-widest uppercase text-primary-glow mb-3">
            <Handshake className="w-3.5 h-3.5" />
            Trusted Collaboration
          </span>
          <h3 className="text-2xl md:text-3xl font-bold">
            Partnered with <span className="text-red-500">CAT India</span> & leading tech brands
          </h3>
        </motion.div>

        {/* Marquee */}
        <div className="relative overflow-hidden mask-gradient">
          <div className="flex gap-12 animate-marquee whitespace-nowrap" style={{ animation: "marquee 30s linear infinite" }}>
           {[...brands, ...brands].map((b, i) => (
  <div
    key={i}
    className="shrink-0 px-8 py-4 glass rounded-2xl border border-primary/15 hover:border-primary/40 hover:scale-105 transition-smooth flex items-center justify-center"
  >
    <img
      src={b}
      alt="brand-logo"
      className="h-20 w-auto object-contain"
    />
  </div>
))}
          </div>
          {/* <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-background to-transparent pointer-events-none" />
          <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-background to-transparent pointer-events-none" /> */}
        </div>
      </div>
    </section>
  );
}
