"use client";

import { useRef, useState } from "react";
import type { ProjectCategory, TocSectionId } from "@/data/portfolio";
import { CommandPalette } from "./CommandPalette";
import { ContactFooter } from "./ContactFooter";
import { CredentialsAndStack } from "./CredentialsAndStack";
import { ExperienceSection } from "./ExperienceSection";
import { HeroOverview } from "./HeroOverview";
import { ProjectGrid } from "./ProjectGrid";
import { TableOfContents } from "./TableOfContents";
import { ToastProvider } from "./ToastProvider";
import { TopBar } from "./TopBar";

export function PortfolioShell() {
  const [activeSection, setActiveSection] = useState<TocSectionId>("overview");
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>("All");
  const [paletteOpen, setPaletteOpen] = useState(false);
  const paletteButtonRef = useRef<HTMLButtonElement | null>(null);

  return (
    <ToastProvider>
      <TopBar
        activeSection={activeSection}
        onOpenPalette={() => setPaletteOpen(true)}
        paletteButtonRef={paletteButtonRef}
      />

      <div className="editorial-container py-10 sm:py-14">
        <div className="editorial-grid">
          <TableOfContents
            activeSection={activeSection}
            onActiveSectionChange={setActiveSection}
          />

          <main className="min-w-0">
            <HeroOverview />
            <ProjectGrid
              activeFilter={activeFilter}
              onFilterChange={setActiveFilter}
            />
            <ExperienceSection />
            <CredentialsAndStack />
            <ContactFooter />
          </main>
        </div>
      </div>

      <CommandPalette
        open={paletteOpen}
        onOpenChange={setPaletteOpen}
        onSelectFilter={setActiveFilter}
        returnFocusRef={paletteButtonRef}
      />
    </ToastProvider>
  );
}
