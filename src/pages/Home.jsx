import { useState, useEffect } from "react";
import Navbar from "@/components/citrus/Navbar";
import HeroSection from "@/components/citrus/HeroSection";
import AboutSection from "@/components/citrus/AboutSection";
import ComparisonSection from "@/components/citrus/ComparisonSection";
import StatsSection from "@/components/citrus/StatsSection";
import NutritionSection from "@/components/citrus/NutritionSection";
import FunFactsSection from "@/components/citrus/FunFactsSection";
import WorldMapSection from "@/components/citrus/WorldMapSection";
import RecipeSection from "@/components/citrus/RecipeSection";
import GallerySection from "@/components/citrus/GallerySection";
import GamesSection from "@/components/citrus/GamesSection";
import QuizSection from "@/components/citrus/QuizSection";
import RandomFactGenerator from "@/components/citrus/RandomFactGenerator";
import FAQSection from "@/components/citrus/FAQSection";
import ContactSection from "@/components/citrus/ContactSection";
import Footer from "@/components/citrus/Footer";

export default function Home() {
  const [isDark, setIsDark] = useState(() => {
    if (typeof window !== "undefined") {
      return localStorage.getItem("citrus-theme") === "dark";
    }
    return false;
  });

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
    localStorage.setItem("citrus-theme", isDark ? "dark" : "light");
  }, [isDark]);

  const toggleTheme = () => setIsDark((d) => !d);

  return (
    <div className="min-h-screen">
      <Navbar isDark={isDark} toggleTheme={toggleTheme} />
      <main>
        <HeroSection />
        <AboutSection />
        <StatsSection />
        <ComparisonSection />
        <NutritionSection />
        <FunFactsSection />
        <WorldMapSection />
        <RecipeSection />
        <GallerySection />
        <GamesSection />
        <QuizSection />
        <RandomFactGenerator />
        <FAQSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}