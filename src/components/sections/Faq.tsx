"use client";

import {
  AnimatePresence,
  motion,
  useInView,
  type Variants,
} from "framer-motion";
import { useRef, useState } from "react";

const faqItems = [
  {
    question: "How do I book a KRUZE ride?",
    answer:
      "You can book through the KRUZE app or contact our team directly for assistance.",
  },
  {
    question: "Are airport pickups and drop-offs available 24/7?",
    answer:
      "Yes. Airport transfers are available around the clock, subject to advance booking availability.",
  },
  {
    question: "What is included in Kruze Care?",
    answer:
      "Kruze Care includes thoughtful ride essentials such as water and tissues for your comfort.",
  },
  {
    question: "Can I book rides for an event or wedding?",
    answer:
      "Yes. We can sort guest rides for weddings, events, and special occasions, so everyone gets there smoothly.",
  },
  {
    question: "Does KRUZE provide outstation trips?",
    answer:
      "Yes. We offer comfortable, flexible outstation travel for journeys beyond Delhi NCR.",
  },
  {
    question: "How can I contact KRUZE support?",
    answer:
      "Our human support team is available on WhatsApp, calls, and email.",
  },
];

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 25 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

export default function Faq() {
  const ref = useRef<HTMLElement>(null);
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const isInView = useInView(ref, {
    once: true,
    amount: 0.15,
  });

  return (
    <section
      ref={ref}
      className="w-full bg-[#F1F4F3] px-6 py-24 text-[#0E2238] md:px-12 md:py-32 lg:px-20"
    >
      <div className="mx-auto max-w-[1600px]">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="mx-auto max-w-5xl text-center"
        >
          <p className="mb-6 text-xs font-medium uppercase tracking-[0.22em] text-[#0E2238]/55">
            FAQ
          </p>

          <h2 className="font-google text-[clamp(3rem,5.5vw,6.5rem)] leading-[0.9] tracking-[-0.05em]">
            Everything you need to know before your journey.
          </h2>
        </motion.div>

        <div className="mt-16 grid grid-cols-1 gap-10 lg:grid-cols-[0.72fr_1.28fr]">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="h-fit rounded-[2rem] bg-[#E1E8E7] p-8 md:p-10"
          >
            <p className="text-xs uppercase tracking-[0.2em] text-[#0E2238]/55">
              Talk to us
            </p>

            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#0E2238]/70">
              Our team is here to help. Reach out and we will reply shortly.
            </p>

            <a
              href="tel:+918910111250"
              className="mt-10 inline-flex items-center gap-3 rounded-full bg-[#0E2238] px-5 py-3 text-sm font-medium text-[#F1F4F3] transition hover:gap-5"
            >
              Contact us <span>&rarr;</span>
            </a>
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
          >
            {faqItems.map((item, index) => {
              const isOpen = openIndex === index;

              return (
                <div
                  key={item.question}
                  className="border-b border-[#0E2238]/15 first:border-t"
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="flex w-full items-center justify-between gap-6 py-6 text-left md:py-7"
                  >
                    <span className="font-google text-lg tracking-[-0.02em] md:text-xl">
                      {item.question}
                    </span>

                    <motion.span
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      className="text-2xl font-light"
                    >
                      +
                    </motion.span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35 }}
                        className="overflow-hidden"
                      >
                        <p className="max-w-2xl pb-7 text-sm leading-relaxed text-[#0E2238]/70">
                          {item.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
