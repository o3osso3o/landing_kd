import React from "react";
import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import OverviewSection from "./components/OverviewSection";
import BackgroundSection from "./components/BackgroundSection";
import ProblemSection from "./components/ProblemSection";
import PersonaSection from "./components/PersonaSection";
import StrategySection from "./components/StrategySection";
import IASection from "./components/IASection";
import FinalLandingSection from "./components/FinalLandingSection";
import KeyScreens from "./components/KeyScreens";
import ImpactSection from "./components/ImpactSection";
import ClosingSection from "./components/ClosingSection";

export default function App() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <OverviewSection />
        <BackgroundSection />
        <ProblemSection />
        <PersonaSection />
        <StrategySection />
        <IASection />
        <FinalLandingSection />
        <KeyScreens />
        <ImpactSection />
      </main>
      <ClosingSection />
    </>
  );
}
