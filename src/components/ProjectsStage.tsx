import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/projects';
import { AnimatedDivider } from './AnimatedDivider';

interface ProjectsStageProps {
  onSelectProject: (project: ProjectItem) => void;
}

export function ProjectsStage({ onSelectProject }: ProjectsStageProps) {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const isSingleProject = PROJECTS.length === 1;

  return (
    <div className="p-6 sm:p-10 lg:p-12">
      {/* Header Row */}
      <div className="border-b border-white/[0.08] pb-7">
        <p className="text-xs font-medium tracking-wide text-[#60A5FA]">
          Arsip Karya
        </p>
        <h2 className="mt-1.5 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Proyek Pilihan
        </h2>
        <AnimatedDivider width={72} className="mt-3" />
      </div>

      {/* Project Showcase */}
      <div
        className={`mt-8 grid gap-6 ${
          isSingleProject
            ? 'grid-cols-1'
            : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
        }`}
      >
        {PROJECTS.map((project, index) => {
          const hasImage = Boolean(project.image) && !failedImages[project.id];
          return (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{
                duration: 0.26,
                delay: index * 0.05,
                ease: [0.16, 1, 0.3, 1],
              }}
              whileHover={{ y: -4 }}
              className="group overflow-hidden rounded-xl border border-white/[0.08] bg-[#242428] transition-colors duration-200 hover:border-[#2864E8]/60"
            >
              <button
                type="button"
                onClick={() => onSelectProject(project)}
                className={`flex h-full w-full text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2864E8] ${
                  isSingleProject
                    ? 'flex-col md:grid md:grid-cols-12 md:items-stretch'
                    : 'flex-col'
                }`}
              >
                <div
                  className={`overflow-hidden bg-[#18181B] ${
                    isSingleProject
                      ? 'aspect-[16/10] md:col-span-6 md:aspect-auto md:min-h-[280px]'
                      : 'aspect-[16/10] w-full'
                  }`}
                >
                  {hasImage ? (
                    <img
                      src={project.image}
                      alt={project.title}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({
                          ...prev,
                          [project.id]: true,
                        }))
                      }
                      className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.04]"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col justify-between bg-gradient-to-br from-[#232329] to-[#17171B] p-6">
                      <span className="font-mono text-xs text-zinc-500 tabular-nums">
                        {project.year}
                      </span>
                      <span className="font-display text-xl font-semibold text-zinc-100">
                        {project.title}
                      </span>
                    </div>
                  )}
                </div>

                <div
                  className={`flex flex-1 flex-col justify-between p-6 ${
                    isSingleProject ? 'md:col-span-6 md:p-8' : ''
                  }`}
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-400">
                      <span>{project.category}</span>
                      <span aria-hidden="true" className="text-zinc-600">
                        ·
                      </span>
                      <span className="font-mono tabular-nums">
                        {project.year}
                      </span>
                      <span aria-hidden="true" className="text-zinc-600">
                        ·
                      </span>
                      <span>{project.role}</span>
                    </div>

                    <div className="mt-3 flex items-start justify-between gap-3">
                      <h3 className="font-display text-xl font-semibold tracking-tight text-white transition-colors group-hover:text-[#2864E8] sm:text-2xl">
                        {project.title}
                      </h3>
                      <ArrowUpRight
                        className="mt-1 h-4 w-4 shrink-0 text-zinc-500 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#2864E8]"
                        aria-hidden="true"
                      />
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                      {project.excerpt}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.06] pt-4 text-xs text-zinc-500">
                    <div className="flex flex-wrap items-center gap-2">
                      {project.stack.map((tech, idx) => (
                        <span
                          key={tech}
                          className="inline-flex items-center gap-2"
                        >
                          <span>{tech}</span>
                          {idx < project.stack.length - 1 && (
                            <span aria-hidden="true" className="text-zinc-700">
                              ·
                            </span>
                          )}
                        </span>
                      ))}
                    </div>

                    <span className="font-medium text-zinc-200 transition-colors group-hover:text-[#2864E8]">
                      Lihat Detail
                    </span>
                  </div>
                </div>
              </button>
            </motion.article>
          );
        })}
      </div>
    </div>
  );
}
