"use client";

import { useRef, useState } from "react";
import { motion, useInView, useAnimationControls, AnimatePresence } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motorcycles } from "@/lib/motorcycles";

const schema = z.object({
  name: z.string().min(2, "Nome deve ter pelo menos 2 caracteres"),
  whatsapp: z
    .string()
    .min(10, "WhatsApp inválido")
    .regex(/^[\d\s()\-+]+$/, "Formato inválido"),
  moto: z.string().min(1, "Selecione uma moto"),
});

type FormData = z.infer<typeof schema>;

function BottomBorderInput({
  label,
  id,
  error,
  ...props
}: {
  label: string;
  id: string;
  error?: string;
} & React.InputHTMLAttributes<HTMLInputElement>) {
  const [focused, setFocused] = useState(false);
  return (
    <div className="relative">
      <label
        htmlFor={id}
        className="block text-white/30 text-[10px] tracking-[0.3em] uppercase mb-3 transition-colors duration-300"
        style={{ color: focused ? "rgba(230,0,0,0.7)" : undefined }}
      >
        {label}
      </label>
      <div className="relative">
        <input
          id={id}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          className="w-full bg-transparent border-0 border-b text-white text-sm pb-3 focus:outline-none placeholder:text-white/15 transition-all duration-300"
          style={{
            borderBottomColor: error
              ? "rgba(239,68,68,0.8)"
              : focused
              ? "#E60000"
              : "rgba(255,255,255,0.12)",
            boxShadow: focused ? "0 1px 0 0 rgba(230,0,0,0.4)" : "none",
          }}
          {...props}
        />
        {/* Glow line under on focus */}
        <motion.div
          className="absolute bottom-0 left-0 h-px bg-[#E60000]"
          initial={{ scaleX: 0, opacity: 0 }}
          animate={focused ? { scaleX: 1, opacity: 1 } : { scaleX: 0, opacity: 0 }}
          transition={{ duration: 0.3 }}
          style={{ transformOrigin: "left", boxShadow: "0 0 8px rgba(230,0,0,0.8)" }}
        />
      </div>
      {error && (
        <p className="text-red-400/80 text-[10px] mt-1.5">{error}</p>
      )}
    </div>
  );
}

function BottomBorderSelect({
  label,
  id,
  error,
  children,
  ...props
}: {
  label: string;
  id: string;
  error?: string;
  children: React.ReactNode;
} & React.SelectHTMLAttributes<HTMLSelectElement>) {
  const [focused, setFocused] = useState(false);
  return (
    <div className="relative">
      <label
        htmlFor={id}
        className="block text-white/30 text-[10px] tracking-[0.3em] uppercase mb-3 transition-colors duration-300"
        style={{ color: focused ? "rgba(230,0,0,0.7)" : undefined }}
      >
        {label}
      </label>
      <div className="relative">
        <select
          id={id}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          className="w-full bg-transparent border-0 border-b text-white text-sm pb-3 focus:outline-none transition-all duration-300 appearance-none cursor-pointer pr-8"
          style={{
            borderBottomColor: error
              ? "rgba(239,68,68,0.8)"
              : focused
              ? "#E60000"
              : "rgba(255,255,255,0.12)",
            boxShadow: focused ? "0 1px 0 0 rgba(230,0,0,0.4)" : "none",
          }}
          {...props}
        >
          {children}
        </select>
        {/* Custom chevron */}
        <div className="absolute right-0 bottom-3 pointer-events-none">
          <svg className="w-3 h-3 text-white/30" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
          </svg>
        </div>
        <motion.div
          className="absolute bottom-0 left-0 h-px bg-[#E60000]"
          initial={{ scaleX: 0, opacity: 0 }}
          animate={focused ? { scaleX: 1, opacity: 1 } : { scaleX: 0, opacity: 0 }}
          transition={{ duration: 0.3 }}
          style={{ transformOrigin: "left", boxShadow: "0 0 8px rgba(230,0,0,0.8)" }}
        />
      </div>
      {error && (
        <p className="text-red-400/80 text-[10px] mt-1.5">{error}</p>
      )}
    </div>
  );
}

