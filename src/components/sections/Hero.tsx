"use client";

import {
  motion,
  useScroll,
  useTransform,
  type Variants,
} from "framer-motion";
import { useRef } from "react";


const reveal: Variants = {
  hidden: {
    opacity: 0,
    y: 45,
    filter: "blur(8px)",
  },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 1.15,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const backgroundScale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);
  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "9%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  return (
    <section
      ref={heroRef}
      className="relative left-1/2 isolate h-[100svh] min-h-[760px] w-screen max-w-none -translate-x-1/2 overflow-hidden bg-[#161616] text-white"
    >
      {/* Background image + premium cinematic overlay */}
     <motion.div
  className="absolute inset-0"
 style={{
  scale: backgroundScale,
  y: backgroundY,
  backgroundImage:
    "linear-gradient(rgba(17, 40, 64, 0.16), rgba(17, 40, 64, 0.16)), url('/f.png')",
  backgroundSize: "cover",
  backgroundPosition: "center",
}}
/>

      <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/5 to-black/55" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/30 via-transparent to-black/10" />

      {/* <motion.nav
        initial={{ opacity: 0, y: -18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] as const }}
        className="absolute right-0 top-0 z-20"
      >
        <div className="px-6 py-7 md:px-12 lg:px-20">
          <img
            src="/Group.png"
            alt="KRUZE"
            className="w-28 object-contain md:w-32"
          />
        </div>
      </motion.nav> */}
      

      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 mx-auto flex h-full max-w-[1600px] flex-col justify-center gap-9 px-6 md:block md:gap-0 md:px-12 lg:px-20"
      >
        {/* Large editorial headline */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: {
              transition: {
                delayChildren: 0.2,
                staggerChildren: 0.12,
              },
            },
          }}
          className="order-1 md:absolute md:left-12 md:top-[14%] lg:left-20"
        >
          <motion.p
            variants={reveal}
            className="text-[clamp(3rem,13vw,4.5rem)] leading-[0.8] tracking-[-0.02em] text-white md:text-[clamp(4.7rem,8vw,8rem)]"
          >
            <span className="font-google tracking-[-0.02em]">F</span>
            <span className="font-playfair italic tracking-[-0.02em]">ind</span>
          </motion.p>

          <motion.p
            variants={reveal}
            className="mt-2 text-[clamp(3rem,13vw,4.5rem)] leading-[0.8] tracking-[-0.02em] text-white [word-spacing:-0.03em] md:text-[clamp(4.7rem,8vw,8rem)]"
          >
            <span className="font-google tracking-[-0.02em]">your </span>
            <span className="font-google tracking-[-0.02em]">nex</span>
            <span className="font-playfair italic tracking-[-0.02em]">t</span>
          </motion.p>
        </motion.div>

        {/* Bottom-left content */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="order-3 max-w-[320px] md:absolute md:left-12 md:top-[56%] lg:left-20"
        >
          

          <p className="text-base leading-[1.45] text-white/95 md:text-lg">
            Premium airport transfers, corporate mobility, and on-demand rides
            designed around your time.
          </p>

          <a
            href="#download"
            className="mt-8 inline-flex items-center gap-3 rounded-2xl bg-black px-6 py-4 text-sm font-medium transition duration-300 hover:-translate-y-1 hover:bg-white hover:text-black"
          >
            Discover
            <span className="text-lg leading-none">↗</span>
          </a>
        </motion.div>

        {/* Rating */}
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="order-4 md:absolute md:right-12 md:top-[40%] md:text-right lg:right-20"
        >
          <p className="text-lg tracking-[0.08em]">★★★★★ <span className="ml-1 tracking-normal">4.9/5</span></p>
          <p className="mt-1 text-sm text-white/90">
            Trusted by 10,000+ riders
          </p>
        </motion.div>

        {/* Large lower-right type */}
        <motion.div
          initial={{ opacity: 0, y: 34 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="order-2 md:absolute md:bottom-[18%] md:right-12 md:text-right lg:right-20"
        >
          <p className="font-google text-[clamp(2.4rem,11vw,3.2rem)] leading-[0.75] tracking-[-0.02em] md:text-[clamp(4.5rem,9vw,9.8em)]">
            unforgettable
          </p>
          <p className="font-google mt-3 text-[clamp(2.4rem,11vw,3.2rem)] leading-[0.75] tracking-[-0.02em] md:mt-5 md:text-[clamp(4.5rem,9vw,9.8em)]">
            <span className="font-playfair italic">ride.</span>
          </p>
        </motion.div>
      </motion.div>

    </section>
  );
}

