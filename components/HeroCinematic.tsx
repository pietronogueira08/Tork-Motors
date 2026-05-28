"use client";

import { useRef, useEffect, useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);


interface HeroCinematicProps {
  onOpenModal: () => void;
}

// SVG speedometer icon replacing the period
function SpeedometerIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9" stroke="#E60000" strokeWidth="1.5" opacity="0.4" />
      <circle cx="12" cy="12" r="5" stroke="#E60000" strokeWidth="1" opacity="0.6" />
      <circle cx="12" cy="12" r="1.5" fill="#E60000" />
      {/* Needle */}
      <line x1="12" y1="12" x2="16.5" y2="7.5" stroke="#E60000" strokeWidth="1.5" strokeLinecap="round" />
      {/* Speed marks */}
      <line x1="12" y1="3.5" x2="12" y2="5" stroke="#E60000" strokeWidth="1" opacity="0.5" />
      <line x1="20.5" y1="12" x2="19" y2="12" stroke="#E60000" strokeWidth="1" opacity="0.5" />
      <line x1="3.5" y1="12" x2="5" y2="12" stroke="#E60000" strokeWidth="1" opacity="0.5" />
    </svg>
  );
}

export default function HeroCinematic({ onOpenModal }: HeroCinematicProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const line1Ref = useRef<HTMLSpanElement>(null);
  const line2Ref = useRef<HTMLSpanElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const [subVisible, setSubVisible] = useState(false);
  const [ctaVisible, setCtaVisible] = useState(false);
  const [hoverCTA, setHoverCTA] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Line 1: "Acelere a Pulsação"
      const chars1 = line1Ref.current?.querySelectorAll(".char");
      // Line 2: "Domine o Asfalto"
      const chars2 = line2Ref.current?.querySelectorAll(".char");

      if (chars1 && chars2) {
        gsap.fromTo(
          [...Array.from(chars1), ...Array.from(chars2)],
          {
            opacity: 0,
            yPercent: 100,
            clipPath: "inset(100% 0 0 0)",
          },
          {
            opacity: 1,
            yPercent: 0,
            clipPath: "inset(0% 0 0 0)",
            stagger: 0.035,
            duration: 0.6,
            ease: "power3.out",
            delay: 0.3,
          }
        );
      }
    }, containerRef);

    const subTimer = setTimeout(() => setSubVisible(true), 1600);
    const ctaTimer = setTimeout(() => setCtaVisible(true), 2000);

    return () => {
      ctx.revert();
      clearTimeout(subTimer);
      clearTimeout(ctaTimer);
    };
  }, []);

  // Parallax scroll
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(".hero-bg-img", {
        yPercent: 25,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  const line1 = "Acelere a Pulsação";
  const line2 = "Domine o Asfalto";

  return (
    <section
      ref={containerRef}
      className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden"
      id="hero"
    >
      {/* Background with parallax + night mist */}
      <div className="absolute inset-0 z-0 scale-110">
        <div className="hero-bg-img absolute inset-0">
          <Image
            src="/images/hero-bg.png"
            alt="Motocicleta de alta performance"
            fill
            priority
            quality={95}
            className="object-cover object-center"
            sizes="100vw"
          />
          {/* Base dark overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/95 via-black/70 to-black/30" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-black/60" />

          {/* Night mist / fog effect */}
          <div className="absolute inset-0"
            style={{
              background: `
                radial-gradient(ellipse 80% 40% at 70% 60%, rgba(230,0,0,0.04) 0%, transparent 60%),
                radial-gradient(ellipse 60% 50% at 60% 70%, rgba(255,255,255,0.03) 0%, transparent 50%),
                radial-gradient(ellipse 100% 30% at 50% 100%, rgba(5,5,5,0.9) 0%, transparent 100%)
              `
            }}
          />
          {/* Subtle headlight glow simulation */}
          <div className="absolute bottom-[30%] right-[35%] w-64 h-64 rounded-full opacity-[0.06]"
            style={{ background: 'radial-gradient(circle, #ffffff 0%, transparent 70%)' }}
          />
        </div>
      </div>

      {/* Left racing stripe */}
      <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-gradient-to-b from-transparent via-[#E60000] to-transparent opacity-70 z-10" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-16 w-full">
        <div className="max-w-4xl">

          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="inline-flex items-center gap-3 mb-8"
          >
            <div className="flex gap-1">
              {[...Array(3)].map((_, i) => (
                <motion.span
                  key={i}
                  className="block h-1 bg-[#E60000]"
                  initial={{ width: 0 }}
                  animate={{ width: i === 2 ? 24 : 8 }}
                  transition={{ delay: 0.2 + i * 0.1, duration: 0.4 }}
                />
              ))}
            </div>
            <span className="text-[#E60000] font-mono text-xs tracking-[0.4em] uppercase">
              Alta Performance
            </span>
          </motion.div>

          {/* Headline */}
          <h1
            ref={titleRef}
            className="font-black leading-[0.85] tracking-[-0.02em] mb-8"
            style={{ fontFamily: "var(--font-syncopate)" }}
            aria-label="Acelere a Pulsação. Domine o Asfalto."
          >
            {/* Line 1 */}
            <span ref={line1Ref} className="block overflow-hidden pb-2">
              {line1.split("").map((char, i) => (
                <span
                  key={i}
                  className="char inline-block text-white text-[clamp(2.8rem,7vw,6rem)]"
                  style={{ opacity: 0 }}
                >
                  {char === " " ? "\u00A0" : char}
                </span>
              ))}
              {/* SVG replacing period */}
              <SpeedometerIcon className="inline-block ml-1 mb-2 text-[#E60000] w-[clamp(1.5rem,3.5vw,3rem)] h-[clamp(1.5rem,3.5vw,3rem)] align-middle" />
            </span>

            {/* Line 2 */}
            <span ref={line2Ref} className="block overflow-hidden">
              {line2.split("").map((char, i) => (
                <span
                  key={i}
                  className="char inline-block text-white/90 text-[clamp(2.8rem,7vw,6rem)]"
                  style={{ opacity: 0 }}
                >
                  {char === " " ? "\u00A0" : char}
                </span>
              ))}
              <SpeedometerIcon className="inline-block ml-1 mb-2 text-[#E60000] w-[clamp(1.5rem,3.5vw,3rem)] h-[clamp(1.5rem,3.5vw,3rem)] align-middle" />
            </span>
          </h1>

          {/* Subheadline */}
          <motion.p
            ref={subRef}
            initial={{ opacity: 0, y: 16 }}
            animate={subVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="text-lg md:text-xl text-white/50 mb-12 max-w-xl leading-relaxed"
          >
            Máquinas de alta performance para quem não aceita limites.
          </motion.p>

          {/* CTAs */}
          <motion.div
            ref={ctaRef}
            initial={{ opacity: 0, y: 20 }}
            animate={ctaVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col sm:flex-row gap-4"
          >
            {/* Primary CTA — pulse glow, ignition icon on hover */}
            <button
              onClick={onOpenModal}
              onMouseEnter={() => setHoverCTA(true)}
              onMouseLeave={() => setHoverCTA(false)}
              id="hero-cta-test-ride"
              className="group relative overflow-hidden px-8 py-4 bg-[#E60000] text-white font-black text-xs tracking-[0.25em] uppercase rounded-sm flex items-center justify-center gap-3"
              style={{
                boxShadow: hoverCTA
                  ? "0 0 0 2px #E60000, 0 0 30px rgba(230,0,0,0.8), 0 0 80px rgba(230,0,0,0.4)"
                  : "0 0 0 1px rgba(230,0,0,0.5), 0 0 20px rgba(230,0,0,0.3), 0 0 40px rgba(230,0,0,0.1)",
                transition: "box-shadow 0.3s ease",
                animation: "hero-pulse-glow 2s ease-in-out infinite",
              }}
              aria-label="Agendar Test Ride"
            >
              {/* Ignition icon fades in on hover */}
              <motion.span
                animate={{ opacity: hoverCTA ? 1 : 0, x: hoverCTA ? 0 : -8 }}
                transition={{ duration: 0.25 }}
                className="text-white/90"
                aria-hidden="true"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                  <circle cx="12" cy="12" r="3" />
                  <path d="M12 2v3M12 19v3M4.22 4.22l2.12 2.12M17.66 17.66l2.12 2.12M2 12h3M19 12h3M4.22 19.78l2.12-2.12M17.66 6.34l2.12-2.12" />
                </svg>
              </motion.span>
              <span className="relative z-10">Agendar Test Ride</span>
              {/* Shimmer sweep */}
              <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/15 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 skew-x-12" />
            </button>

            {/* Secondary CTA */}
            <a
              href="#estoque"
              id="hero-cta-estoque"
              className="group relative px-8 py-4 text-white font-bold text-xs tracking-[0.25em] uppercase rounded-sm flex items-center justify-center gap-3 overflow-hidden transition-all duration-300"
              style={{
                border: "1px solid rgba(230,0,0,0.4)",
                background: "transparent",
              }}
              onMouseEnter={e => (e.currentTarget.style.background = "#111111")}
              onMouseLeave={e => (e.currentTarget.style.background = "transparent")}
            >
              <span>Ver Estoque</span>
              <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </a>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3, duration: 1 }}
      >
        <motion.div
          className="w-px h-12 bg-gradient-to-b from-[#E60000]/60 to-transparent"
          animate={{ scaleY: [1, 0.3, 1] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        />
      </motion.div>

      <style jsx>{`
        @keyframes hero-pulse-glow {
          0%, 100% { box-shadow: 0 0 0 1px rgba(230,0,0,0.5), 0 0 20px rgba(230,0,0,0.3), 0 0 40px rgba(230,0,0,0.1); }
          50% { box-shadow: 0 0 0 2px rgba(230,0,0,0.8), 0 0 35px rgba(230,0,0,0.6), 0 0 70px rgba(230,0,0,0.2); }
        }
      `}</style>
    </section>
  );
}
