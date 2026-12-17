"use client";

import { AnimatePresence, motion, type Variants } from "framer-motion";
import { Check, LoaderCircle } from "lucide-react";
import Link from "next/link";
import { useState, type FormEvent } from "react";

type Submitted = { email: string; reference: string };

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

export default function DeleteAccountForm() {
  const [email, setEmail] = useState("");
  const [confirmed, setConfirmed] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState<Submitted | null>(null);

  const requestDeletion = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitting(true);
    setError("");

    try {
      const response = await fetch("/api/delete-account", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await response.json();

      if (!response.ok) {
        setError(data.error ?? "Something went wrong. Please try again.");
        return;
      }

      setSubmitted({ email: data.email, reference: data.reference });
    } catch {
      setError(
        "Could not send your request. Check your connection and try again.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AnimatePresence mode="wait" initial={false}>
      {submitted ? (
        <motion.div
          key="submitted"
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          exit="hidden"
          role="status"
          className="rounded-[2rem] bg-[#E1E8E7] p-8 text-center md:p-12"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              type: "spring",
              stiffness: 260,
              damping: 18,
              delay: 0.15,
            }}
            className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#0E2238] text-[#F1F4F3]"
          >
            <Check className="h-6 w-6" strokeWidth={2.5} />
          </motion.div>

          <h2 className="font-google mt-8 text-3xl tracking-[-0.04em] md:text-4xl">
            Request received
          </h2>

          <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-[#0E2238]/70 md:text-base">
            We&apos;ve received your request to delete the account linked to{" "}
            <span className="font-medium text-[#0E2238]">
              {submitted.email}
            </span>
            . Your account and associated data will be permanently deleted
            within 30 days.
          </p>

          <p className="mt-10 text-xs uppercase tracking-[0.2em] text-[#0E2238]/55">
            Reference
          </p>
          <p className="mt-2 font-mono text-sm">{submitted.reference}</p>

          <Link
            href="/"
            className="mt-10 inline-flex items-center gap-3 rounded-full bg-[#0E2238] px-5 py-3 text-sm font-medium text-[#F1F4F3] transition-all hover:gap-5"
          >
            Back to home <span aria-hidden="true">&rarr;</span>
          </Link>
        </motion.div>
      ) : (
        <motion.div
          key="form"
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          exit="hidden"
        >
          <p className="max-w-2xl text-base leading-relaxed text-[#0E2238]/70 md:text-lg">
            Enter the email address linked to your Kruze Commute account. Once
            we verify the request, your account and the personal data
            associated with it will be permanently deleted.
          </p>

          <form
            onSubmit={requestDeletion}
            className="mt-10 rounded-[2rem] bg-[#E1E8E7] p-8 md:p-10"
          >
            <label
              htmlFor="delete-email"
              className="text-xs font-medium uppercase tracking-[0.2em] text-[#0E2238]/55"
            >
              Email address
            </label>
            <input
              id="delete-email"
              suppressHydrationWarning
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="you@example.com"
              aria-invalid={error ? true : undefined}
              aria-describedby={error ? "delete-error" : undefined}
              className="mt-4 h-14 w-full rounded-xl border border-[#0E2238]/15 bg-[#F1F4F3] px-5 text-[15px] text-[#0E2238] outline-none transition placeholder:text-[#0E2238]/35 focus:border-[#0E2238]/60"
            />

            <label className="mt-6 flex cursor-pointer items-start gap-3 text-sm leading-relaxed text-[#0E2238]/70">
              <input
                type="checkbox"
                suppressHydrationWarning
                required
                checked={confirmed}
                onChange={(event) => setConfirmed(event.target.checked)}
                className="mt-1 h-4 w-4 shrink-0 cursor-pointer accent-[#0E2238]"
              />
              I understand that deleting my account is permanent and cannot be
              undone.
            </label>

            {error && (
              <p
                id="delete-error"
                role="alert"
                className="mt-5 text-sm text-[#C0362C]"
              >
                {error}
              </p>
            )}

            <button
              type="submit"
              suppressHydrationWarning
              disabled={submitting}
              className="mt-8 inline-flex min-h-14 w-full items-center justify-center gap-3 rounded-full bg-[#0E2238] px-6 py-4 text-sm font-semibold text-[#F1F4F3] transition-all hover:gap-5 hover:bg-[#0B1B2D] disabled:cursor-wait disabled:gap-3 disabled:opacity-70"
            >
              {submitting ? (
                <>
                  <LoaderCircle className="h-4 w-4 animate-spin" />
                  Submitting request
                </>
              ) : (
                <>
                  Request account deletion{" "}
                  <span aria-hidden="true">&rarr;</span>
                </>
              )}
            </button>
          </form>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
