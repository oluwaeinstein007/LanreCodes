'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { Mic, Calendar, MoveRight } from 'lucide-react';
import { speakingEvents } from '@/lib/data/speaking';
import { useTilt } from '@/lib/useTilt';

export default function SpeakingSection() {
  const tilt = useTilt(5);
  return (
    <>
      {/* Swipe rail on phones, 2-up grid, 4-up once a card is wide enough for date + venue on one line */}
      <div className="work-rail flex sm:grid sm:grid-cols-2 xl:grid-cols-4 gap-4 md:gap-6 overflow-x-auto sm:overflow-visible snap-x snap-mandatory -mx-5 px-5 sm:mx-0 sm:px-0 pb-2 sm:pb-0">
        {speakingEvents.map((event, i) => (
          // Motion wrapper animates in; the inner card owns the tilt transform.
          <motion.div
            key={event.event}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="h-full w-[80%] sm:w-auto shrink-0 snap-start"
          >
            <div {...tilt} className="card tilt group h-full flex flex-col" style={{ borderRadius: '1.25rem' }}>
              {/* Image */}
              <div className="relative h-44 w-full overflow-hidden shrink-0" style={{ background: 'var(--surface-2)' }}>
                {event.image && (
                  <Image
                    src={event.image}
                    alt={event.event}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 640px) 80vw, (max-width: 1024px) 50vw, 25vw"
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
              <div className="card-content p-5 flex flex-col flex-1">
                <p className="font-mono text-xs mb-1 accent-text">{event.organizer}</p>
                <h3 className="font-display font-bold text-base mb-2 leading-snug" style={{ color: 'var(--text-primary)' }}>
                  {event.event}
                </h3>
                <p className="text-sm leading-relaxed mb-4 line-clamp-3" style={{ color: 'var(--text-secondary)' }}>
                  {event.topic}
                </p>
                <div
                  className="mt-auto pt-4 flex flex-wrap items-center justify-between gap-x-3 gap-y-1.5 text-xs font-mono whitespace-nowrap"
                  style={{ borderTop: '1px solid var(--border)', color: 'var(--text-tertiary)' }}
                >
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar size={12} className="shrink-0" />
                    {event.date}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Mic size={12} className="shrink-0" />
                    {event.platform}
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
      <p className="sm:hidden mt-4 flex items-center justify-center gap-2 font-mono text-[0.7rem]" style={{ color: 'var(--text-tertiary)' }}>
        Swipe for more <MoveRight size={13} />
      </p>
    </>
  );
}
