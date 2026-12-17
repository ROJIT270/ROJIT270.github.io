import { useState } from "react";
import { portfolioData } from "./data/portfolio";
import type { SectionId } from "./types/portfolio";
import { useTheme } from "./hooks/useTheme";
import { useKathmanduClock } from "./hooks/useKathmanduClock";
import { TopHud } from "./components/ui/TopHud";
import { QuickNavDock } from "./components/ui/QuickNavDock";
import { RoomScene } from "./components/room/RoomScene";
import { SectionDrawer } from "./components/overlays/SectionDrawer";
import { AboutPanel } from "./components/overlays/AboutPanel";
import { ProjectsPanel } from "./components/overlays/ProjectsPanel";
import { EducationPanel } from "./components/overlays/EducationPanel";
import { SkillsResumePanel } from "./components/overlays/SkillsResumePanel";
import { ContactPanel } from "./components/overlays/ContactPanel";

const SECTION_META: Record<SectionId, { title: string; subtitle: string }> = {
  about: {
    title: "About Me",
    subtitle: "Wall Frame · Background, interests, and current focus"
  },
  projects: {
    title: "Projects & Work",
    subtitle: "Computer Monitor · Selected AI, IoT, Data, and Full-Stack builds"
  },
  education: {
    title: "Graduation & Qualifications",
    subtitle: "Wall Calendar · Academic timeline and fellowship"
  },
  skills: {
    title: "Skills & Resume",
    subtitle: "Desk Notebook · Technical stack and downloadable CV"
  },
  contact: {
    title: "Contact & Socials",
    subtitle: "Desk Envelope · Direct email, profiles, and message form"
  }
};

export function App() {
  const { isDark, toggleTheme } = useTheme();
  const liveTime = useKathmanduClock(portfolioData.profile.timezone);
  const [activeSection, setActiveSection] = useState<SectionId | null>(null);
  const [showLabels, setShowLabels] = useState(true);

  const meta = activeSection ? SECTION_META[activeSection] : null;

  return (
    <div className="flex min-h-screen flex-col justify-between bg-[#EFE8DC] text-[#1E222B] transition-colors duration-500 dark:bg-[#12141A] dark:text-[#F3F1EC]">
      <TopHud
        name={portfolioData.profile.name}
        shortMark={portfolioData.profile.shortMark}
        location={portfolioData.profile.location}
        liveTime={liveTime}
        isDark={isDark}
        showLabels={showLabels}
        onToggleTheme={toggleTheme}
        onToggleLabels={() => setShowLabels((prev) => !prev)}
      />

      <main className="flex flex-1 flex-col items-center justify-center px-4 sm:px-6">
        {/* Crisp one-line invitation above the room */}
        <p className="mb-3 text-center text-xs text-[#5B6270] sm:text-sm dark:text-[#A3AAB8]">
          Click any highlighted object in the room to explore — or toggle the{" "}
          <button
            type="button"
            onClick={toggleTheme}
            className="font-semibold text-[#C86D44] underline-offset-2 hover:underline cursor-pointer dark:text-[#E8B85C]"
          >
            desk lamp
          </button>{" "}
          for {isDark ? "daylight" : "night mode"}.
        </p>

        <RoomScene
          data={portfolioData}
          isDark={isDark}
          showLabels={showLabels}
          activeSection={activeSection}
          onSelectSection={setActiveSection}
          onToggleTheme={toggleTheme}
        />

        <QuickNavDock activeSection={activeSection} onSelect={setActiveSection} />
      </main>

      {/* Accessible Slide-Over Drawer for Selected Room Object */}
      <SectionDrawer
        isOpen={activeSection !== null}
        title={meta?.title ?? ""}
        subtitle={meta?.subtitle ?? ""}
        onClose={() => setActiveSection(null)}
      >
        {activeSection === "about" && (
          <AboutPanel
            profile={portfolioData.profile}
            liveTime={liveTime}
            onNavigate={setActiveSection}
          />
        )}

        {activeSection === "projects" && (
          <ProjectsPanel projects={portfolioData.projects} />
        )}

        {activeSection === "education" && (
          <EducationPanel education={portfolioData.education} />
        )}

        {activeSection === "skills" && (
          <SkillsResumePanel
            skillGroups={portfolioData.skillGroups}
            resumePath={portfolioData.profile.resumePath}
            resumeFileName={portfolioData.profile.resumeFileName}
          />
        )}

        {activeSection === "contact" && (
          <ContactPanel contact={portfolioData.contact} />
        )}
      </SectionDrawer>
    </div>
  );
}

export default App;
