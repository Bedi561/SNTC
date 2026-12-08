"use client";

import { motion, useInView, type Variants } from "framer-motion";
import { useEffect, useRef, useState } from "react";

// Draft quote copy: confirm these with each person before publishing as testimonials.
const testimonials = [
  { quote: "Having a regular pickup for work makes my weekday commute across Delhi NCR much easier.", name: "Mudit Bansal" },
  { quote: "I use KRUZE for airport drop-offs when I have an early flight. It makes the start of the trip feel calmer.", name: "Aklakh Ahmed" },
  { quote: "It is easy to book a ride after work when I am meeting friends for dinner or a night out.", name: "Anish" },
  { quote: "The daily office pickup and drop-off has become a dependable part of my routine.", name: "Sonal" },
  { quote: "When I have plans around the city, I can book a ride and focus on enjoying the day.", name: "Anthony" },
  { quote: "Airport pickups are one less thing to worry about when I am coming back from a work trip.", name: "Ravi Sharma" },
  { quote: "I rely on KRUZE for my office commute and for getting across town on busy days.", name: "Deepika Puri" },
  { quote: "Whether I am heading to work or setting off for a weekend trip, the ride is comfortable and straightforward.", name: "Kush" },
  { quote: "KRUZE makes it easier to get to a show, dinner, or whatever is happening in the city.", name: "Naman" },
  { quote: "Booking my ride to work and back is simple, and I do not have to deal with surge pricing.", name: "Akansha" },
  { quote: "For early airport runs, having a ride sorted ahead of time makes all the difference.", name: "Nitin Thapa" },
  { quote: "I use KRUZE for office days, errands, and meeting friends. It fits the way I move around Delhi NCR.", name: "Priya" },
  { quote: "From my weekday commute to evening plans, I can count on a comfortable ride across town.", name: "Sandhya" },
  { quote: "It has become my go-to for getting to work, the airport, or a weekend plan without surge pricing.", name: "Mayank" },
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
  const [isPaused, setIsPaused] = useState(false);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const activeTestimonial = testimonials[activeIndex];

  const showPrevious = () => {
    setActiveIndex((current) => (current - 1 + testimonials.length) % testimonials.length);
  };

  const showNext = () => {
    setActiveIndex((current) => (current + 1) % testimonials.length);
  };

  useEffect(() => {
    if (isPaused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const interval = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % testimonials.length);
    }, 6500);

    return () => window.clearInterval(interval);
  }, [isPaused]);

  return (
    <section
      ref={ref}
      className="w-full overflow-hidden bg-[#F1F4F3] px-6 py-24 text-[#0E2238] md:px-12 md:py-32 lg:px-20"
    >
      <motion.div
        variants={container}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        className="mx-auto max-w-[1600px]"
      >
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-24">
          <div>
            <motion.p variants={fadeUp} className="mb-6 text-xs font-medium uppercase tracking-[0.22em] text-[#0E2238]/55">
              Testimonials
            </motion.p>
            <motion.h2 variants={fadeUp} className="font-google max-w-3xl text-[clamp(3.2rem,5.5vw,6.5rem)] leading-[0.9] tracking-[-0.045em]">
              What riders say about us.
            </motion.h2>
          </div>
          <motion.div variants={fadeUp} className="flex flex-col justify-end lg:pb-2">
            <p className="max-w-xl text-lg leading-relaxed text-[#0E2238]/70 md:text-xl">
              Thoughtful journeys, dependable service, and a ride experience people look forward to repeating.
            </p>
          </motion.div>
        </div>

        <motion.div
          variants={fadeUp}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocusCapture={() => setIsPaused(true)}
          onBlurCapture={() => setIsPaused(false)}
          className="mt-16 grid min-h-[440px] grid-cols-1 overflow-hidden rounded-[2rem] bg-[#0E2238] text-[#F1F4F3] lg:mt-24 lg:grid-cols-[1.4fr_0.6fr]"
        >
          <div className="flex flex-col justify-between p-8 md:p-12 lg:p-16">
            <span className="font-playfair text-7xl leading-none text-[#F1F4F3]/45">&ldquo;</span>
            <motion.blockquote
              key={activeTestimonial.name}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] as const }}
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
              <div className="grid h-12 w-12 place-items-center rounded-full bg-[#F1F4F3] text-xs font-medium text-[#0E2238]">
                {activeTestimonial.name.split(" ").map((part) => part[0]).join("").toUpperCase()}
              </div>
              <div>
                <p className="text-sm font-medium">{activeTestimonial.name}</p>
                <p className="mt-1 text-xs text-[#F1F4F3]/55">Working Professional · Delhi NCR</p>
              </div>
            </motion.div>
          </div>

          <div className="min-h-[300px] border-t border-[#F1F4F3]/15 lg:min-h-0 lg:border-l lg:border-t-0">
            <div className="flex h-full min-h-[300px] flex-col justify-between p-8 md:p-12">
              <div className="flex items-center justify-between">
                <p className="text-xs uppercase tracking-[0.2em] text-[#F1F4F3]/70">Rider stories</p>
                <p className="font-google text-3xl tracking-[-0.06em]">
                  {String(activeIndex + 1).padStart(2, "0")}
                  <span className="text-[#F1F4F3]/55">/{String(testimonials.length).padStart(2, "0")}</span>
                </p>
              </div>
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={showPrevious}
                  aria-label="Previous testimonial"
                  className="grid h-12 w-12 place-items-center rounded-full border border-[#F1F4F3]/50 text-xl transition hover:bg-[#F1F4F3] hover:text-[#0E2238]"
                >
                  &larr;
                </button>
                <button
                  type="button"
                  onClick={showNext}
                  aria-label="Next testimonial"
                  className="grid h-12 w-12 place-items-center rounded-full border border-[#F1F4F3]/50 text-xl transition hover:bg-[#F1F4F3] hover:text-[#0E2238]"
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
