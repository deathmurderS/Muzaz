/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { AboutStage } from './components/AboutStage';
import { ContactStage } from './components/ContactStage';
import { HomeStage } from './components/HomeStage';
import { PointerFollower } from './components/PointerFollower';
import { ProjectModal } from './components/ProjectModal';
import { ProjectsStage } from './components/ProjectsStage';
import { SideDock } from './components/SideDock';
import type { ProjectItem, SectionId } from './data/projects';

function parseHashSection(): SectionId {
  const hash = window.location.hash.replace('#', '');
  if (hash === 'projects' || hash === 'contact' || hash === 'about') {
    return hash;
  }
  return 'home';
}

export default function App() {
  const [activeSection, setActiveSection] = useState<SectionId>(() =>
    parseHashSection()
  );
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  useEffect(() => {
    const handleHashChange = () => {
      setActiveSection(parseHashSection());
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleSelectSection = (section: SectionId) => {
    setActiveSection(section);
    window.history.replaceState(null, '', `#${section}`);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen overflow-x-hidden bg-[#121214] text-zinc-100">
        {/* Signature Diagonal Magenta Top-Left Geometric Wedge */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 overflow-hidden"
        >
          <motion.div
            initial={{ opacity: 0, x: -28, y: -28 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="h-[46vh] min-h-[300px] max-h-[540px] w-[42vw] min-w-[320px] max-w-[620px] bg-[#2864E8]"
            style={{
              clipPath: 'polygon(0 0, 100% 0, 0 100%)',
            }}
          />
        </div>

        {/* Main Near-Fullscreen Stage Card */}
        <main className="relative z-10 flex min-h-screen w-full items-stretch justify-center px-4 pt-4 pb-24 sm:px-6 sm:py-6 md:pl-7 md:pr-24 md:py-7">
          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.99 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="flex w-full flex-col justify-center overflow-hidden rounded-xl border border-white/[0.06] bg-[#1E1E20] shadow-[0_30px_90px_rgba(0,0,0,0.65)] md:min-h-[calc(100vh-3.5rem)]"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activeSection}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="w-full"
              >
                {activeSection === 'home' && (
                  <HomeStage onNavigate={handleSelectSection} />
                )}
                {activeSection === 'projects' && (
                  <ProjectsStage onSelectProject={setSelectedProject} />
                )}
                {activeSection === 'contact' && <ContactStage />}
                {activeSection === 'about' && (
                  <AboutStage onNavigate={handleSelectSection} />
                )}
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </main>

        {/* Right Vertical Dock (Desktop) & Bottom Bar (Mobile) */}
        <SideDock
          activeSection={activeSection}
          onSelectSection={handleSelectSection}
        />

        <AnimatePresence>
          {selectedProject && (
            <ProjectModal
              project={selectedProject}
              onClose={() => setSelectedProject(null)}
            />
          )}
        </AnimatePresence>

        <PointerFollower />
      </div>
    </MotionConfig>
  );
}
