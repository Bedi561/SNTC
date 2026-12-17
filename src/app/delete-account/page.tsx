import type { Metadata } from "next";

import DeleteAccountForm from "@/components/DeleteAccountForm";
import LegalLayout, { LegalList, LegalSection } from "@/components/LegalLayout";

export const metadata: Metadata = {
  title: "Delete your account - Kruze Commute",
  description:
    "Request deletion of your Kruze Commute account and the personal data associated with it.",
};

const linkClass =
  "font-medium text-[#0E2238] underline decoration-[#0E2238]/30 underline-offset-4 transition hover:decoration-[#0E2238]";

const deletionDetails = [
  "Your profile, saved addresses, emergency contacts and preferences are permanently deleted.",
  "Any unused ride credits, promotions and referral rewards are forfeited.",
  <>
    Trip and payment records we are required to keep by law are retained for
    the period set out in our{" "}
    <a
      href="https://www.kruze.in/privacy-policy"
      target="_blank"
      rel="noopener noreferrer"
      className={linkClass}
    >
      Privacy Policy
    </a>
    , then deleted.
  </>,
  "Deletion is completed within 30 days of your request. After that, your account cannot be recovered.",
];

export default function DeleteAccountPage() {
  return (
    <LegalLayout eyebrow="Account" title="Delete your account">
      <DeleteAccountForm />

      <LegalSection title="What happens when you delete your account">
        <LegalList items={deletionDetails} />

        <p>
          Need help? Write to us at{" "}
          <a href="mailto:support@kruze.in" className={linkClass}>
            support@kruze.in
          </a>
          .
        </p>
      </LegalSection>
    </LegalLayout>
  );
}
