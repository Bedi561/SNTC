"use client";

import { motion, useInView, type Variants } from "framer-motion";
import { useRef, useState } from "react";

const testimonials = [
  {
    quote:
      "The ride was seamless from pickup to drop-off. The car was immaculate, the chauffeur was professional, and I arrived completely relaxed.",
    name: "Aarav Mehta",
    location: "Gurugram, Delhi NCR",
    initials: "AM",
    image: "/images/testimonial-1.jpg",
  },
  {
    quote:
      "KRUZE made an early airport transfer feel effortless. On time, comfortable, and genuinely premium.",
    name: "Riya Kapoor",
    location: "Vasant Kunj, Delhi",
    initials: "RK",
    image: "/images/testimonial-2.jpg",
  },
  {
    quote:
      "For client meetings, I need reliability without having to think about it. KRUZE gets that exactly right.",
    name: "Kabir Shah",
    location: "Cyber City, Gurugram",
    initials: "KS",
    image: "/images/testimonial-3.jpg",
  },
];

const container: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.14,
    },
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

export default function TestimonialSection() {
  const ref = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const isInView = useInView(ref, {
    once: true,
    amount: 0.2,
  });

  const activeTestimonial = testimonials[activeIndex];

  const showPrevious = () => {
    setActiveIndex(
      (current) => (current - 1 + testimonials.length) % testimonials.length
    );
  };

  const showNext = () => {
    setActiveIndex((current) => (current + 1) % testimonials.length);
  };

  return (
    <section
      ref={ref}
      className="w-full overflow-hidden bg-[#F1F4F3] px-6 py-24 text-[#112840] md:px-12 md:py-32 lg:px-20"
    >
      <motion.div
        variants={container}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        className="mx-auto max-w-[1600px]"
      >
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-24">
          <div>
            <motion.p
              variants={fadeUp}
              className="mb-6 text-xs font-medium uppercase tracking-[0.22em] text-[#112840]/55"
            >
              Testimonials
            </motion.p>

            <motion.h2
              variants={fadeUp}
              className="font-google max-w-3xl text-[clamp(3.2rem,5.5vw,6.5rem)] leading-[0.9] tracking-[-0.045em]"
            >
              What riders say about us.
            </motion.h2>
          </div>

          <motion.div
            variants={fadeUp}
            className="flex flex-col justify-end lg:pb-2"
          >
            <p className="max-w-xl text-lg leading-relaxed text-[#112840]/70 md:text-xl">
              Thoughtful journeys, dependable service, and a ride experience
              people look forward to repeating.
            </p>
          </motion.div>
        </div>

        <motion.div
          variants={fadeUp}
          className="mt-16 grid min-h-[440px] grid-cols-1 overflow-hidden rounded-[2rem] bg-[#112840] text-[#F1F4F3] lg:mt-24 lg:grid-cols-[1.4fr_0.6fr]"
        >
          <div className="flex flex-col justify-between p-8 md:p-12 lg:p-16">
            <span className="font-playfair text-7xl leading-none text-[#F1F4F3]/45">
              &ldquo;
            </span>

            <motion.blockquote
              key={activeTestimonial.name}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                ease: [0.22, 1, 0.36, 1] as const,
              }}
              className="font-google max-w-4xl text-[clamp(2rem,3.5vw,4.1rem)] leading-[1.02] tracking-[-0.04em]"
            >
              {activeTestimonial.quote}
            </motion.blockquote>

            <motion.div
              key={`${activeTestimonial.name}-author`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.45, delay: 0.12 }}
              className="mt-10 flex items-center gap-4"
            >
              <div className="grid h-12 w-12 place-items-center rounded-full bg-[#F1F4F3] text-xs font-medium text-[#112840]">
                {activeTestimonial.initials}
              </div>

              <div>
                <p className="text-sm font-medium">{activeTestimonial.name}</p>
                <p className="mt-1 text-xs text-[#F1F4F3]/55">
                  {activeTestimonial.location}
                </p>
              </div>
            </motion.div>
          </div>

          {/* Image holder replacing the right-side selector area */}
          <div className="relative min-h-[300px] overflow-hidden border-t border-[#F1F4F3]/15 lg:min-h-0 lg:border-l lg:border-t-0">
            <motion.div
              key={activeTestimonial.image}
              initial={{ opacity: 0, scale: 1.04 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0 bg-cover bg-center"
              style={{
                backgroundImage: `url(${activeTestimonial.image})`,
              }}
            />

            <div className="absolute inset-0 bg-gradient-to-t from-[#112840]/85 via-[#112840]/10 to-[#112840]/30" />

            <div className="relative flex h-full min-h-[300px] flex-col justify-between p-8 md:p-12">
              <div className="flex items-center justify-between">
                <p className="text-xs uppercase tracking-[0.2em] text-[#F1F4F3]/70">
                  Rider stories
                </p>

                <p className="font-google text-3xl tracking-[-0.06em]">
                  0{activeIndex + 1}
                  <span className="text-[#F1F4F3]/55">
                    /0{testimonials.length}
                  </span>
                </p>
              </div>

              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={showPrevious}
                  aria-label="Previous testimonial"
                  className="grid h-12 w-12 place-items-center rounded-full border border-[#F1F4F3]/50 text-xl transition hover:bg-[#F1F4F3] hover:text-[#112840]"
                >
                  &larr;
                </button>

                <button
                  type="button"
                  onClick={showNext}
                  aria-label="Next testimonial"
                  className="grid h-12 w-12 place-items-center rounded-full border border-[#F1F4F3]/50 text-xl transition hover:bg-[#F1F4F3] hover:text-[#112840]"
                >
                  &rarr;
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}