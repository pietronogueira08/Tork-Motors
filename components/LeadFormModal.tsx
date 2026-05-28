"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motorcycles } from "@/lib/motorcycles";

const schema = z.object({
  name: z.string().min(2, "Nome deve ter pelo menos 2 caracteres"),
  whatsapp: z
    .string()
    .min(10, "WhatsApp inválido")
    .regex(/^[\d\s\(\)\-\+]+$/, "Apenas números e caracteres válidos"),
  moto: z.string().min(1, "Selecione uma moto de interesse"),
  message: z.string().optional(),
});

type FormData = z.infer<typeof schema>;

interface LeadFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultMoto?: string;
}

export default function LeadFormModal({
  isOpen,
  onClose,
  defaultMoto,
}: LeadFormModalProps) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting, isSubmitSuccessful },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { moto: defaultMoto || "" },
  });

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
      reset({ moto: defaultMoto || "" });
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen, defaultMoto, reset]);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [onClose]);

  const onSubmit = async (data: FormData) => {
    // Simulated delay for UX
    await new Promise((resolve) => setTimeout(resolve, 1500));
    // Build WhatsApp message
    const msg = encodeURIComponent(
      `Olá! Quero agendar um Test Ride.\n\nNome: ${data.name}\nMoto: ${data.moto}\n${data.message ? `Mensagem: ${data.message}` : ""}`
    );
    window.open(`https://wa.me/5522997536124?text=${msg}`, "_blank");
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/90 backdrop-blur-sm z-[100]"
            aria-hidden="true"
          />

          {/* Modal */}
          <div
            className="fixed inset-0 z-[101] flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="relative bg-[#111111] border border-white/10 rounded-sm w-full max-w-lg overflow-hidden shadow-[0_0_100px_rgba(230,0,0,0.1)]"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Red accent top bar */}
              <div className="h-1 bg-[#E60000] w-full" />

              <div className="p-8">
                {/* Close */}
                <button
                  onClick={onClose}
                  className="absolute top-5 right-5 w-8 h-8 flex items-center justify-center text-white/40 hover:text-white transition-colors"
                  aria-label="Fechar modal"
                >
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>

                <AnimatePresence mode="wait">
                  {isSubmitSuccessful ? (
                    /* Success State */
                    <motion.div
                      key="success"
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="py-8 flex flex-col items-center text-center"
                    >
                      <motion.div
                        initial={{ scale: 0, rotate: -180 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{
                          type: "spring",
                          stiffness: 200,
                          damping: 15,
                        }}
                        className="w-20 h-20 rounded-full bg-[#E60000]/10 border border-[#E60000]/30 flex items-center justify-center mb-6"
                      >
                        <svg
                          className="w-10 h-10 text-[#E60000]"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth={2.5}
                          aria-hidden="true"
                        >
                          <motion.path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M5 13l4 4L19 7"
                            initial={{ pathLength: 0 }}
                            animate={{ pathLength: 1 }}
                            transition={{ duration: 0.5, delay: 0.3 }}
                          />
                        </svg>
                      </motion.div>
                      <h3
                        className="text-white text-2xl font-black mb-3 tracking-tight"
                        style={{ fontFamily: "var(--font-syncopate)" }}
                      >
                        Recebemos seu interesse!
                      </h3>
                      <p className="text-white/50 text-sm leading-relaxed mb-6">
                        Você será redirecionado para nosso WhatsApp para
                        confirmar seu agendamento. Prepare-se para a experiência
                        da sua vida!
                      </p>
                      <button
                        onClick={onClose}
                        className="px-6 py-3 bg-[#E60000] text-white text-sm font-bold tracking-widest uppercase rounded-sm hover:bg-[#cc0000] transition-colors"
                      >
                        Fechar
                      </button>
                    </motion.div>
                  ) : (
                    /* Form State */
                    <motion.div key="form" initial={{ opacity: 1 }}>
                      <h2
                        id="modal-title"
                        className="text-white text-2xl font-black tracking-tight mb-2"
                        style={{ fontFamily: "var(--font-syncopate)" }}
                      >
                        Agendar Test Ride
                      </h2>
                      <p className="text-white/40 text-sm mb-8">
                        Preencha seus dados e nossa equipe entrará em contato
                        para confirmar seu agendamento.
                      </p>

                      <form onSubmit={handleSubmit(onSubmit)} noValidate>
                        <div className="space-y-4">
                          {/* Name */}
                          <div>
                            <label
                              htmlFor="modal-name"
                              className="block text-white/60 text-xs tracking-widest uppercase mb-2"
                            >
                              Nome Completo
                            </label>
                            <input
                              id="modal-name"
                              {...register("name")}
                              type="text"
                              placeholder="Seu nome"
                              className={`w-full bg-white/5 border ${errors.name ? "border-red-500" : "border-white/10"} rounded-sm px-4 py-3 text-white text-sm placeholder:text-white/20 focus:outline-none focus:border-[#E60000]/60 transition-colors`}
                            />
                            {errors.name && (
                              <p className="text-red-400 text-xs mt-1">
                                {errors.name.message}
                              </p>
                            )}
                          </div>

                          {/* WhatsApp */}
                          <div>
                            <label
                              htmlFor="modal-whatsapp"
                              className="block text-white/60 text-xs tracking-widest uppercase mb-2"
                            >
                              WhatsApp
                            </label>
                            <input
                              id="modal-whatsapp"
                              {...register("whatsapp")}
                              type="tel"
                              placeholder="(22) 99999-9999"
                              className={`w-full bg-white/5 border ${errors.whatsapp ? "border-red-500" : "border-white/10"} rounded-sm px-4 py-3 text-white text-sm placeholder:text-white/20 focus:outline-none focus:border-[#E60000]/60 transition-colors`}
                            />
                            {errors.whatsapp && (
                              <p className="text-red-400 text-xs mt-1">
                                {errors.whatsapp.message}
                              </p>
                            )}
                          </div>

                          {/* Moto */}
                          <div>
                            <label
                              htmlFor="modal-moto"
                              className="block text-white/60 text-xs tracking-widest uppercase mb-2"
                            >
                              Moto de Interesse
                            </label>
                            <select
                              id="modal-moto"
                              {...register("moto")}
                              className={`w-full bg-white/5 border ${errors.moto ? "border-red-500" : "border-white/10"} rounded-sm px-4 py-3 text-white text-sm focus:outline-none focus:border-[#E60000]/60 transition-colors appearance-none cursor-pointer`}
                            >
                              <option value="" disabled className="bg-[#111]">
                                Selecione...
                              </option>
                              {motorcycles.map((m) => (
                                <option
                                  key={m.id}
                                  value={`${m.brand} ${m.name}`}
                                  className="bg-[#111]"
                                >
                                  {m.brand} {m.name} — {m.categoryLabel}
                                </option>
                              ))}
                              <option value="Outra" className="bg-[#111]">
                                Outra / Não sei ainda
                              </option>
                            </select>
                            {errors.moto && (
                              <p className="text-red-400 text-xs mt-1">
                                {errors.moto.message}
                              </p>
                            )}
                          </div>

                          {/* Message */}
                          <div>
                            <label
                              htmlFor="modal-message"
                              className="block text-white/60 text-xs tracking-widest uppercase mb-2"
                            >
                              Mensagem{" "}
                              <span className="text-white/20 normal-case tracking-normal">
                                (opcional)
                              </span>
                            </label>
                            <textarea
                              id="modal-message"
                              {...register("message")}
                              rows={3}
                              placeholder="Dúvidas ou informações adicionais..."
                              className="w-full bg-white/5 border border-white/10 rounded-sm px-4 py-3 text-white text-sm placeholder:text-white/20 focus:outline-none focus:border-[#E60000]/60 transition-colors resize-none"
                            />
                          </div>
                        </div>

                        <button
                          type="submit"
                          id="modal-submit"
                          disabled={isSubmitting}
                          className="w-full mt-6 py-4 bg-[#E60000] text-white font-bold text-sm tracking-widest uppercase rounded-sm hover:bg-[#cc0000] hover:shadow-[0_0_30px_rgba(230,0,0,0.4)] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3"
                          aria-label="Enviar agendamento de test ride"
                        >
                          {isSubmitting ? (
                            <>
                              <motion.div
                                animate={{ rotate: 360 }}
                                transition={{
                                  duration: 1,
                                  repeat: Infinity,
                                  ease: "linear",
                                }}
                                className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full"
                              />
                              Enviando...
                            </>
                          ) : (
                            <>
                              Confirmar Agendamento
                              <svg
                                className="w-4 h-4"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                                strokeWidth={2.5}
                                aria-hidden="true"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  d="M13 7l5 5m0 0l-5 5m5-5H6"
                                />
                              </svg>
                            </>
                          )}
                        </button>
                      </form>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
