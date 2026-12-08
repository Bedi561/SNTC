"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const backgroundScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);
  const backgroundY = useTransform(scrollYProgress, [0, 1], ["-3%", "2%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, -70]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      ref={heroRef}
      className="relative left-1/2 isolate h-[100svh] min-h-[620px] w-screen max-w-none -translate-x-1/2 overflow-hidden bg-[#161616] text-white"
    >
      <motion.video
        aria-hidden="true"
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        className="absolute inset-0 h-full w-full object-cover object-[center_45%]"
        style={{ scale: backgroundScale, y: backgroundY }}
      >
        <source
          src="https://gudz-main-media.s3.ap-south-1.amazonaws.com/IMG_5280.MP4"
          type="video/mp4"
        />
      </motion.video>

      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-black/20" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/35 via-transparent to-transparent" />

      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 mx-auto flex h-full w-full max-w-[1600px] items-end px-6 pb-[clamp(3rem,9vh,7.5rem)] md:px-12 lg:px-20"
      >
        <div className="max-w-[650px]">
          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="text-[clamp(2.75rem,6.5vw,6rem)] leading-[0.9] tracking-[-0.06em] text-white"
          >
            Make every
            <br />
            <span className="font-playfair italic font-normal tracking-[-0.045em]">journey count.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-[370px] text-sm font-medium leading-relaxed text-white/90 md:text-base"
          >
            Your reliable ride across Delhi NCR, for everyday trips, airport
            transfers, and everywhere in between.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7 flex flex-wrap gap-3"
          >
            <a
              href="https://play.google.com/store/apps/details?id=com.kruzeplatform.user&hl=en_IN&pli=1"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center rounded-full border border-white/70 bg-white px-5 py-3 text-sm font-semibold text-[#0E172F] transition hover:-translate-y-0.5 hover:bg-white/90"
            >
              Google Play <span aria-hidden="true" className="ml-2">↗</span>
            </a>
            <a
              href="https://apps.apple.com/in/app/kruze-ride-hailing/id6787194435"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center rounded-full border border-white/70 bg-black/25 px-5 py-3 text-sm font-semibold text-white backdrop-blur-sm transition hover:-translate-y-0.5 hover:bg-black/40"
            >
              App Store <span aria-hidden="true" className="ml-2">↗</span>
            </a>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
