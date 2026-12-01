import { useCallback, useEffect, useRef, useState, type MouseEvent } from 'react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'motion/react';
import type { HeroCardItem } from '../data/projects';

interface CardShuffleDeckProps {
  cards: HeroCardItem[];
  intervalMs?: number;
}

const STACK_OFFSETS = [
  { x: 0, y: 0, rotate: 0, scale: 1, zIndex: 40, opacity: 1 },
  { x: -8, y: 5, rotate: -2.8, scale: 0.97, zIndex: 30, opacity: 0.92 },
  { x: 8, y: 9, rotate: 2.6, scale: 0.94, zIndex: 20, opacity: 0.82 },
  { x: 0, y: 12, rotate: -1.2, scale: 0.91, zIndex: 10, opacity: 0.68 },
];

export function CardShuffleDeck({
  cards,
  intervalMs = 20000,
}: CardShuffleDeckProps) {
  const prefersReducedMotion = useReducedMotion();
  const [order, setOrder] = useState<number[]>(() =>
    cards.map((_, index) => index)
  );
  const [pullingOutId, setPullingOutId] = useState<string | null>(null);
  const [failedIds, setFailedIds] = useState<Record<string, boolean>>({});

  const orderRef = useRef(order);
  orderRef.current = order;

  const isShufflingRef = useRef(false);
  const shuffleTimeoutRef = useRef<number | null>(null);
  const intervalRef = useRef<number | null>(null);

  // Interactive pointer tilt for the resting front card
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const tiltX = useSpring(useTransform(pointerY, [-0.5, 0.5], [4, -4]), {
    stiffness: 220,
    damping: 24,
  });
  const tiltY = useSpring(useTransform(pointerX, [-0.5, 0.5], [-4, 4]), {
    stiffness: 220,
    damping: 24,
  });

  const triggerShuffle = useCallback(() => {
    if (cards.length <= 1 || isShufflingRef.current) return;

    const frontIndex = orderRef.current[0];
    const frontCard = cards[frontIndex];
    if (!frontCard) return;

    if (prefersReducedMotion) {
      setOrder((prev) => [...prev.slice(1), prev[0]]);
      return;
    }

    isShufflingRef.current = true;
    setPullingOutId(frontCard.id);

    if (shuffleTimeoutRef.current !== null) {
      window.clearTimeout(shuffleTimeoutRef.current);
    }

    shuffleTimeoutRef.current = window.setTimeout(() => {
      setOrder((prev) => [...prev.slice(1), prev[0]]);
      setPullingOutId(null);
      isShufflingRef.current = false;
      shuffleTimeoutRef.current = null;
    }, 280);
  }, [cards, prefersReducedMotion]);

  const startAutoInterval = useCallback(() => {
    if (intervalRef.current !== null) {
      window.clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    if (cards.length <= 1) return;

    intervalRef.current = window.setInterval(() => {
      triggerShuffle();
    }, intervalMs);
  }, [cards.length, intervalMs, triggerShuffle]);

  useEffect(() => {
    startAutoInterval();
    return () => {
      if (intervalRef.current !== null) {
        window.clearInterval(intervalRef.current);
      }
    };
  }, [startAutoInterval]);

  // Only clear active shuffle timeout on unmount so state updates never cancel it
  useEffect(() => {
    return () => {
      if (shuffleTimeoutRef.current !== null) {
        window.clearTimeout(shuffleTimeoutRef.current);
      }
    };
  }, []);

  const handleManualShuffle = () => {
    triggerShuffle();
    startAutoInterval();
  };

  const handleMouseMove = (event: MouseEvent<HTMLButtonElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    pointerX.set((event.clientX - rect.left) / rect.width - 0.5);
    pointerY.set((event.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <div
      className="relative mx-auto w-full max-w-[440px] lg:max-w-none"
      style={{ perspective: '1100px' }}
    >
      <button
        type="button"
        onClick={handleManualShuffle}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        aria-label="Kocok kartu untuk melihat foto berikutnya"
        title="Klik untuk mengocok kartu"
        className="group relative block aspect-[4/4.5] w-full cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#60A5FA] lg:max-h-[calc(100vh-8.5rem)]"
      >
        {cards.map((card, cardIdx) => {
          const stackPos = order.indexOf(cardIdx);
          const safePos = Math.min(stackPos, STACK_OFFSETS.length - 1);
          const pose = STACK_OFFSETS[safePos];
          const isFront = stackPos === 0;
          const isPullingOut = pullingOutId === card.id;

          const targetAnimate = isPullingOut
            ? {
                x: 96,
                y: -18,
                rotate: 11,
                scale: 0.96,
                opacity: 0.98,
              }
            : {
                x: pose.x,
                y: pose.y,
                rotate: pose.rotate,
                scale: pose.scale,
                opacity: pose.opacity,
              };

          const hasError = Boolean(failedIds[card.id]);

          return (
            <motion.div
              key={card.id}
              initial={false}
              animate={targetAnimate}
              transition={{
                type: 'spring',
                stiffness: isPullingOut ? 340 : 250,
                damping: isPullingOut ? 26 : 24,
                mass: 0.85,
              }}
              style={{
                zIndex: isPullingOut ? 50 : pose.zIndex,
                rotateX: isFront && !isPullingOut ? tiltX : 0,
                rotateY: isFront && !isPullingOut ? tiltY : 0,
              }}
              className="absolute inset-0 rounded-lg bg-white p-2 shadow-[0_24px_60px_rgba(0,0,0,0.65)] will-change-transform sm:p-2.5"
            >
              <div className="h-full w-full overflow-hidden rounded-sm bg-zinc-200">
                {!hasError ? (
                  <img
                    src={card.src}
                    alt={card.alt}
                    referrerPolicy="no-referrer"
                    draggable={false}
                    onError={() =>
                      setFailedIds((prev) => ({ ...prev, [card.id]: true }))
                    }
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#DCECE8] to-[#94B3C4] p-6 text-center">
                    <p className="font-display text-lg font-semibold text-zinc-900">
                      {card.alt}
                    </p>
                  </div>
                )}
              </div>
            </motion.div>
          );
        })}
      </button>
    </div>
  );
}
