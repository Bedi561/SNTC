"use client";

import { AnimatePresence } from "framer-motion";
import { useState } from "react";

import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Services from "@/components/sections/Services";
import Footer from "@/components/sections/Footer";
import LoaderScreen from "@/components/sections/LoaderScreen";

import Testimonials from "@/components/sections/TestimonialSection";
import Faq from "@/components/sections/Faq";
import BeyondRides from "@/components/sections/BeyondRides";

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <>
      <AnimatePresence>
        {isLoading && (
          <LoaderScreen onComplete={() => setIsLoading(false)} />
        )}
      </AnimatePresence>

      <main className="w-full overflow-x-clip">
        <Hero />

        <About />
        <Services />
        <BeyondRides/>
        <Testimonials />
        <section className="w-full bg-[#F1F4F3] px-6 py-24 text-[#0E2238] md:px-12 md:py-32 lg:px-20">
          <div className="mx-auto flex max-w-[1500px] flex-col items-center text-center">
            <h2 className="max-w-[1200px] text-[clamp(2.6rem,6.2vw,6.2rem)] font-semibold leading-[1.02] tracking-[-0.055em]">
              Join the community that gets you there.
            </h2>
            <p className="mt-8 max-w-[680px] text-sm leading-relaxed text-[#0E2238]/65 md:text-base">
              Working professionals across Delhi NCR use KRUZE for daily pick-up and drop-off. No surge pricing, just a reliable ride to work and back.
            </p>
            <a
              href="https://qr.kruze.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-12 inline-flex min-h-14 items-center gap-3 rounded-xl bg-[#0E2238] px-8 py-4 text-base font-semibold text-white transition hover:-translate-y-0.5 hover:bg-[#0B1B2D]"
            >
              Get the KRUZE app <span aria-hidden="true">↗</span>
            </a>
          </div>
        </section>
        <Faq/>

        <Footer />
      </main>
    </>
  );
}
