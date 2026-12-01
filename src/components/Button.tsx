import type { ReactNode } from 'react';
import { motion } from 'motion/react';

interface ButtonBaseProps {
  children: ReactNode;
  className?: string;
}

interface ButtonAsButton extends ButtonBaseProps {
  href?: undefined;
  type?: 'button' | 'submit' | 'reset';
  onClick?: () => void;
  ariaLabel?: string;
}

interface ButtonAsLink extends ButtonBaseProps {
  href: string;
  target?: string;
  rel?: string;
  onClick?: () => void;
  ariaLabel?: string;
}

type ButtonProps = ButtonAsButton | ButtonAsLink;

const BASE_CLASS =
  'inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md border-2 border-[#2864E8] bg-[#2864E8] px-5 py-2.5 text-sm font-semibold text-white transition-[background-color,box-shadow,color] duration-150 hover:bg-[#1E1E20] hover:shadow-[0_0_22px_rgba(40,100,232,0.4)] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#60A5FA]';

export function Button(props: ButtonProps) {
  const combinedClass = props.className
    ? `${BASE_CLASS} ${props.className}`
    : BASE_CLASS;

  if (typeof props.href === 'string') {
    return (
      <motion.a
        href={props.href}
        target={props.target}
        rel={props.rel}
        onClick={props.onClick}
        aria-label={props.ariaLabel}
        whileHover={{ rotate: 5, scale: 1.03 }}
        whileTap={{ rotate: 0, scale: 0.96 }}
        transition={{ type: 'spring', stiffness: 420, damping: 22 }}
        className={combinedClass}
      >
        {props.children}
      </motion.a>
    );
  }

  return (
    <motion.button
      type={props.type ?? 'button'}
      onClick={props.onClick}
      aria-label={props.ariaLabel}
      whileHover={{ rotate: 5, scale: 1.03 }}
      whileTap={{ rotate: 0, scale: 0.96 }}
      transition={{ type: 'spring', stiffness: 420, damping: 22 }}
      className={combinedClass}
    >
      {props.children}
    </motion.button>
  );
}
