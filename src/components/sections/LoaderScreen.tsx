"use client";

import { motion } from "framer-motion";
import { useEffect } from "react";

type LoaderScreenProps = {
  onComplete: () => void;
};

export default function LoaderScreen({ onComplete }: LoaderScreenProps) {
  useEffect(() => {
    const timer = window.setTimeout(() => {
      onComplete();
    }, 1300);

    return () => window.clearTimeout(timer);
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{
        opacity: 0,
        transition: {
          duration: 0.45,
          ease: [0.22, 1, 0.36, 1] as const,
        },
      }}
      className="fixed inset-0 z-[100] grid place-items-center bg-[#171717] px-6 text-white"
    >
      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{
          duration: 0.6,
          delay: 0.05,
          ease: [0.22, 1, 0.36, 1] as const,
        }}
        className="text-center"
      >
        <img
          src="/Group.png"
          alt="KRUZE"
          className="mx-auto w-40 object-contain md:w-52"
        />

        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{
            duration: 0.45,
            delay: 0.35,
            ease: [0.22, 1, 0.36, 1] as const,
          }}
          className="mx-auto mt-7 h-px w-28 origin-center bg-white/45"
        />

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.5 }}
          className="mt-5 text-[10px] font-medium uppercase tracking-[0.28em] text-white/80"
        >
          Rides, made easy
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.65 }}
          className="mt-2 text-[10px] uppercase tracking-[0.16em] text-white/50"
        >
          Delhi NCR · 24/7
        </motion.p>
      </motion.div>
    </motion.div>
  );
}
