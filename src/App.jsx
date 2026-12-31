import React, { useState, useEffect } from "react";
import "./styles/style.css";
import Header from "./components/Header";
import Hero from "./components/Hero";
import FloatingMenu from "./components/FloatingMenu";
import StatsBar from "./components/StatsBar";
import CertificatesSection from "./components/CertificatesSection";
import PricingSection from "./components/PricingSection";

export default function App() {
  const [isDarkTheme, setIsDarkTheme] = useState(false);
  const [isVideoOpen, setIsVideoOpen] = useState(false);

  useEffect(() => {
    if (isDarkTheme) {
      document.body.classList.add("dark-theme");
    } else {
      document.body.classList.remove("dark-theme");
    }
  }, [isDarkTheme]);

  return (
    <>
      <Header
        isDarkTheme={isDarkTheme}
        onToggleTheme={() => setIsDarkTheme((prev) => !prev)}
      />

      <Hero
        isVideoOpen={isVideoOpen}
        onOpenVideo={() => setIsVideoOpen(true)}
        onCloseVideo={() => setIsVideoOpen(false)}
      />

      <FloatingMenu onOpenVideo={() => setIsVideoOpen(true)} />

      <StatsBar />

      <CertificatesSection />

      <PricingSection />
    </>
  );
}