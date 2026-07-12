"use client";

import { AnimatePresence } from "framer-motion";
import { useState } from "react";

import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Services from "@/components/sections/Services";
import WhyChooseUs from "@/components/sections/WhyChoose";
import Footer from "@/components/sections/Footer";
import LoaderScreen from "@/components/sections/LoaderScreen";

// import Gallery from "@/components/sections/Gallery";
import Testimonials from "@/components/sections/TestimonialSection";
import Faq from "@/components/sections/Faq";
import BeyondRides from "@/components/sections/BeyondRides";
// import Navbar from "@/components/sections/Navbar";
// import WhatevaSection from "@/components/sections/WhatevaSection";

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <>
      <AnimatePresence>
        {isLoading && (
          <LoaderScreen onComplete={() => setIsLoading(false)} />
        )}
      </AnimatePresence>

      <main className="w-full overflow-x-hidden">
        <Hero />

        <About />
        <Services />
        <BeyondRides/>
        <Testimonials />
        <WhyChooseUs />
        <Faq/>

        <Footer />
      </main>
    </>
  );
}