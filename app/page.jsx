// app/page.jsx

"use client";

import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import CustomCursor from "@/components/CustomCursor";
import AmbientParticles from "@/components/AmbientParticles";
import FloatingChat from "@/components/FloatingChat";
import Divider from "@/components/Divider";
import HeroSection from "@/sections/HeroSection";
import FeaturesSection from "@/sections/FeaturesSection";
import ExploreSection from "@/sections/ExploreSection";
import AIChatSection from "@/sections/AIChatSection";
import TimelineSection from "@/sections/TimelineSection";
import ContactSection from "@/sections/ContactSection";
import Footer from "@/sections/Footer";

export default function Home() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <>
      <CustomCursor />
      <AmbientParticles />
      <Navbar />
      <FloatingChat />

      <main>
        <HeroSection />
        <Divider type="stars" />
        <FeaturesSection />
        <Divider type="wave" />
        <ExploreSection />
        <Divider type="glow" />
        <AIChatSection />
        <Divider type="stars" />
        <TimelineSection />
        <Divider type="wave" />
        <ContactSection />
      </main>

      <Footer />
    </>
  );
}