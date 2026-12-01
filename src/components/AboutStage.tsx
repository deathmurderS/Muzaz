import { motion } from 'motion/react';
import { PROFILE_CONFIG, SKILL_GROUPS, type SectionId } from '../data/projects';
import { AnimatedDivider } from './AnimatedDivider';
import { Button } from './Button';

interface AboutStageProps {
  onNavigate: (section: SectionId) => void;
}

export function AboutStage({ onNavigate }: AboutStageProps) {
  return (
    <div className="p-6 sm:p-10 lg:p-12">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left Bio Summary */}
        <div className="lg:col-span-5">
          <p className="text-xs font-medium tracking-wide text-[#60A5FA]">
            Profil Singkat
          </p>
          <h2 className="mt-1.5 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Tentang Muzaz
          </h2>
          <AnimatedDivider width={72} className="mt-3" />

          <div className="mt-6 space-y-4 text-sm leading-relaxed text-zinc-400 sm:text-[15px]">
            <p>
              Saya seorang pengembang dan perancang antarmuka yang senang mengeksplorasi titik temu antara rekayasa kode dan estetika produk digital.
            </p>
            <p>
              Mulai dari perancangan web menggunakan HTML, CSS, dan JavaScript, Suka bertanya dan belajar tentang Prompting, hingga eksplorasi data serta kecerdasan buatan memakai Python.
            </p>
          </div>

          <dl className="mt-7 grid grid-cols-2 gap-4 border-t border-white/[0.08] pt-6 text-sm">
            <div>
              <dt className="text-xs text-zinc-500">Basis</dt>
              <dd className="mt-1 font-medium text-zinc-100">
                {PROFILE_CONFIG.location}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-zinc-500">Status</dt>
              <dd className="mt-1 font-medium text-zinc-100">
                {PROFILE_CONFIG.availability}
              </dd>
            </div>
          </dl>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button
              onClick={() => onNavigate('projects')}
              className="min-h-[42px] py-2"
            >
              Lihat Proyek
            </Button>
            <motion.button
              type="button"
              onClick={() => onNavigate('contact')}
              whileHover={{ y: -1.5 }}
              whileTap={{ scale: 0.96 }}
              className="inline-flex min-h-[42px] items-center justify-center rounded-md border border-white/10 bg-[#26262A] px-5 py-2 text-sm font-medium text-zinc-200 transition-colors hover:border-white/20 hover:text-white whitespace-nowrap shrink-0"
            >
              Hubungi Saya
            </motion.button>
          </div>
        </div>

        {/* Right Capabilities Stack */}
        <div className="lg:col-span-7">
          <p className="text-xs font-medium tracking-wide text-zinc-400">
            Bidang Keahlian
          </p>

          <div className="mt-4 divide-y divide-white/[0.08] border-y border-white/[0.08]">
            {SKILL_GROUPS.map((group, idx) => (
              <motion.div
                key={group.index}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{
                  duration: 0.28,
                  delay: 0.08 + idx * 0.07,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="py-5"
              >
                <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:gap-5">
                  <span className="font-mono text-sm font-semibold text-[#60A5FA] tabular-nums shrink-0">
                    {group.index}
                  </span>
                  <div className="flex-1">
                    <h3 className="font-display text-lg font-semibold text-white">
                      {group.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">
                      {group.description}
                    </p>
                    <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-zinc-500">
                      {group.items.map((item, itemIdx) => (
                        <span key={item} className="inline-flex items-center gap-2">
                          <span className="text-zinc-300">{item}</span>
                          {itemIdx < group.items.length - 1 && (
                            <span aria-hidden="true" className="text-zinc-600">
                              ·
                            </span>
                          )}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
