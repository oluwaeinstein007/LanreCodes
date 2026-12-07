'use client';

import { motion } from 'framer-motion';
import { Github, Linkedin, Twitter, Mail } from 'lucide-react';
import { SOCIAL } from '@/lib/data/social';

const SOCIALS = [
  { icon: Github, color: '#8b5cf6', ...SOCIAL.github },
  { icon: Linkedin, color: '#0a66c2', ...SOCIAL.linkedin },
  { icon: Twitter, color: '#1d9bf0', ...SOCIAL.x },
  { icon: Mail, color: '#EA4335', ...SOCIAL.email },
];

export default function SocialLinks() {
  return (
    <div className="grid grid-cols-2 gap-3">
      {SOCIALS.map(({ icon: Icon, label, handle, href, color }, i) => (
        <motion.a
          key={label}
          href={href}
          target={href.startsWith('mailto') ? undefined : '_blank'}
          rel="noopener noreferrer"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: i * 0.08 }}
          whileHover={{ y: -3 }}
          className="group flex items-center gap-3 sm:gap-4 p-3 sm:p-4 rounded-2xl min-w-0 transition-colors duration-200 hover:border-[var(--border-hover)]"
          style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}
          aria-label={`${label}: ${handle}`}
        >
          <div
            className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-110"
            style={{ background: color + '1f', color }}
          >
            <Icon size={20} />
          </div>
          <div className="min-w-0">
            <p className="font-semibold text-sm" style={{ color: 'var(--text-primary)' }}>{label}</p>
            <p className="font-mono text-xs truncate" style={{ color: 'var(--text-tertiary)' }}>{handle}</p>
          </div>
        </motion.a>
      ))}
    </div>
  );
}
