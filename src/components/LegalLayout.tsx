"use client";

import { motion, type Variants } from "framer-motion";
import Link from "next/link";
import type { ReactNode } from "react";

import Footer from "@/components/sections/Footer";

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

type LegalLayoutProps = {
  eyebrow?: string;
  title: string;
  updated?: string;
  children: ReactNode;
};

// Page <title> and description come from each page's `metadata` export.
export default function LegalLayout({
  eyebrow = "Legal",
  title,
  updated,
  children,
}: LegalLayoutProps) {
  return (
    <main className="w-full overflow-x-clip">
      <section className="relative w-full bg-[#0E2238] px-6 pb-20 pt-8 text-[#F1F4F3] md:px-12 md:pb-28 lg:px-20">
        <div className="mx-auto max-w-[1600px]">
          <nav className="flex items-center justify-between">
            <Link href="/" aria-label="Back to home">
              <img
                src="/Group.png"
                alt="KRUZE"
                className="w-24 object-contain md:w-28"
              />
            </Link>

            <Link
              href="/"
              className="inline-flex items-center gap-2 text-sm text-[#F1F4F3]/60 transition-all hover:gap-3 hover:text-[#F1F4F3]"
            >
              <span aria-hidden="true">&larr;</span> Home
            </Link>
          </nav>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="mt-20 md:mt-28"
          >
            <p className="mb-6 text-xs font-medium uppercase tracking-[0.22em] text-[#F1F4F3]/50">
              {eyebrow}
            </p>

            <h1 className="font-google max-w-4xl text-[clamp(3rem,6vw,6.5rem)] leading-[0.9] tracking-[-0.05em]">
              {title}
            </h1>

            {updated && (
              <p className="mt-6 text-sm text-[#F1F4F3]/55">
                Last updated: {updated}
              </p>
            )}
          </motion.div>
        </div>
      </section>

      <section className="w-full bg-[#F1F4F3] px-6 py-20 text-[#0E2238] md:px-12 md:py-28 lg:px-20">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="mx-auto max-w-[1600px]"
        >
          <div className="max-w-3xl space-y-16">{children}</div>
        </motion.div>
      </section>

      <Footer />
    </main>
  );
}

export function LegalSection({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="space-y-5">
      <h2 className="font-google text-2xl tracking-[-0.03em] md:text-3xl">
        {title}
      </h2>

      <div className="space-y-4 text-sm leading-relaxed text-[#0E2238]/70 md:text-base">
        {children}
      </div>
    </section>
  );
}

export function LegalList({ items }: { items: ReactNode[] }) {
  return (
    <ul className="space-y-3 pl-5">
      {items.map((item, index) => (
        <li key={index} className="list-disc marker:text-[#0E2238]/35">
          {item}
        </li>
      ))}
    </ul>
  );
}
