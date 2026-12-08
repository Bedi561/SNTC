"use client";

import {
  AnimatePresence,
  motion,
  useInView,
  type Variants,
} from "framer-motion";
import { useRef, useState } from "react";

const options = [
  {
    number: "01",
    title: "Events & Weddings",
    summary:
      "Guest mobility for celebrations, from the first welcome to the final goodbye.",
    details:
      "Coordinated cars, flexible pickup points, and a smooth experience for every guest.",
    stats: [
      { value: "1", label: "point of contact" },
      { value: "24/7", label: "ride support" },
      { value: "100%", label: "guest coordination" },
    ],
    cta: "Plan guest mobility",
    href: "tel:+918910111250",
  },
  {
    number: "02",
    title: "KRUZE ETS",
    summary:
      "Employee transportation, with the software ecosystem included.",
    details:
      "Cabs, rostering, live tracking, and reporting, managed in one place.",
    stats: [
      { value: "1", label: "transport partner" },
      { value: "24/7", label: "live support" },
      { value: "100%", label: "trip visibility" },
    ],
    cta: "Discover KRUZE ETS",
    href: "https://commute.kruze.in",
  },
];

const reveal: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

export default function BeyondRides() {
  const ref = useRef<HTMLElement>(null);
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const isInView = useInView(ref, {
    once: true,
    amount: 0.15,
  });

  return (
    <section
      ref={ref}
      className="bg-[#F1F4F3] px-6 py-24 text-[#0E2238] md:px-12 md:py-32 lg:px-20"
    >
      <div className="mx-auto max-w-[1600px]">
        <motion.div
          variants={reveal}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="mb-16 md:mb-24"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#0E2238]/55">
            Beyond everyday rides
          </p>

          <h2 className="font-google mt-5 text-[clamp(2.8rem,5vw,6rem)] font-semibold leading-[0.92] tracking-[-0.055em]">
            More ways to move.
          </h2>
        </motion.div>

        <motion.div
          variants={reveal}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="border-t border-[#0E2238]/15"
        >
          {options.map((option, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={option.title}
                className="border-b border-[#0E2238]/15"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  aria-expanded={isOpen}
                  className="grid w-full grid-cols-[36px_minmax(0,1fr)_24px] gap-x-5 gap-y-4 py-8 text-left md:grid-cols-[70px_minmax(0,1.45fr)_minmax(240px,0.65fr)_28px] md:items-center md:gap-x-8 md:gap-y-0 md:py-11"
                >
                  <span className="text-xs font-medium tracking-[0.16em] text-[#0E2238]/45">
                    {option.number}
                  </span>

                  <h3 className="font-google text-[clamp(2.25rem,4vw,5.2rem)] leading-[0.9] tracking-[-0.06em]">
                    {option.title === "KRUZE ETS" ? (
                      <span className="flex flex-col items-start gap-3">
                        <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.18em] text-[#0E2238]/60">
                          B2B SaaS for employee transport
                        </span>
                        <img
                          src="/Group.png"
                          alt="KRUZE ETS"
                          className="h-auto w-[clamp(10rem,20vw,20rem)] brightness-0 object-contain"
                        />
                      </span>
                    ) : (
                      option.title
                    )}
                  </h3>

                  <p className="col-span-2 col-start-2 max-w-sm text-sm leading-relaxed text-[#0E2238]/65 md:col-span-1 md:col-start-auto md:text-base">
                    {option.summary}
                  </p>

                  <span
                    aria-hidden="true"
                    className={`col-start-3 row-start-1 text-2xl font-light leading-none transition-transform duration-300 md:col-start-auto md:row-start-auto ${
                      isOpen ? "rotate-45" : ""
                    }`}
                  >
                    +
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{
                        duration: 0.35,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="overflow-hidden"
                    >
                      <div className="grid grid-cols-[36px_minmax(0,1fr)_24px] gap-x-5 pb-10 md:grid-cols-[70px_minmax(0,1.45fr)_minmax(240px,0.65fr)_28px] md:gap-x-8 md:pb-12">
                        <div className="col-span-2 col-start-2 grid grid-cols-3 gap-3 md:col-span-1 md:col-start-2 md:gap-5">
                          {option.stats.map((stat) => (
                            <div key={stat.label}>
                              <p className="font-google text-2xl leading-none tracking-[-0.04em] md:text-3xl">
                                {stat.value}
                              </p>
                              <p className="mt-1 text-[10px] uppercase tracking-[0.12em] text-[#0E2238]/50">
                                {stat.label}
                              </p>
                            </div>
                          ))}
                        </div>

                        <div className="col-span-2 col-start-2 mt-9 max-w-sm md:col-span-1 md:col-start-3 md:mt-0">
                          <p className="text-base leading-relaxed text-[#0E2238]/70">
                            {option.details}
                          </p>

                          <a
                            href={option.href}
                            target={
                              option.href.startsWith("http")
                                ? "_blank"
                                : undefined
                            }
                            rel={
                              option.href.startsWith("http")
                                ? "noreferrer"
                                : undefined
                            }
                            className="mt-7 inline-flex items-center gap-3 border-b border-[#0E2238] pb-1.5 text-sm font-medium transition-[gap] hover:gap-5"
                          >
                            {option.cta}
                            <span aria-hidden="true">&rarr;</span>
                          </a>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
