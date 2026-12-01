import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Github, Instagram, Youtube } from 'lucide-react';
import { PROFILE_CONFIG, SOCIAL_LINKS, type SectionId } from '../data/projects';
import { AnimatedDivider } from './AnimatedDivider';
import { Button } from './Button';
import { CardShuffleDeck } from './CardShuffleDeck';

interface HomeStageProps {
  onNavigate: (section: SectionId) => void;
}

function FacebookGlyph() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
      <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.3-1.5 1.6-1.5h1.6V4.9c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1V11H7.6v3h2.7v8h3.2z" />
    </svg>
  );
}

const rightColumnVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.055,
      delayChildren: 0.06,
    },
  },
};

const rightItemVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.28, ease: [0.16, 1, 0.3, 1] as const },
  },
};

export function HomeStage({ onNavigate }: HomeStageProps) {
  const [disciplineIndex, setDisciplineIndex] = useState(0);
  const kickerRef = useRef<HTMLSpanElement | null>(null);
  const [kickerWidth, setKickerWidth] = useState(86);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setDisciplineIndex(
        (prev) => (prev + 1) % PROFILE_CONFIG.rotatingDisciplines.length
      );
    }, 2200);
    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    const updateWidth = () => {
      if (kickerRef.current) {
        const measured = Math.round(
          kickerRef.current.getBoundingClientRect().width
        );
        if (measured > 0) {
          setKickerWidth(measured);
        }
      }
    };

    updateWidth();
    if (document.fonts?.ready) {
      document.fonts.ready.then(updateWidth);
    }

    const observer =
      typeof ResizeObserver !== 'undefined' && kickerRef.current
        ? new ResizeObserver(updateWidth)
        : null;
    if (observer && kickerRef.current) {
      observer.observe(kickerRef.current);
    }

    window.addEventListener('resize', updateWidth);
    return () => {
      observer?.disconnect();
      window.removeEventListener('resize', updateWidth);
    };
  }, []);

  const renderSocialIcon = (id: (typeof SOCIAL_LINKS)[number]['id']) => {
    switch (id) {
      case 'facebook':
        return <FacebookGlyph />;
      case 'youtube':
        return <Youtube className="h-4 w-4" aria-hidden="true" />;
      case 'github':
        return <Github className="h-4 w-4" aria-hidden="true" />;
      case 'instagram':
        return <Instagram className="h-4 w-4" aria-hidden="true" />;
    }
  };

  return (
    <div className="grid w-full grid-cols-1 items-center gap-8 p-5 sm:p-7 lg:grid-cols-12 lg:gap-10 lg:p-9">
      {/* Left Card Shuffle Photo Deck (Rotates Every 20s or on Click) */}
      <div className="relative z-20 lg:col-span-5">
        <CardShuffleDeck cards={PROFILE_CONFIG.heroCards} intervalMs={20000} />
      </div>

      {/* Right Centered Editorial Hero Content */}
      <motion.div
        variants={rightColumnVariants}
        initial="hidden"
        animate="visible"
        className="flex flex-col items-center text-center lg:col-span-7 lg:px-4"
      >
        <motion.p
          variants={rightItemVariants}
          className="text-xs font-medium tracking-wide text-zinc-400 sm:text-sm"
        >
          <span ref={kickerRef} className="inline-block">
            {PROFILE_CONFIG.kicker}
          </span>
        </motion.p>

        <motion.h1
          variants={rightItemVariants}
          className="mt-2 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl"
          style={{ textWrap: 'balance' }}
        >
          {PROFILE_CONFIG.title}
        </motion.h1>

        {/* Signature Animated Bar & Dots Divider Matched Edge-to-Edge to Kicker */}
        <motion.div
          variants={rightItemVariants}
          className="mt-4 flex justify-center"
        >
          <AnimatedDivider width={kickerWidth} />
        </motion.div>

        {/* Rotating Discipline Text */}
        <motion.div
          variants={rightItemVariants}
          className="mt-5 flex h-10 items-center justify-center overflow-hidden sm:h-11"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.p
              key={PROFILE_CONFIG.rotatingDisciplines[disciplineIndex]}
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -22 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-2xl font-bold leading-none tracking-wide text-[#3B82F6] sm:text-[28px]"
            >
              {PROFILE_CONFIG.rotatingDisciplines[disciplineIndex]}
            </motion.p>
          </AnimatePresence>
        </motion.div>

        {/* Social Icon Row inside Subtle Dark Tray */}
        <motion.div
          variants={rightItemVariants}
          className="mt-5 inline-flex items-center justify-center gap-2 rounded-xl border border-white/[0.04] bg-[#171719]/90 px-2.5 py-2"
        >
          {SOCIAL_LINKS.map((social) => (
            <motion.a
              key={social.id}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={social.label}
              title={social.label}
              whileHover={{ y: -2.5 }}
              whileTap={{ scale: 0.92 }}
              transition={{ duration: 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="flex h-9 w-9 items-center justify-center rounded-md bg-[#2A2A2E] text-zinc-200 transition-colors duration-150 hover:bg-[#2864E8] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2864E8]"
            >
              {renderSocialIcon(social.id)}
            </motion.a>
          ))}
        </motion.div>

        {/* Concise Bio Prose */}
        <motion.p
          variants={rightItemVariants}
          className="mt-5 max-w-xl text-xs leading-relaxed text-zinc-400 sm:text-sm"
        >
          Saat ini saya sedang mendalami{' '}
          <span className="font-medium text-zinc-200">
            desain web dan pengembangan perangkat lunak
          </span>
          . Saya menguasai{' '}
          <span className="font-semibold text-zinc-200">
            HTML, CSS, Javascript
          </span>{' '}
          (web),{' '}
          <span className="font-semibold text-zinc-200">Langchain, OpenAI, Anthropic</span>{' '}
          (Prompting), serta{' '}
          <span className="font-semibold text-zinc-200">Python</span>{' '}
          (Data, AI &amp; Automation).
        </motion.p>

        {/* Dual Accent Tilt-Outline Action Buttons */}
        <motion.div
          variants={rightItemVariants}
          className="mt-8 flex flex-wrap items-center justify-center gap-4"
        >
          <Button onClick={() => onNavigate('about')}>
            Tentang Saya
          </Button>

          <Button onClick={() => onNavigate('projects')}>
            Proyek Saya
          </Button>
        </motion.div>
      </motion.div>
    </div>
  );
}
