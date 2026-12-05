import Link from 'next/link';
import { Github, Linkedin, Mail, Twitter } from 'lucide-react';
import { SOCIAL } from '@/lib/data/social';
import FooterActions from './FooterActions';

const SOCIAL_ICONS = [
  { icon: Github, ...SOCIAL.github },
  { icon: Linkedin, ...SOCIAL.linkedin },
  { icon: Twitter, ...SOCIAL.x },
  { icon: Mail, ...SOCIAL.email },
];

const LINKS = [
  { label: 'About', href: '/#about' },
  { label: 'Experience', href: '/#experience' },
  { label: 'Work', href: '/#work' },
  { label: 'Skills', href: '/#skills' },
  { label: 'Contact', href: '/#contact' },
  { label: 'Resume', href: '/resume' },
];

export default function Footer() {
  return (
    <footer className="relative border-t print:hidden" style={{ borderColor: 'var(--border)', background: 'var(--surface)' }}>
      <div className="max-w-6xl mx-auto px-5 sm:px-6 md:px-12 pt-14 pb-28 md:pb-10">
        <div className="grid grid-cols-1 md:grid-cols-[1.4fr_1fr_auto] gap-10">
          <div>
            <p className="font-display text-2xl font-bold" style={{ color: 'var(--text-primary)' }}>
              Lanre<span className="accent-text">.</span>
            </p>
            <p className="text-sm mt-2 max-w-xs leading-relaxed" style={{ color: 'var(--text-tertiary)' }}>
              Engineering Lead · CTO · AI Engineer. Building systems that scale — and the teams that ship them.
            </p>
            <div className="flex items-center gap-2 mt-5">
              {SOCIAL_ICONS.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('mailto') ? undefined : '_blank'}
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="p-2.5 rounded-xl transition-all duration-200 hover:-translate-y-0.5 hover:text-[var(--accent)]"
                  style={{ color: 'var(--text-secondary)', background: 'var(--surface-2)', border: '1px solid var(--border)' }}
                >
                  <Icon size={17} />
                </a>
              ))}
            </div>
          </div>

          <nav aria-label="Footer">
            <p className="font-mono text-[0.68rem] tracking-[0.16em] uppercase mb-4" style={{ color: 'var(--text-tertiary)' }}>
              Navigate
            </p>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-2.5">
              {LINKS.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="link-underline text-sm" style={{ color: 'var(--text-secondary)' }}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <FooterActions />
        </div>

        <div
          className="mt-12 pt-6 border-t flex flex-col sm:flex-row items-center justify-between gap-3 font-mono text-xs"
          style={{ borderColor: 'var(--border)', color: 'var(--text-tertiary)' }}
        >
          <p>© {new Date().getFullYear()} Sanni Olanrewaju. All rights reserved.</p>
          <p>Built with Next.js, Three.js &amp; Framer Motion · Lagos, NG</p>
        </div>
      </div>
    </footer>
  );
}
