"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useExitIntent } from "@/hooks/useExitIntent";

export default function ExitIntentPopup() {
  const [isVisible, setIsVisible] = useState(false);

  useExitIntent(() => {
    setIsVisible(true);
  });

  const handleDismiss = () => {
    setIsVisible(false);
    sessionStorage.setItem("exitIntentShown", "true");
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <>
          {/* Full backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleDismiss}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[200]"
            aria-hidden="true"
          />

          {/* Centered Modal */}
          <div
            className="fixed inset-0 z-[201] flex items-center justify-center p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="exit-intent-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: "spring", stiffness: 280, damping: 22 }}
              className="relative bg-[#0d0d0d] border border-white/10 rounded-[2px] w-full max-w-md overflow-hidden"
              style={{ boxShadow: "0 0 80px rgba(230,0,0,0.12), 0 40px 80px rgba(0,0,0,0.8)" }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Red top bar */}
              <div className="h-[2px] bg-[#E60000]" />

              {/* Red radial glow */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-64 opacity-10 pointer-events-none"
                style={{ background: "radial-gradient(circle, #E60000 0%, transparent 70%)" }}
              />

              <div className="relative p-8">
                {/* Close */}
                <button
                  onClick={handleDismiss}
                  className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center text-white/25 hover:text-white/60 transition-colors rounded-sm"
                  aria-label="Fechar"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>

                {/* VIP badge */}
                <div className="inline-flex items-center gap-2 px-3 py-1 mb-6 rounded-sm"
                  style={{ background: "rgba(230,0,0,0.08)", border: "1px solid rgba(230,0,0,0.25)" }}>
                  <motion.span
                    animate={{ opacity: [1, 0.3, 1] }}
                    transition={{ duration: 1.2, repeat: Infinity }}
                    className="w-1.5 h-1.5 rounded-full bg-[#E60000]"
                  />
                  <span className="text-[#E60000] text-[10px] font-bold tracking-[0.3em] uppercase">
                    Atendimento VIP
                  </span>
                </div>

                <h2
                  id="exit-intent-title"
                  className="text-white text-2xl font-black tracking-tight mb-3 leading-tight"
                  style={{ fontFamily: "var(--font-syncopate)" }}
                >
                  Espera — temos
                  <br />
                  <span className="text-[#E60000]">algo exclusivo</span>
                  <br />
                  para você.
                </h2>

                <p className="text-white/40 text-sm leading-relaxed mb-8">
                  Fale diretamente com um especialista Tork Motors e garanta
                  condições únicas que não estão disponíveis online.
                  <span className="text-white/60 font-medium"> Resposta em até 5 minutos.</span>
                </p>

                <a
                  href={`https://wa.me/5522997536124?text=${encodeURIComponent("Olá! Vi que vocês têm atendimento VIP. Gostaria de saber mais sobre as condições exclusivas.")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  id="exit-intent-whatsapp"
                  onClick={handleDismiss}
                  className="group flex items-center justify-center gap-3 w-full py-4 bg-[#E60000] text-white text-xs font-black tracking-[0.25em] uppercase rounded-[2px] hover:bg-[#cc0000] transition-all duration-300 mb-3"
                  style={{ boxShadow: "0 0 20px rgba(230,0,0,0.4)" }}
                  aria-label="Acionar atendimento VIP via WhatsApp"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                  Quero Atendimento VIP
                </a>

                <button
                  onClick={handleDismiss}
                  className="w-full text-white/20 text-xs text-center hover:text-white/40 transition-colors py-2"
                >
                  Não, obrigado
                </button>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
