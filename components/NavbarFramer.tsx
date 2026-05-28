"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface NavbarProps {
  onOpenModal: () => void;
}

export default function NavbarFramer({ onOpenModal }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [btnHover, setBtnHover] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { label: "Estoque", href: "#estoque" },
    { label: "Depoimentos", href: "#depoimentos" },
    { label: "Contato", href: "#contato" },
  ];

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-black/85 backdrop-blur-xl border-b border-white/5 shadow-[0_4px_30px_rgba(0,0,0,0.9)]"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-16">
        <div className="flex items-center justify-between h-20">

          {/* Logo */}
          <motion.a
            href="#hero"
            className="flex items-center gap-3 group"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
          >
            <div className="w-7 h-7 bg-[#E60000] flex items-center justify-center rounded-[2px] group-hover:shadow-[0_0_12px_rgba(230,0,0,0.6)] transition-shadow duration-300">
              <span className="text-white font-black text-[10px] tracking-wider">T</span>
            </div>
            <span
              className="text-white font-black text-base tracking-[0.2em] uppercase"
              style={{ fontFamily: "var(--font-syncopate)" }}
            >
              TORK
            </span>
            <span className="text-white/30 text-[10px] tracking-[0.3em] uppercase self-end mb-0.5 font-medium">
              Motors
            </span>
          </motion.a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-10" role="navigation" aria-label="Navegação principal">
            {navItems.map((item, i) => (
              <motion.a
                key={item.label}
                href={item.href}
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * i + 0.4 }}
                className="text-white/50 hover:text-white text-xs tracking-[0.2em] uppercase font-medium transition-colors duration-300 relative group"
              >
                {item.label}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-[#E60000] group-hover:w-full transition-all duration-300" />
              </motion.a>
            ))}
          </nav>

          {/* TEST RIDE CTA — black bg → red fill on hover with glow trail */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="hidden md:block"
          >
            <button
              onClick={onOpenModal}
              onMouseEnter={() => setBtnHover(true)}
              onMouseLeave={() => setBtnHover(false)}
              id="nav-cta-test-ride"
              className="relative overflow-hidden px-6 py-3 text-white text-[10px] font-black tracking-[0.3em] uppercase rounded-[2px] transition-all duration-400"
              style={{
                background: btnHover ? "#E60000" : "#0a0a0a",
                border: "1px solid rgba(230,0,0,0.35)",
                boxShadow: btnHover
                  ? "0 0 25px rgba(230,0,0,0.7), 0 0 60px rgba(230,0,0,0.25), inset 0 0 20px rgba(230,0,0,0.1)"
                  : "none",
                transition: "background 0.35s ease, box-shadow 0.35s ease",
              }}
              aria-label="Agendar Test Ride"
            >
              <span className="relative z-10">Test Ride</span>
              {/* Glow trail sweep on hover */}
              {btnHover && (
                <motion.span
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                  initial={{ x: "-100%" }}
                  animate={{ x: "100%" }}
                  transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 0.8 }}
                />
              )}
            </button>
          </motion.div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden flex flex-col gap-1.5 p-2"
            aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={menuOpen}
          >
            <motion.span animate={menuOpen ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }} className="w-6 h-0.5 bg-white block origin-center" />
            <motion.span animate={menuOpen ? { opacity: 0 } : { opacity: 1 }} className="w-6 h-0.5 bg-white block" />
            <motion.span animate={menuOpen ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }} className="w-6 h-0.5 bg-white block origin-center" />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-black/98 backdrop-blur-xl border-t border-white/5 overflow-hidden"
          >
            <div className="px-6 py-6 flex flex-col gap-4">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="text-white/60 hover:text-white text-sm font-medium tracking-widest uppercase py-2 border-b border-white/5"
                >
                  {item.label}
                </a>
              ))}
              <button
                onClick={() => { setMenuOpen(false); onOpenModal(); }}
                className="mt-2 px-6 py-3 bg-[#E60000] text-white text-xs font-black tracking-[0.25em] uppercase rounded-sm"
              >
                Test Ride
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
