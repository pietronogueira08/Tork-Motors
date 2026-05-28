"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import { useCountUp } from "@/hooks/useCountUp";

interface Brand {
  name: string;
  label: string;
  hoverColor: string;
  hoverGlow: string;
}

const brands: Brand[] = [
  { name: "BMW", label: "BMW Motorrad", hoverColor: "#1C69D4", hoverGlow: "rgba(28,105,212,0.4)" },
  { name: "HONDA", label: "Honda", hoverColor: "#CC0000", hoverGlow: "rgba(204,0,0,0.4)" },
  { name: "KAWASAKI", label: "Kawasaki", hoverColor: "#00A651", hoverGlow: "rgba(0,166,81,0.4)" },
  { name: "YAMAHA", label: "Yamaha", hoverColor: "#004B8D", hoverGlow: "rgba(0,75,141,0.4)" },
  { name: "DUCATI", label: "Ducati", hoverColor: "#CC0000", hoverGlow: "rgba(204,0,0,0.4)" },
  { name: "TRIUMPH", label: "Triumph", hoverColor: "#CE0000", hoverGlow: "rgba(206,0,0,0.4)" },
  { name: "SUZUKI", label: "Suzuki", hoverColor: "#004A99", hoverGlow: "rgba(0,74,153,0.4)" },
];

interface StatCounterProps {
  end: number;
  suffix: string;
  label: string;
  delay?: number;
}

function StatCounter({ end, suffix, label, delay = 0 }: StatCounterProps) {
  const { count, ref } = useCountUp(end, 2000);
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }}
      className="text-center"
    >
      <p
        ref={ref as React.RefObject<HTMLParagraphElement>}
        className="text-white font-black tracking-tighter"
        style={{
          fontFamily: "var(--font-syncopate)",
          fontSize: "clamp(2rem, 4vw, 3rem)",
          lineHeight: 1,
        }}
      >
        {count}
        <span className="text-[#E60000]">{suffix}</span>
      </p>
      <p className="text-white/35 text-[11px] tracking-[0.25em] uppercase mt-2 font-medium">{label}</p>
    </motion.div>
  );
}

function BrandItem({ brand }: { brand: Brand }) {
  return (
    <motion.div
      whileHover={{
        color: brand.hoverColor,
        textShadow: `0 0 20px ${brand.hoverGlow}`,
        scale: 1.05,
      }}
      transition={{ duration: 0.25 }}
      className="flex-shrink-0 flex items-center gap-2 cursor-default"
      style={{ color: "rgba(255,255,255,0.18)" }}
      aria-label={brand.label}
    >
      <span className="h-px w-4 bg-current" />
      <span
        className="text-sm font-black tracking-[0.25em] whitespace-nowrap transition-colors duration-300"
        style={{ fontFamily: "var(--font-syncopate)" }}
      >
        {brand.name}
      </span>
    </motion.div>
  );
}

export default function TrustBar() {
  const sectionRef = useRef<HTMLElement>(null);

  return (
    <section
      ref={sectionRef}
      className="py-20 bg-[#080808] relative overflow-hidden border-t border-b border-white/[0.04]"
    >
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#E60000]/30 to-transparent" />

      {/* Stats */}
      <div className="max-w-7xl mx-auto px-6 lg:px-16 grid grid-cols-3 gap-8 mb-16">
        <StatCounter end={242} suffix="+" label="Motos Entregues" delay={0} />
        <StatCounter end={6} suffix=" anos" label="No Mercado" delay={0.1} />
        <StatCounter end={151} suffix="★" label="Avaliações 5 Estrelas" delay={0.2} />
      </div>

      {/* Marquee — logos go to brand color on hover */}
      <div className="overflow-hidden select-none">
        <div
          className="flex gap-14 marquee-track"
          style={{ width: "max-content" }}
        >
          {[...brands, ...brands, ...brands].map((brand, i) => (
            <BrandItem key={i} brand={brand} />
          ))}
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#E60000]/20 to-transparent" />
    </section>
  );
}
