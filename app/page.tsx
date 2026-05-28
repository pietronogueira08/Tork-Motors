"use client";

import { useState, Suspense, lazy } from "react";
import NavbarFramer from "@/components/NavbarFramer";
import HeroCinematic from "@/components/HeroCinematic";
import TrustBar from "@/components/TrustBar";
import PageTransition from "@/components/PageTransition";
import InteractiveStock from "@/components/InteractiveStock";
import LeadFormModal from "@/components/LeadFormModal";
import ExitIntentPopup from "@/components/ExitIntentPopup";

// Lazy load below-fold components
const TestimonialSlider = lazy(() => import("@/components/TestimonialSlider"));
const Footer = lazy(() => import("@/components/Footer"));

export default function Home() {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedMoto, setSelectedMoto] = useState<string | undefined>();

  const openModal = (motoName?: string) => {
    setSelectedMoto(motoName);
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setSelectedMoto(undefined);
  };

  return (
    <PageTransition>
      <main className="relative">
        {/* Navigation */}
        <NavbarFramer onOpenModal={() => openModal()} />

        {/* Hero */}
        <HeroCinematic onOpenModal={() => openModal()} />

        {/* Trust Bar — stats + marquee */}
        <TrustBar />

        {/* Interactive Stock */}
        <InteractiveStock onOpenModal={openModal} />

        {/* Testimonials (lazy) */}
        <Suspense
          fallback={
            <div className="h-64 bg-[#080808] flex items-center justify-center">
              <div className="w-8 h-8 border-2 border-[#E60000]/30 border-t-[#E60000] rounded-full animate-spin" />
            </div>
          }
        >
          <TestimonialSlider />
        </Suspense>

        {/* Footer (lazy) */}
        <Suspense fallback={<div className="h-96 bg-[#050505]" />}>
          <Footer />
        </Suspense>

        {/* Lead Form Modal */}
        <LeadFormModal
          isOpen={modalOpen}
          onClose={closeModal}
          defaultMoto={selectedMoto}
        />

        {/* Exit Intent Popup (desktop only) */}
        <ExitIntentPopup />
      </main>
    </PageTransition>
  );
}
