'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { Mic, Calendar } from 'lucide-react';
import { speakingEvents } from '@/lib/data/speaking';

export default function SpeakingSection() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
      {speakingEvents.map((event, i) => (
        <motion.div
          key={event.event}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, delay: i * 0.1 }}
          className="card group"
          style={{ borderRadius: '1rem' }}
        >
          {/* Image */}
          <div className="relative h-44 w-full overflow-hidden" style={{ background: 'var(--surface-2)' }}>
            {event.image && (
              <Image
                src={event.image}
                alt={event.event}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
            <div
              className="absolute top-3 left-3 px-2 py-1 rounded-full text-xs font-mono"
              style={{ background: 'var(--accent)', color: '#fff' }}
            >
              {event.role}
            </div>
          </div>

          {/* Content */}
          <div className="p-5">
            <p className="font-mono text-xs mb-1 accent-text">{event.organizer}</p>
            <h3 className="font-display font-bold text-base mb-2 leading-snug" style={{ color: 'var(--text-primary)' }}>
              {event.event}
            </h3>
            <p className="text-sm leading-relaxed mb-4" style={{ color: 'var(--text-secondary)' }}>
              {event.topic}
            </p>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5 text-xs font-mono" style={{ color: 'var(--text-tertiary)' }}>
                <Calendar size={12} />
                {event.date}
              </div>
              <div className="flex items-center gap-1.5 text-xs font-mono" style={{ color: 'var(--text-tertiary)' }}>
                <Mic size={12} />
                {event.platform}
              </div>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
