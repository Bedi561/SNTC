"use client";

import { motion, useInView, type Variants } from "framer-motion";
import { useRef } from "react";

const carePoints = [
  {
    number: "01",
    title: "Chauffeurs who get it",
    text: "Professional, punctual, and discreet.",
  },
  {
    number: "02",
    title: "Comfort, considered",
    text: "Water, tissues, and a clean car, always.",
  },
  {
    number: "03",
    title: "Always reachable",
    text: "Real support on call or WhatsApp.",
  },
];

const container: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

export default function WhyChooseUs() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section
      ref={ref}
      className="w-full bg-[#F1F4F3] px-6 py-24 text-[#0E2238] md:px-12 md:py-32 lg:px-20"
    >
      <motion.div
        variants={container}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        className="mx-auto max-w-[1600px]"
      >
        <motion.p
          variants={fadeUp}
          className="mb-6 text-xs font-medium uppercase tracking-[0.22em] text-[#0E2238]/55"
        >
          The KRUZE standard
        </motion.p>

        <motion.h2
          variants={fadeUp}
          className="font-google max-w-5xl text-[clamp(3.4rem,6vw,7rem)] leading-[0.9] tracking-[-0.045em]"
        >
          More care in every kilometre.
        </motion.h2>

        <div className="mt-16 grid grid-cols-1 gap-4 lg:grid-cols-3">
          {carePoints.map((point) => (
            <motion.div
              key={point.title}
              variants={fadeUp}
              className="min-h-72 rounded-[2rem] bg-[#0E2238] p-8 text-[#F1F4F3] md:p-10"
            >
              <p className="text-xs tracking-[0.16em] text-[#F1F4F3]/45">
                {point.number}
              </p>

              <h3 className="font-google mt-16 text-3xl tracking-[-0.035em]">
                {point.title}
              </h3>

              <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#F1F4F3]/65">
                {point.text}
              </p>
            </motion.div>
          ))}
        </div>

      </motion.div>
    </section>
  );
}
