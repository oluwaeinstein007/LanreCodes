'use client';

import { motion } from 'framer-motion';

type Props = {
  label: string;     // small monospace label above
  title: string;     // large heading
  subtitle?: string;
  index?: string;    // e.g. "01"
};

export default function SectionHeading({ label, title, subtitle, index }: Props) {
  return (
    <div className="mb-10 md:mb-16 max-w-3xl">
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.4 }}
        className="eyebrow mb-4"
      >
        {index && <span style={{ color: 'var(--text-tertiary)' }}>{index}</span>}
        {label}
      </motion.p>
      <motion.h2
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.5, delay: 0.05 }}
        className="font-display text-[2.15rem] sm:text-5xl md:text-6xl font-bold tracking-tight leading-[1.05]"
        style={{ color: 'var(--text-primary)' }}
      >
        {title}
      </motion.h2>
      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.4, delay: 0.15 }}
          className="mt-4 md:mt-5 text-base sm:text-lg md:text-xl max-w-2xl"
          style={{ color: 'var(--text-secondary)' }}
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
}
