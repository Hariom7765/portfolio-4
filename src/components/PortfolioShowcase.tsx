"use client";

import { useCallback, useState } from "react";
import Hero from "./Hero";
import ProjectGrid from "./ProjectGrid";

export default function PortfolioShowcase() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const handleSelectCategory = useCallback((id: string | null) => {
    setSelectedCategory(id);
  }, []);

  return (
    <>
      <Hero
        selectedCategory={selectedCategory}
        onSelectCategory={handleSelectCategory}
      />
      <ProjectGrid
        selectedCategory={selectedCategory}
        onSelectCategory={handleSelectCategory}
      />
    </>
  );
}
