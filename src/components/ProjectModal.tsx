import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Check, X } from 'lucide-react';
import type { ProjectItem } from '../data/projects';
import { Button } from './Button';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.18 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-xs sm:p-6"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.97, y: 8 }}
        transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-white/10 bg-[#1C1C1E] text-zinc-100 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-white/[0.08] bg-[#1C1C1E]/95 px-6 py-4 backdrop-blur-xs">
          <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-400">
            <span>{project.category}</span>
            <span aria-hidden="true" className="text-zinc-600">
              ·
            </span>
            <span className="font-mono tabular-nums">{project.year}</span>
            <span aria-hidden="true" className="text-zinc-600">
              ·
            </span>
            <span>{project.role}</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup pratinjau proyek"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-[#242428] text-zinc-300 transition-colors hover:border-[#2864E8] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2864E8]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="aspect-[16/9] w-full overflow-hidden bg-[#141416]">
          {project.image && !imgError ? (
            <img
              src={project.image}
              alt={project.title}
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#232329] to-[#141416] p-8">
              <p className="font-display text-2xl font-semibold text-white">
                {project.title}
              </p>
            </div>
          )}
        </div>

        <div className="p-6 sm:p-8">
          <h3
            id="modal-project-title"
            className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl"
          >
            {project.title}
          </h3>

          <p className="mt-3 text-sm leading-relaxed text-zinc-300 sm:text-base">
            {project.overview}
          </p>

          <div className="mt-7 grid grid-cols-1 gap-6 border-t border-white/[0.08] pt-6 sm:grid-cols-2">
            <div>
              <h4 className="text-xs font-semibold tracking-wide text-zinc-200">
                Tantangan
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                {project.challenge}
              </p>
            </div>
            <div>
              <h4 className="text-xs font-semibold tracking-wide text-zinc-200">
                Pendekatan
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                {project.solution}
              </p>
            </div>
          </div>

          <div className="mt-7 border-t border-white/[0.08] pt-6">
            <h4 className="text-xs font-semibold tracking-wide text-zinc-200">
              Sorotan Utama
            </h4>
            <ul className="mt-3 space-y-2">
              {project.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-zinc-300"
                >
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#60A5FA]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-7 flex flex-col justify-between gap-4 border-t border-white/[0.08] pt-6 sm:flex-row sm:items-center">
            <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-400">
              <span className="font-medium text-zinc-200">Teknologi:</span>
              {project.stack.map((tech, idx) => (
                <span key={tech} className="inline-flex items-center gap-2">
                  <span>{tech}</span>
                  {idx < project.stack.length - 1 && (
                    <span aria-hidden="true" className="text-zinc-600">
                      ·
                    </span>
                  )}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md border border-white/10 bg-[#242428] px-4 py-2 text-xs font-medium text-zinc-200 transition-colors hover:border-white/20 hover:text-white whitespace-nowrap shrink-0"
                >
                  <span>Repositori</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-zinc-400" aria-hidden="true" />
                </a>
              )}
              {project.liveUrl && (
                <Button
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[40px] px-4 py-2 text-xs"
                >
                  <span>Buka Tautan</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Button>
              )}
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
