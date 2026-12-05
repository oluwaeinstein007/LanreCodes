'use client';

import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { Menu, X, Search, FileText, Github, Linkedin, Twitter, Mail } from 'lucide-react';
import { useUI } from '@/lib/useUI';
import { scrollToSection } from '@/lib/scrollToSection';
import { SOCIAL } from '@/lib/data/social';

const NAV_LINKS = [
  { label: 'About', id: 'about' },
  { label: 'Experience', id: 'experience' },
  { label: 'Work', id: 'work' },
  { label: 'Skills', id: 'skills' },
  { label: 'Contact', id: 'contact' },
];

const SOCIAL_ICONS = [
  { icon: Github, ...SOCIAL.github },
  { icon: Linkedin, ...SOCIAL.linkedin },
  { icon: Twitter, ...SOCIAL.x },
  { icon: Mail, ...SOCIAL.email },
];

export default function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === '/';
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const setPaletteOpen = useUI((s) => s.setPaletteOpen);
  const [isMac, setIsMac] = useState(true);

  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 200, damping: 30, restDelta: 0.001 });

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- platform is only knowable on the client
    setIsMac(/Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent));
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Track which section is in view (home page only).
  useEffect(() => {
    if (!isHome) return;
    const ids = ['hero', ...NAV_LINKS.map((l) => l.id)];
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: '-35% 0px -60% 0px' }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, [isHome]);

  // Lock body scroll and allow Escape while the mobile menu is open.
  useEffect(() => {
    if (!mobileOpen) return;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMobileOpen(false);
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [mobileOpen]);

  const go = (id: string) => {
    setMobileOpen(false);
    // Wait a tick so the body scroll lock is released before scrolling.
    setTimeout(() => scrollToSection(id), 10);
  };

  return (
    <>
      {isHome && <motion.div className="scroll-progress" style={{ scaleX: progress }} aria-hidden="true" />}

      <motion.header
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-0 left-0 right-0 z-50 flex justify-center px-3 sm:px-4 transition-[padding] duration-300 print:hidden"
        style={{ paddingTop: scrolled ? '0.6rem' : '1rem' }}
      >
        <nav
          aria-label="Primary"
          className="w-full max-w-6xl flex items-center justify-between gap-3 rounded-2xl pl-4 pr-2 py-2 transition-all duration-300"
          style={{
            background: scrolled || mobileOpen ? 'color-mix(in srgb, var(--surface) 78%, transparent)' : 'transparent',
            border: `1px solid ${scrolled || mobileOpen ? 'var(--border)' : 'transparent'}`,
            backdropFilter: scrolled || mobileOpen ? 'blur(14px) saturate(140%)' : 'none',
            WebkitBackdropFilter: scrolled || mobileOpen ? 'blur(14px) saturate(140%)' : 'none',
            boxShadow: scrolled ? '0 10px 40px -20px rgba(0,0,0,0.5)' : 'none',
          }}
        >
          {/* Logo */}
          <Link
            href="/"
            onClick={(e) => {
              if (isHome) {
                e.preventDefault();
                go('hero');
              }
            }}
            className="font-display text-xl font-bold tracking-tight"
            style={{ color: 'var(--text-primary)' }}
          >
            Lanre<span className="accent-text">.</span>
          </Link>

          {/* Desktop links */}
          <ul className="hidden md:flex items-center gap-1" role="list">
            {NAV_LINKS.map((link) => {
              const isActive = isHome && activeSection === link.id;
              return (
                <li key={link.id} className="relative">
                  <a
                    href={`/#${link.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      go(link.id);
                    }}
                    aria-current={isActive ? 'true' : undefined}
                    className="relative block px-3.5 py-2 rounded-xl font-mono text-[0.8rem] tracking-wide transition-colors duration-200"
                    style={{ color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)' }}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-pill"
                        className="absolute inset-0 rounded-xl"
                        style={{ background: 'var(--surface-2)', border: '1px solid var(--border)' }}
                        transition={{ type: 'spring', bounce: 0.2, duration: 0.4 }}
                      />
                    )}
                    <span className="relative">{link.label}</span>
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-1.5">
            {/* Command palette trigger */}
            <button
              onClick={() => setPaletteOpen(true)}
              className="flex items-center gap-2 rounded-xl px-2.5 py-2 transition-colors"
              style={{ color: 'var(--text-secondary)', background: 'var(--surface-2)', border: '1px solid var(--border)' }}
              aria-label="Open command palette"
              title="Search (⌘K)"
            >
              <Search size={15} />
              {/* Wrapper carries the responsive display; .kbd (unlayered CSS) would override `hidden`. */}
              <span className="hidden lg:inline">
                <span className="kbd" style={{ border: 'none', background: 'transparent', padding: 0 }}>
                  {isMac ? '⌘' : 'Ctrl'} K
                </span>
              </span>
            </button>

            <Link
              href="/resume"
              className="hidden md:inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-[0.8rem] font-mono font-medium transition-all duration-200 hover:brightness-110"
              style={{ background: 'var(--accent)', color: '#fff' }}
            >
              <FileText size={14} />
              Resume
            </Link>

            {/* Mobile hamburger */}
            <button
              onClick={() => setMobileOpen((v) => !v)}
              className="md:hidden p-2 rounded-xl"
              style={{ color: 'var(--text-primary)', background: 'var(--surface-2)', border: '1px solid var(--border)' }}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav"
            >
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </nav>
      </motion.header>

      {/* Mobile sheet */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav"
            key="mobile-nav"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 flex flex-col px-6 pt-28 pb-10 md:hidden"
            style={{ background: 'var(--bg)' }}
          >
            <div className="hero-grid opacity-60" />
            <ul className="relative flex flex-col gap-1" role="list">
              {[{ label: 'Home', id: 'hero' }, ...NAV_LINKS].map((link, i) => {
                const isActive = isHome && activeSection === link.id;
                return (
                  <motion.li
                    key={link.id}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.04 + i * 0.05, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <button
                      onClick={() => go(link.id)}
                      className="w-full flex items-baseline gap-4 py-3 text-left border-b"
                      style={{ borderColor: 'var(--border)' }}
                    >
                      <span className="font-mono text-xs" style={{ color: 'var(--text-tertiary)' }}>0{i}</span>
                      <span
                        className="font-display text-3xl font-bold tracking-tight"
                        style={{ color: isActive ? 'var(--accent)' : 'var(--text-primary)' }}
                      >
                        {link.label}
                      </span>
                    </button>
                  </motion.li>
                );
              })}
            </ul>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="relative mt-auto space-y-5"
            >
              <Link
                href="/resume"
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-center gap-2 w-full px-6 py-3.5 rounded-xl font-mono text-sm font-medium"
                style={{ background: 'var(--accent)', color: '#fff' }}
              >
                <FileText size={16} /> View Resume
              </Link>
              <div className="flex items-center justify-center gap-3">
                {SOCIAL_ICONS.map(({ icon: Icon, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    target={href.startsWith('mailto') ? undefined : '_blank'}
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="p-3 rounded-xl"
                    style={{ color: 'var(--text-secondary)', background: 'var(--surface)', border: '1px solid var(--border)' }}
                  >
                    <Icon size={18} />
                  </a>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
