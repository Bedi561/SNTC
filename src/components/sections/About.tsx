"use client";

import { motion, useInView, type Variants } from "framer-motion";
import { useRef } from "react";

const features = [
  ["01", "Always on time"],
  ["02", "Comfort that hits different"],
  ["03", "24/7 support"],
  ["04", "Made for you"],
];

const containerStagger: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.14 },
  },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.85,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

export default function About() {
  const ref = useRef<HTMLElement>(null);

  const isInView = useInView(ref, {
    once: true,
    amount: 0.25,
  });

  return (
    <section
      ref={ref}
      id="about"
      className="w-full bg-[#F1F4F3] px-6 py-24 text-[#0E2238] md:px-12 md:py-32 lg:px-20"
    >
      <motion.div
        variants={containerStagger}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        className="mx-auto grid max-w-[1600px] grid-cols-1 gap-14 lg:grid-cols-2 lg:gap-24"
      >
        <div>
          <motion.p
            variants={fadeUp}
            className="mb-6 text-xs font-medium uppercase tracking-[0.22em] text-[#0E2238]/55"
          >
            About KRUZE
          </motion.p>

          <motion.h2
            variants={fadeUp}
            className="font-google max-w-3xl text-[clamp(3.5rem,6vw,7rem)] leading-[0.9] tracking-[-0.045em]"
          >
            Made for a better way to move.
          </motion.h2>
        </div>

        <motion.div variants={fadeUp} className="grid grid-cols-2">
          {features.map(([number, title], index) => (
            <div
              key={title}
              className={`min-h-40 py-6 ${
                index < 2 ? "border-b border-[#0E2238]/15" : ""
              } ${
                index % 2 === 0
                  ? "border-r border-[#0E2238]/15 pr-6"
                  : "pl-6"
              }`}
            >
              <p className="text-xs tracking-[0.14em] text-[#0E2238]/45">
                {number}
              </p>

              <h3 className="font-google mt-10 text-xl tracking-[-0.025em]">
                {title}
              </h3>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
