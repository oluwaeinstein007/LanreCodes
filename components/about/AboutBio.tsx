'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { MapPin, Briefcase, GraduationCap, Mail, Copy } from 'lucide-react';
import { copyEmail, EMAIL } from '@/lib/useUI';
import { useTilt } from '@/lib/useTilt';

export default function AboutBio() {
  const tilt = useTilt(6);
  return (
    <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-12 lg:gap-16 items-start">
      {/* Photo — aligned to the section edge, sticks while the bio scrolls */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-full max-w-sm mx-auto lg:max-w-none lg:mx-0 lg:sticky lg:top-28"
      >
        {/* Slow orbit ring behind the photo */}
        <div aria-hidden="true" className="absolute -inset-4 rounded-[2rem] pointer-events-none" style={{ border: '1px dashed var(--border-hover)' }} />
        {/* Accent dot travelling round the frame (offset-path keeps it on the rounded border) */}
        <span
          aria-hidden="true"
          className="orbit-dot absolute -inset-4 pointer-events-none"
        />

        <div
          {...tilt}
          className="tilt relative w-full aspect-[4/5] rounded-3xl overflow-hidden grain"
          style={{ boxShadow: '0 40px 80px -40px var(--accent-glow)' }}
          data-cursor="Hi 👋"
        >
          <Image
            src="/profile/profile.jpg"
            alt="Sanni Olanrewaju (Lanre)"
            fill
            className="object-cover object-center"
            sizes="(max-width: 1024px) 384px, 420px"
            priority
          />
          <div
            className="absolute inset-0 rounded-3xl"
            style={{ border: '1px solid color-mix(in srgb, var(--accent) 45%, transparent)' }}
          />
          <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/50 to-transparent" />
        </div>

        {/* Floating card, anchored to the photo */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="glass absolute -bottom-5 -right-2 sm:-right-5 rounded-2xl px-5 py-4 shadow-xl"
        >
          <p className="font-mono text-[0.68rem] mb-1" style={{ color: 'var(--text-tertiary)' }}>Currently building</p>
          <p className="font-display font-bold text-sm" style={{ color: 'var(--accent)' }}>Anthyx</p>
          <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>Founder &amp; CEO</p>
        </motion.div>
      </motion.div>

      {/* Text */}
      <div className="space-y-6">
        {[
          `I'm Sanni Olanrewaju — known as Lanre — an engineering lead, CTO and AI engineer
          with over 6 years of experience building scalable, production-grade products across
          fintech, mobility, travel, and emerging technology.`,
          `My journey started with Engineering Physics at Obafemi Awolowo University — a foundation
          that taught me to think in systems, reason under uncertainty, and build with precision.
          That mindset shows up in how I architect software: principled, measurable, and built to scale.`,
          `Today I'm building Anthyx, an AI-powered brand workspace, as Founder & CEO, and serve as CTO
          at Travel Avatar. Most recently I led engineering on contract at E-TiGO, an electric ride-hailing
          platform, where I designed the backend and the entire infrastructure and guided the mobile and
          web teams through to launch.
          On the side I ship open-source AI products — nVestPadi, Anfani, RoleCall, VEKTOR — and MCP
          packages on npm. I believe technology should move people, not just process data.`,
        ].map((para, i) => (
          <motion.p
            key={i}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: i * 0.12 }}
            className="text-base leading-[1.85]"
            style={{ color: 'var(--text-secondary)' }}
          >
            {para}
          </motion.p>
        ))}

        {/* Quick facts */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="grid grid-cols-2 gap-3 pt-4"
        >
          {[
            { icon: MapPin, label: 'Location', value: 'Lagos, Nigeria' },
            { icon: Briefcase, label: 'Focus', value: 'AI · Mobility · FinTech · Scale' },
            { icon: GraduationCap, label: 'Education', value: 'BSc Engineering Physics, OAU' },
          ].map(({ icon: Icon, label, value }) => (
            <div
              key={label}
              className="flex items-start gap-3 p-3.5 sm:p-4 rounded-xl min-w-0"
              style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}
            >
              <Icon size={16} className="accent-text mt-0.5 shrink-0" />
              <div>
                <p className="font-mono text-xs" style={{ color: 'var(--text-tertiary)' }}>{label}</p>
                <p className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>{value}</p>
              </div>
            </div>
          ))}
          <button
            onClick={() => void copyEmail()}
            className="group col-span-2 sm:col-span-1 flex items-start gap-3 p-3.5 sm:p-4 rounded-xl text-left transition-colors hover:border-[var(--accent)]"
            style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}
            title="Copy email address"
          >
            <Mail size={16} className="accent-text mt-0.5 shrink-0" />
            <div className="min-w-0 flex-1">
              <p className="font-mono text-xs" style={{ color: 'var(--text-tertiary)' }}>Email · click to copy</p>
              <p className="text-sm font-medium truncate" style={{ color: 'var(--text-primary)' }}>{EMAIL}</p>
            </div>
            <Copy size={14} className="mt-0.5 shrink-0 opacity-40 group-hover:opacity-100 transition-opacity" style={{ color: 'var(--accent)' }} />
          </button>
        </motion.div>
      </div>
    </div>
  );
}
