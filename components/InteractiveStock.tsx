"use client";

import { useRef } from "react";
import {
  motion,
  useInView,
  useMotionValue,
  useTransform,
  useSpring,
} from "framer-motion";
import Image from "next/image";
import { motorcycles, Motorcycle } from "@/lib/motorcycles";

interface MotorcycleCardProps {
  moto: Motorcycle;
  index: number;
  onOpenModal: (motoName?: string) => void;
}

function MotorcycleCard({ moto, index, onOpenModal }: MotorcycleCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  // Framer Motion magnetic hover via useMotionValue
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { stiffness: 150, damping: 20 };
  const springX = useSpring(mouseX, springConfig);
  const springY = useSpring(mouseY, springConfig);

  // Image follows cursor with magnetic effect
  const imgTranslateX = useTransform(springX, [-1, 1], [-14, 14]);
  const imgTranslateY = useTransform(springY, [-1, 1], [-10, 10]);

  // Card tilt
  const rotateX = useTransform(springY, [-1, 1], [4, -4]);
  const rotateY = useTransform(springX, [-1, 1], [-4, 4]);

  // Red radial glow follows cursor
  const glowX = useTransform(springX, [-1, 1], ["20%", "80%"]);
  const glowY = useTransform(springY, [-1, 1], ["20%", "80%"]);

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    mouseX.set((e.clientX - centerX) / (rect.width / 2));
    mouseY.set((e.clientY - centerY) / (rect.height / 2));
  }

  function handleMouseLeave() {
    mouseX.set(0);
    mouseY.set(0);
  }

  const specs = [
    {
      icon: (
        <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      ),
      label: "Motor",
      value: moto.specs.engine,
    },
    {
      icon: (
        <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
          <circle cx="12" cy="12" r="10" />
          <path strokeLinecap="round" d="M12 8v4l2 2" />
        </svg>
      ),
      label: "Vel. Máx",
      value: moto.specs.topSpeed,
    },
    {
      icon: (
        <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M3 6l9-3 9 3M3 12l9-3 9 3M3 18l9-3 9 3" />
        </svg>
      ),
      label: "Peso",
      value: moto.specs.weight,
    },
    {
      icon: (
        <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      ),
      label: "Potência",
      value: moto.specs.power,
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.7, delay: index * 0.12, ease: [0.16, 1, 0.3, 1] }}
    >
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformPerspective: 1000,
        }}
        whileHover="hovered"
        className="group relative overflow-hidden rounded-[2px] bg-[#0d0d0d] border border-white/[0.06] cursor-pointer h-full flex flex-col will-change-transform"
      >
        {/* Status badge — "Pronta-Entrega" */}
        <div className="absolute top-4 left-4 z-20 flex items-center gap-1.5 px-2.5 py-1 rounded-[2px]"
          style={{ background: "rgba(5,5,5,0.9)", border: "1px solid rgba(230,0,0,0.35)" }}>
          <motion.span
            animate={{ opacity: [1, 0.3, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-1.5 h-1.5 rounded-full bg-[#E60000]"
          />
          <span className="text-[#E60000] text-[9px] font-bold tracking-[0.2em] uppercase">
            Pronta-Entrega
          </span>
        </div>

        {/* Image container */}
        <div className="relative h-64 overflow-hidden bg-[#080808]">
          {/* Dynamic red radial glow following cursor */}
          <motion.div
            className="absolute inset-0 pointer-events-none z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
            style={{
              background: `radial-gradient(ellipse 60% 60% at var(--glow-x, 50%) var(--glow-y, 50%), rgba(230,0,0,0.12) 0%, transparent 70%)`,
            }}
          />
          <motion.div
            className="absolute inset-0 pointer-events-none z-10"
            style={{
              background: useTransform(
                [glowX, glowY],
                ([x, y]) =>
                  `radial-gradient(ellipse 70% 70% at ${x} ${y}, rgba(230,0,0,0.1) 0%, transparent 70%)`
              ),
              opacity: 0,
            }}
            variants={{ hovered: { opacity: 1 } }}
          />

          {/* Magnetic image */}
          <motion.div
            className="w-full h-full"
            style={{
              x: imgTranslateX,
              y: imgTranslateY,
              scale: 1.1,
            }}
          >
            <Image
              src={moto.image}
              alt={`${moto.brand} ${moto.name}`}
              fill
              className="object-contain object-center p-4"
              sizes="(max-width: 768px) 100vw, 33vw"
              loading={index === 0 ? "eager" : "lazy"}
            />
          </motion.div>

          {/* Bottom gradient */}
          <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-[#0d0d0d] to-transparent z-20" />
        </div>

        {/* Tech specs — appear smoothly on hover */}
        <motion.div
          variants={{
            hovered: { opacity: 1, y: 0 },
          }}
          initial={{ opacity: 0, y: 12 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="grid grid-cols-4 gap-0 border-t border-b border-white/[0.06] divide-x divide-white/[0.06] bg-[#0a0a0a]"
        >
          {specs.map((spec) => (
            <div key={spec.label} className="px-2 py-2.5 text-center">
              <div className="flex items-center justify-center text-[#E60000]/60 mb-1">
                {spec.icon}
              </div>
              <p className="text-white/25 text-[8px] tracking-widest uppercase leading-none mb-0.5">
                {spec.label}
              </p>
              <p className="text-white/80 text-[10px] font-bold leading-none">
                {spec.value}
              </p>
            </div>
          ))}
        </motion.div>

        {/* Content */}
        <div className="p-6 flex flex-col flex-1">
          <div className="flex items-start justify-between mb-2">
            <div>
              <span className="text-[#E60000] text-[10px] tracking-[0.3em] uppercase font-mono">
                {moto.categoryLabel}
              </span>
              <h3
                className="text-white text-2xl font-black tracking-tight mt-1 leading-tight"
                style={{ fontFamily: "var(--font-syncopate)" }}
              >
                {moto.brand}
                <br />
                <span className="text-white/70">{moto.name}</span>
              </h3>
            </div>
            <span className="text-white/15 text-xs font-mono border border-white/10 px-2 py-0.5 rounded-sm">
              {moto.year}
            </span>
          </div>

          <p className="text-white/40 text-sm leading-relaxed mb-6 flex-1">
            {moto.description}
          </p>

          {/* Price + CTA */}
          <div className="flex items-center justify-between pt-4 border-t border-white/[0.06]">
            <div>
              <p className="text-white/20 text-[10px] tracking-widest uppercase">A partir de</p>
              <p
                className="text-white text-lg font-black"
                style={{ fontFamily: "var(--font-syncopate)" }}
              >
                {moto.price}
              </p>
            </div>

            {/* COTAR button with primary dynamic glow */}
            <motion.button
              onClick={() => onOpenModal(moto.name)}
              id={`card-cta-${moto.id}`}
              whileHover={{
                scale: 1.05,
                boxShadow: "0 0 25px rgba(230,0,0,0.7), 0 0 50px rgba(230,0,0,0.25)",
              }}
              whileTap={{ scale: 0.97 }}
              className="px-5 py-2.5 bg-[#E60000] text-white text-[10px] font-black tracking-[0.25em] uppercase rounded-[2px] transition-all duration-300"
              style={{ boxShadow: "0 0 15px rgba(230,0,0,0.3)" }}
              aria-label={`Solicitar cotação para ${moto.brand} ${moto.name}`}
            >
              Cotar
            </motion.button>
          </div>
        </div>

        {/* Border glow on hover */}
        <motion.div
          className="absolute inset-0 rounded-[2px] pointer-events-none"
          variants={{
            hovered: {
              boxShadow: "inset 0 0 0 1px rgba(230,0,0,0.2), 0 0 40px rgba(230,0,0,0.06)",
            },
          }}
          initial={{ boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.06)" }}
          transition={{ duration: 0.3 }}
        />
      </motion.div>
    </motion.div>
  );
}

interface InteractiveStockProps {
  onOpenModal: (motoName?: string) => void;
}

export default function InteractiveStock({ onOpenModal }: InteractiveStockProps) {
  const titleRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(titleRef, { once: true, margin: "-80px" });

  return (
    <section
      id="estoque"
      className="py-32 px-6 lg:px-16 bg-[#050505] relative overflow-hidden"
    >
      <div className="absolute inset-0 carbon-texture opacity-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div ref={titleRef} className="mb-16">
          <motion.span
            initial={{ opacity: 0, x: -20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-3 text-[#E60000] font-mono text-xs tracking-[0.3em] uppercase mb-5"
          >
            <span className="h-px w-8 bg-[#E60000]" />
            Nossa Curadoria Premium
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="text-4xl md:text-6xl font-black text-white leading-tight tracking-tighter"
            style={{ fontFamily: "var(--font-syncopate)" }}
          >
            Máquinas que{" "}
            <span className="text-[#E60000]">Definem</span>
            <br />
            Gerações.
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-white/30 mt-5 max-w-lg text-sm leading-relaxed"
          >
            Cada máquina é selecionada criteriosamente. Zero compromisso com o
            ordinário — apenas o pico da engenharia mundial.
          </motion.p>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {motorcycles.map((moto, index) => (
            <MotorcycleCard
              key={moto.id}
              moto={moto}
              index={index}
              onOpenModal={onOpenModal}
            />
          ))}
        </div>

        {/* Footer link */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-16 text-center"
        >
          <a
            href={`https://wa.me/5522997536124?text=${encodeURIComponent("Olá! Tenho interesse em motos que não estão no site.")}`}
            target="_blank"
            rel="noopener noreferrer"
            id="stock-whatsapp-cta"
            className="inline-flex items-center gap-2 text-white/30 hover:text-[#E60000] text-xs font-medium tracking-[0.2em] uppercase transition-colors duration-300"
          >
            Não encontrou o modelo ideal? Fale com um especialista
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