export default function Footer() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-80px" });
  const btnControls = useAnimationControls();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting, isSubmitSuccessful },
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  const [btnFocused, setBtnFocused] = useState(false);

  const onSubmit = async (data: FormData) => {
    await new Promise((r) => setTimeout(r, 800));

    // Launch button effect
    await btnControls.start({
      scale: [1, 0.94, 1.06, 1.02, 1],
      boxShadow: [
        "0 0 15px rgba(230,0,0,0.3)",
        "0 0 5px rgba(230,0,0,0.1)",
        "0 0 60px rgba(230,0,0,0.9)",
        "0 0 35px rgba(230,0,0,0.6)",
        "0 0 20px rgba(230,0,0,0.3)",
      ],
      transition: { duration: 0.5 },
    });

    const msg = encodeURIComponent(
      `Olá! Quero ser contatado.\n\nNome: ${data.name}\nMoto: ${data.moto}`
    );
    window.open(`https://wa.me/5522997536124?text=${msg}`, "_blank");
    reset();
  };

  return (
    <footer
      ref={sectionRef}
      id="contato"
      className="relative overflow-hidden bg-[#050505] pt-32 pb-16"
    >
      <div className="absolute inset-0 carbon-texture opacity-15 pointer-events-none" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#E60000]/50 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-16">
        <div className="grid lg:grid-cols-2 gap-20 mb-28">

          {/* Left */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="inline-flex items-center gap-3 text-[#E60000] font-mono text-xs tracking-[0.3em] uppercase mb-6">
              <span className="h-px w-8 bg-[#E60000]" />
              Pronto para Acelerar?
            </span>

            <h2
              className="font-black text-white tracking-tighter leading-[0.9] mb-8"
              style={{
                fontFamily: "var(--font-syncopate)",
                fontSize: "clamp(2.5rem, 5vw, 4.5rem)",
              }}
            >
              Fale com um
              <br />
              <span className="text-[#E60000]">especialista</span>
              <br />
              agora.
            </h2>

            <p className="text-white/35 text-sm leading-relaxed mb-10 max-w-xs">
              Nossa equipe responde em até 5 minutos. Sem pressão, apenas
              paixão genuína por motos de alta performance.
            </p>

            {/* Contact blocks */}
            <div className="space-y-5">
              <a
                href="https://wa.me/5522997536124"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4 text-white/50 hover:text-white transition-colors duration-300"
                aria-label="WhatsApp da Tork Motors"
              >
                <div className="w-10 h-10 bg-[#0d0d0d] border border-white/10 group-hover:border-[#E60000]/40 group-hover:bg-[#E60000]/5 flex items-center justify-center rounded-[2px] transition-all duration-300">
                  <svg className="w-4 h-4 text-[#E60000]" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                </div>
                <div>
                  <p className="text-white text-sm font-semibold">(22) 99753-6124</p>
                  <p className="text-white/25 text-xs">WhatsApp · Seg–Sex 08h–18h</p>
                </div>
              </a>

              <div className="flex items-center gap-4 text-white/50">
                <div className="w-10 h-10 bg-[#0d0d0d] border border-white/10 flex items-center justify-center rounded-[2px]">
                  <svg className="w-4 h-4 text-white/40" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                  </svg>
                </div>
                <div>
                  <p className="text-white text-sm font-semibold">Campos dos Goytacazes, RJ</p>
                  <p className="text-white/25 text-xs">Sáb 09h–13h</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right — Form */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          >
            <AnimatePresence mode="wait">
              {isSubmitSuccessful ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center py-16 text-center"
                >
                  <motion.div
                    initial={{ scale: 0, rotate: -90 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ type: "spring", stiffness: 200, damping: 15 }}
                    className="w-20 h-20 rounded-full flex items-center justify-center mb-6"
                    style={{ background: "rgba(230,0,0,0.08)", border: "2px solid rgba(230,0,0,0.3)" }}
                  >
                    <svg className="w-10 h-10 text-[#E60000]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
                      <motion.path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M5 13l4 4L19 7"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                      />
                    </svg>
                  </motion.div>
                  <h3 className="text-white text-xl font-black mb-2" style={{ fontFamily: "var(--font-syncopate)" }}>
                    Mensagem enviada!
                  </h3>
                  <p className="text-white/40 text-sm">
                    Entraremos em contato em breve.
                  </p>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={handleSubmit(onSubmit)}
                  noValidate
                  className="space-y-8"
                >
                  <BottomBorderInput
                    label="Nome"
                    id="footer-name"
                    placeholder="Seu nome completo"
                    type="text"
                    error={errors.name?.message}
                    {...register("name")}
                  />
                  <BottomBorderInput
                    label="WhatsApp"
                    id="footer-whatsapp"
                    placeholder="(22) 99999-9999"
                    type="tel"
                    error={errors.whatsapp?.message}
                    {...register("whatsapp")}
                  />
                  <BottomBorderSelect
                    label="Moto de Interesse"
                    id="footer-moto"
                    error={errors.moto?.message}
                    {...register("moto")}
                  >
                    <option value="" disabled className="bg-[#0d0d0d]">Selecione o modelo...</option>
                    {motorcycles.map((m) => (
                      <option key={m.id} value={`${m.brand} ${m.name}`} className="bg-[#0d0d0d]">
                        {m.brand} {m.name} — {m.categoryLabel}
                      </option>
                    ))}
                    <option value="Outra" className="bg-[#0d0d0d]">Outra / Ainda não sei</option>
                  </BottomBorderSelect>

                  {/* LAUNCH button */}
                  <motion.button
                    type="submit"
                    id="footer-submit"
                    animate={btnControls}
                    disabled={isSubmitting}
                    onMouseEnter={() => setBtnFocused(true)}
                    onMouseLeave={() => setBtnFocused(false)}
                    className="w-full mt-4 py-4 bg-[#E60000] text-white font-black text-[11px] tracking-[0.3em] uppercase rounded-[2px] transition-all duration-300 disabled:opacity-40 flex items-center justify-center gap-3 relative overflow-hidden"
                    style={{
                      boxShadow: btnFocused
                        ? "0 0 30px rgba(230,0,0,0.7), 0 0 60px rgba(230,0,0,0.25)"
                        : "0 0 15px rgba(230,0,0,0.3)",
                    }}
                    aria-label="Enviar formulário de contato"
                  >
                    {isSubmitting ? (
                      <>
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }}
                          className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full"
                        />
                        Processando...
                      </>
                    ) : (
                      <>
                        <span>Quero ser Contatado</span>
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                        </svg>
                      </>
                    )}
                    {/* Shimmer */}
                    <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full hover:translate-x-full transition-transform duration-700" />
                  </motion.button>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/[0.05] pt-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-6 h-6 bg-[#E60000] flex items-center justify-center rounded-[2px]">
              <span className="text-white font-black text-[9px]">T</span>
            </div>
            <span
              className="text-white/20 text-sm font-black tracking-[0.15em]"
              style={{ fontFamily: "var(--font-syncopate)" }}
            >
              TORK MOTORS
            </span>
          </div>

          <div className="text-center">
            <p className="text-white/10 text-xs">
              CNPJ 00.000.000/0001-00 · Av. das Nações Unidas, 12901 · Campos dos Goytacazes, RJ
            </p>
            <p className="text-white/10 text-xs mt-0.5">
              Seg–Sex 08h–18h · Sáb 09h–13h · © 2024 Tork Motors
            </p>
          </div>

          {/* Social icons — monochromatic → colorize on hover */}
          <div className="flex items-center gap-4">
            <a
              href="https://wa.me/5522997536124"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-all duration-300 text-white/20 hover:text-[#25D366]"
              style={{ filter: "drop-shadow(0 0 0px transparent)" }}
              onMouseEnter={e => (e.currentTarget.style.filter = "drop-shadow(0 0 6px #25D366)")}
              onMouseLeave={e => (e.currentTarget.style.filter = "drop-shadow(0 0 0px transparent)")}
              aria-label="WhatsApp"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
            </a>
            <a
              href="https://instagram.com/torkmotors"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-all duration-300 text-white/20 hover:text-[#E1306C]"
              style={{ filter: "drop-shadow(0 0 0px transparent)" }}
              onMouseEnter={e => (e.currentTarget.style.filter = "drop-shadow(0 0 6px #E1306C)")}
              onMouseLeave={e => (e.currentTarget.style.filter = "drop-shadow(0 0 0px transparent)")}
              aria-label="Instagram"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
