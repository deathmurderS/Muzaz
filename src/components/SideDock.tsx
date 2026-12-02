import { motion } from 'motion/react';
import { FolderKanban, Home, IdCard, Info } from 'lucide-react';
import type { SectionId } from '../data/projects';

interface SideDockProps {
  activeSection: SectionId;
  onSelectSection: (section: SectionId) => void;
}

const DOCK_ITEMS: {
  id: SectionId;
  label: string;
  icon: typeof Home;
}[] = [
  { id: 'home', label: 'Beranda', icon: Home },
  { id: 'projects', label: 'Proyek', icon: FolderKanban },
  { id: 'contact', label: 'Kontak', icon: IdCard },
  { id: 'about', label: 'Tentang', icon: Info },
];

export function SideDock({ activeSection, onSelectSection }: SideDockProps) {
  return (
    <>
      {/* Desktop Floating Right Vertical Dock */}
      <aside
        aria-label="Navigasi utama"
        className="hidden md:flex fixed right-0 top-14 bottom-14 z-40 flex-col items-center justify-center gap-4 rounded-l-2xl border border-r-0 border-white/[0.06] bg-[#1C1C1E]/95 px-2.5 shadow-2xl backdrop-blur-md"
      >
        {DOCK_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeSection === item.id;
          return (
            <motion.button
              key={item.id}
              type="button"
              onClick={() => onSelectSection(item.id)}
              aria-label={item.label}
              aria-current={isActive ? 'page' : undefined}
              title={item.label}
              whileTap={{ scale: 0.92 }}
              animate={{ x: isActive ? -12 : 0 }}
              transition={{ type: 'spring', stiffness: 460, damping: 32 }}
              className={`group relative flex h-11 w-11 items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2864E8] ${
                isActive
                  ? 'text-white'
                  : 'text-zinc-500 transition-colors hover:bg-white/[0.06] hover:text-zinc-100'
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="desktop-dock-indicator"
                  transition={{ type: 'spring', stiffness: 460, damping: 32 }}
                  className="absolute inset-0 rounded-full bg-[#2864E8] shadow-[0_8px_24px_rgba(40,100,232,0.45)] ring-4 ring-[#121214]"
                />
              )}
              <Icon className="relative z-10 h-[18px] w-[18px]" aria-hidden="true" />
              <span className="pointer-events-none absolute right-full mr-3 rounded-md border border-white/10 bg-[#18181B] px-2.5 py-1 text-xs font-medium text-zinc-100 opacity-0 shadow-lg transition-opacity duration-150 group-hover:opacity-100 whitespace-nowrap">
                {item.label}
              </span>
            </motion.button>
          );
        })}
      </aside>

      {/* Mobile Compact Bottom Navigation Dock */}
      {/* Mobile Compact Bottom Navigation Dock */}
      <nav
        aria-label="Navigasi seluler"
        className="fixed inset-x-3 bottom-3 z-40 grid h-14 grid-cols-4 items-center gap-1 rounded-2xl border border-white/[0.08] bg-[#1C1C1E]/95 p-1.5 shadow-2xl backdrop-blur-md md:hidden"
      >
        {DOCK_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeSection === item.id;
          return (
            <motion.button
              key={item.id}
              type="button"
              onClick={() => onSelectSection(item.id)}
              aria-current={isActive ? 'page' : undefined}
              whileTap={{ scale: 0.94 }}
              className={`relative flex min-h-[44px] w-full min-w-0 items-center justify-center gap-1 rounded-xl px-1 text-[11px] font-medium transition-colors duration-150 whitespace-nowrap sm:gap-1.5 sm:px-2.5 sm:text-xs focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2864E8] ${
                isActive ? 'text-white' : 'text-zinc-400 hover:text-zinc-100'
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="mobile-dock-indicator"
                  transition={{ type: 'spring', stiffness: 460, damping: 34 }}
                  className="absolute inset-0 rounded-xl bg-[#2864E8]"
                />
              )}
              <Icon
                className="relative z-10 h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4"
                aria-hidden="true"
              />
              <span className="relative z-10 truncate">{item.label}</span>
            </motion.button>
          );
        })}
      </nav>
    </>
  );
}
