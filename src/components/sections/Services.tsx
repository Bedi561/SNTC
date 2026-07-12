"use client";

import { motion, useInView, type Variants } from "framer-motion";
import { useRef } from "react";

const services = [
  {
    number: "01",
    title: "City Rides",
    description:
      "Premium everyday rides across Delhi NCR, whenever your day needs to move.",
  },
  {
    number: "02",
    title: "Airport Transfers",
    description:
      "Reliable pickups and drop-offs planned around your flight, not the other way around.",
  },
  {
    number: "03",
    title: "Day Rentals",
    description:
      "Keep a KRUZE with you for meetings, shopping, errands, or a full day out.",
  },
  {
    number: "04",
    title: "Outstation Trips",
    description:
      "Intercity travel that feels composed, comfortable, and completely on your time.",
  },
];

const container: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.13 } },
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

export default function Services() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section
      ref={ref}
      id="services"
      className="w-full bg-[#112840] px-6 py-24 text-[#F1F4F3] md:px-12 md:py-32 lg:px-20"
    >
      <motion.div
        variants={container}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        className="mx-auto max-w-[1600px]"
      >
        <motion.p
          variants={fadeUp}
          className="mb-6 text-xs font-medium uppercase tracking-[0.22em] text-[#F1F4F3]/50"
        >
          Ways to ride
        </motion.p>

        <motion.h2
          variants={fadeUp}
          className="font-google max-w-5xl text-[clamp(3.4rem,6vw,7rem)] leading-[0.9] tracking-[-0.045em]"
        >
          Built around your day.
        </motion.h2>

        <div className="mt-16 grid grid-cols-1 gap-4 md:grid-cols-2">
          {services.map((service) => (
            <motion.div
              key={service.title}
              variants={fadeUp}
              className="group min-h-[280px] rounded-[2rem] bg-[#F1F4F3]/[0.07] p-8 transition duration-500 hover:-translate-y-2 hover:bg-[#F1F4F3]/[0.12] md:p-10"
            >
              <p className="text-xs tracking-[0.16em] text-[#F1F4F3]/45">
                {service.number}
              </p>

              <div className="mt-14">
                <h3 className="font-google text-4xl tracking-[-0.04em]">
                  {service.title}
                </h3>

                <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#F1F4F3]/65">
                  {service.description}
                </p>
              </div>

              <p className="mt-8 text-xl transition-transform duration-300 group-hover:translate-x-2">
                &rarr;
              </p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}