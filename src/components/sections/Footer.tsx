"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

export default function Footer() {
  const footerRef = useRef<HTMLElement>(null);

  const isInView = useInView(footerRef, {
    amount: 0.15,
    once: true,
  });

  return (
    <motion.footer
      ref={footerRef}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{
        duration: 0.9,
        ease: [0.22, 1, 0.36, 1] as const,
      }}
      className="relative w-full overflow-hidden bg-[#0E2238] px-6 pt-24 text-[#F1F4F3] md:px-12 md:pt-32 lg:px-20"
    >
      <div className="relative z-10 mx-auto max-w-[1600px]">
        <div className="grid grid-cols-1 gap-10 border-b border-[#F1F4F3]/20 pb-20 lg:grid-cols-[1.3fr_0.7fr] lg:items-end">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#F1F4F3]/50">
              Move elevated
            </p>

            <h2 className="font-google mt-7 max-w-5xl text-[clamp(3.5rem,6.5vw,8rem)] leading-[0.86] tracking-[-0.06em]">
              Your next ride starts here.
            </h2>
          </div>

          <div className="lg:pb-2">
            <p className="max-w-sm text-sm leading-relaxed text-[#F1F4F3]/65">
              From everyday city rides to airport transfers and business
              travel, KRUZE your way.
            </p>

          </div>
        </div>

        <div className="grid grid-cols-1 gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.5fr_0.7fr_0.7fr_0.7fr]">
          <div>
            <img src="/Group.png" alt="KRUZE" className="w-32 object-contain" />

            <p className="mt-6 max-w-xs text-sm leading-relaxed text-[#F1F4F3]/60">
              Good rides, thoughtful details, and journeys that feel easy.
            </p>
          </div>

          <div>
            <p className="text-[10px] uppercase tracking-[0.2em] text-[#F1F4F3]/45">
              Explore
            </p>

            <div className="mt-5 flex flex-col gap-3 text-sm">
              <a href="tel:+918910111250" className="w-fit transition hover:text-[#F1F4F3]/60">
                Contact us
              </a>
            </div>
          </div>

          <div>
            <p className="text-[10px] uppercase tracking-[0.2em] text-[#F1F4F3]/45">
              Connect
            </p>

            <div className="mt-5 flex flex-col gap-3 text-sm">
              <a
                href="https://www.instagram.com/kruze.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-fit transition hover:text-[#F1F4F3]/60"
              >
                Instagram
              </a>
            </div>
          </div>

          <div>
            <p className="text-[10px] uppercase tracking-[0.2em] text-[#F1F4F3]/45">
              Business
            </p>

            <div className="mt-5 flex flex-col gap-3 text-sm">
              <a
                href="https://kruze-ets.in"
                target="_blank"
                rel="noreferrer"
                className="w-fit transition hover:text-[#F1F4F3]/60"
              >
                KRUZE ETS &rarr;
              </a>
              <a href="tel:+918910111250" className="w-fit transition hover:text-[#F1F4F3]/60">
                Events & Weddings
              </a>
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-5 border-t border-[#F1F4F3]/15 py-7 text-xs text-[#F1F4F3]/55 sm:flex-row sm:items-center">
          <p className="flex items-center gap-2">
            © 2026
            <img src="/Group.png" alt="KRUZE" className="w-12 object-contain" />
          </p>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <a
              href="https://www.kruze.in/privacy-policy"
              target="_blank"
              rel="noopener noreferrer"
              className="transition hover:text-[#F1F4F3]"
            >
              Privacy Policy
            </a>
            <a
              href="https://www.kruze.in/terms-and-conditions"
              target="_blank"
              rel="noopener noreferrer"
              className="transition hover:text-[#F1F4F3]"
            >
              Terms &amp; Conditions
            </a>
            <span>Delhi NCR</span>
          </div>
        </div>
      </div>
    </motion.footer>
  );
}
