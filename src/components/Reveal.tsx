import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

type Dir = 'up' | 'down' | 'left' | 'right';

const offsets: Record<Dir, { x?: number; y?: number }> = {
  up: { y: 50 },
  down: { y: -50 },
  left: { x: -60 },
  right: { x: 60 },
};

export default function Reveal({
  children,
  dir = 'up',
  delay = 0,
  duration = 0.8,
  className = '',
}: {
  children: ReactNode;
  dir?: Dir;
  delay?: number;
  duration?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, ...offsets[dir] }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}