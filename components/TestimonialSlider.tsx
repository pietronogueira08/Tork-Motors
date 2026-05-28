"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { testimonials } from "@/lib/motorcycles";

const avatarColors = [
  { bg: "#1a0a0a", border: "#E60000", text: "#E60000" },
  { bg: "#0a0a1a", border: "#4466FF", text: "#6688FF" },
  { bg: "#0a1a0a", border: "#22CC88", text: "#22CC88" },
  { bg: "#1a0f00", border: "#FF8800", text: "#FF8800" },
  { bg: "#0f001a", border: "#AA44FF", text: "#AA44FF" },
];

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5" role="img" aria-label={`${rating} de 5 estrelas`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <motion.svg
          key={i}
          initial={{ opacity: 0, scale: 0, rotate: -30 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ delay: i * 0.07 + 0.2 }}
          className={`w-3 h-3 ${i < rating ? "text-[#E60000]" : "text-white/10"}`}
          fill="currentColor"
          viewBox="0 0 20 20"
          aria-hidden="true"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </motion.svg>
      ))}
    </div>
  );
}

export default function TestimonialSlider() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section
      ref={sectionRef}
      id="depoimentos"
      className="py-32 bg-[#050505] relative overflow-hidden"
    >
      {/* Stylized background quotation mark integrated into dark bg */}
      <div
        className="absolute top-8 left-16 font-black text-[#E60000]/[0.04] leading-none select-none pointer-events-none"
        style={{
          fontFamily: "var(--font-syncopate)",
          fontSize: "clamp(200px, 30vw, 400px)",
          lineHeight: 1,
        }}
        aria-hidden="true"
      >
        &ldquo;
      </div>

      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#E60000]/25 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#E60000]/15 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 lg:px-16 mb-16">
        <motion.span
          initial={{ opacity: 0, x: -20 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-3 text-[#E60000] font-mono text-xs tracking-[0.3em] uppercase mb-5"
        >
          <span className="h-px w-8 bg-[#E60000]" />
          Social Proof
        </motion.span>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="text-4xl md:text-6xl font-black text-white tracking-tighter leading-tight"
          style={{ fontFamily: "var(--font-syncopate)" }}
        >
          A Palavra de{" "}
          <span className="text-[#E60000]">Quem Acelera.</span>
        </motion.h2>
      </div>

      {/* Drag slider */}
      <div className="overflow-hidden">
        <motion.div
          drag="x"
          dragConstraints={{
            right: 0,
            left: -((testimonials.length) * 430),
          }}
          dragElastic={0.08}
          whileDrag={{ cursor: "grabbing" }}
          className="flex gap-5 px-6 lg:px-16 cursor-grab select-none"
          style={{ width: "max-content" }}
        >
          {[...testimonials, ...testimonials].map((t, index) => {
            const colors = avatarColors[index % avatarColors.length];
            return (
              <motion.article
                key={`${t.id}-${index}`}
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{
                  duration: 0.6,
                  delay: Math.min(index * 0.08, 0.4),
                }}
                className="w-[380px] md:w-[420px] flex-shrink-0 bg-[#0d0d0d] border border-white/[0.06] rounded-[2px] p-7 hover:border-[#E60000]/25 transition-all duration-400 relative overflow-hidden"
              >
                {/* Subtle red glow corner */}
                <div
                  className="absolute top-0 right-0 w-24 h-24 opacity-0 hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{ background: "radial-gradient(circle at top right, rgba(230,0,0,0.06), transparent 70%)" }}
                />

                {/* Small stylized quote mark */}
                <div
                  className="text-[#E60000]/20 text-5xl font-black leading-none mb-5"
                  style={{ fontFamily: "var(--font-syncopate)", lineHeight: 1 }}
                  aria-hidden="true"
                >
                  &ldquo;
                </div>

                <StarRating rating={t.rating} />

                <p className="text-white/60 text-sm leading-[1.8] mt-4 mb-7">
                  {t.text}
                </p>

                <div className="flex items-center gap-3 pt-5 border-t border-white/[0.06]">
                  {/* High-quality styled avatar */}
                  <div
                    className="w-11 h-11 rounded-full flex items-center justify-center flex-shrink-0 relative"
                    style={{
                      background: colors.bg,
                      border: `1.5px solid ${colors.border}`,
                      boxShadow: `0 0 12px ${colors.border}40`,
                    }}
                  >
                    <span
                      className="text-xs font-black"
                      style={{ color: colors.text }}
                    >
                      {t.avatar}
                    </span>
                    {/* Verified checkmark */}
                    <div
                      className="absolute -bottom-0.5 -right-0.5 w-4 h-4 rounded-full flex items-center justify-center"
                      style={{ background: colors.border }}
                    >
                      <svg className="w-2.5 h-2.5 text-white" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                  </div>

                  <div className="flex-1 min-w-0">
                    <p className="text-white text-sm font-bold truncate">{t.name}</p>
                    <p className="text-white/30 text-xs mt-0.5">{t.city}</p>
                  </div>

                  <div className="text-right flex-shrink-0">
                    <span className="text-[#E60000]/70 text-[10px] font-mono tracking-wider uppercase block">
                      {t.moto}
                    </span>
                    <span className="text-white/20 text-[10px]">Cliente verificado</span>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </motion.div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-16 mt-8">
        <p className="text-white/15 text-[11px] text-center tracking-[0.2em] uppercase">
          Arraste para navegar
        </p>
      </div>
    </section>
  );
}
