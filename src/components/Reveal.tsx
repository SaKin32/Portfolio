import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

type Dir = 'up' | 'down' | 'left' | 'right';

const offsets: Record<Dir, { x?: number; y?: number }> = {
  up: { y: 44 },
  down: { y: -44 },
  left: { x: -56 },
  right: { x: 56 },
};

export default function Reveal({
  children,
  dir = 'up',
  delay = 0,
  duration = 0.75,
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
      initial={{ opacity: 0, scale: 0.96, filter: 'blur(8px)', ...offsets[dir] }}
      whileInView={{ opacity: 1, scale: 1, filter: 'blur(0px)', x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
