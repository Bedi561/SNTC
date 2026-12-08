import type { Metadata } from "next";
import "./globals.css";
import { plusJakartaSans } from "../font"; // use ONLY Plus Jakarta Sans

export const metadata: Metadata = {
  title: "Kruze Cabs",
  description: "Rides across Delhi NCR, made easy with comfort, care, and a little extra thought—every trip, every time.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        suppressHydrationWarning
        className={`${plusJakartaSans.variable} ${plusJakartaSans.className} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
