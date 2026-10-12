"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ProjectGrid from "@/components/ProjectGrid";
import Footer from "@/components/Footer";

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  return (
    <div className="min-h-screen flex flex-col bg-[#f4f4f0] text-[#111111] rounded-none">
      {/* Top Arcade Navbar */}
      <Navbar />

      {/* Hero Section with Massive Headline & 5 Dotted Category Cards */}
      <main className="flex-1">
        <Hero
          selectedCategory={selectedCategory}
          onSelectCategory={(id) => setSelectedCategory(id)}
        />

        {/* Project Grid with Specific 5 Projects */}
        <ProjectGrid
          selectedCategory={selectedCategory}
          onSelectCategory={(id) => setSelectedCategory(id)}
        />
      </main>

      {/* Footer with Hazard Block Top Border and Stacked Links */}
      <Footer />
    </div>
  );
}
