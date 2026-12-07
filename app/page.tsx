import ParticleBackgroundClient from '@/components/home/ParticleBackgroundClient';
import HeroSection from '@/components/home/HeroSection';
import TechMarquee from '@/components/home/TechMarquee';
import SectionHeading from '@/components/ui/SectionHeading';
import AboutBio from '@/components/about/AboutBio';
import StatCounter from '@/components/about/StatCounter';
import Terminal from '@/components/about/Terminal';
import Timeline from '@/components/about/Timeline';
import SpeakingSection from '@/components/about/SpeakingSection';
import ProjectGrid from '@/components/work/ProjectGrid';
import SkillsGlobeClient from '@/components/skills/SkillsGlobeClient';
import SkillsGrid from '@/components/skills/SkillsGrid';
import ContactForm from '@/components/contact/ContactForm';
import SocialLinks from '@/components/contact/SocialLinks';
import Availability from '@/components/contact/Availability';
import { homeJsonLd, jsonLdScript } from '@/lib/seo';

/* Tailwind utilities (not a custom class) so centering and padding never depend on extra CSS. */
const INNER = 'w-full max-w-6xl mx-auto px-[clamp(1.25rem,5vw,3rem)] py-[clamp(4.5rem,10vw,7rem)]';

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(homeJsonLd())} />
      <ParticleBackgroundClient />

      {/* ── Hero ── */}
      <section id="hero" aria-label="Introduction" className="relative z-10">
        <HeroSection />
      </section>

      <TechMarquee />

      {/* ── About ── */}
      <section id="about" aria-label="About Lanre Sanni" className="relative" style={{ background: 'var(--surface)' }}>
        <div className={INNER}>
          <SectionHeading
            index="01"
            label="Who I am"
            title="Engineer, leader, builder."
            subtitle="Obsessed with systems that scale — and the teams that ship them."
          />
          <AboutBio />
          <div className="mt-20 lg:mt-24 grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-6 items-stretch">
            <StatCounter />
            <Terminal />
          </div>

          <div id="experience" className="mt-24 md:mt-32 scroll-mt-24">
            <SectionHeading
              index="02"
              label="Career path"
              title="Experience"
              subtitle="From backend engineer to leading engineering teams and founding my own product."
            />
            <Timeline />
          </div>

          <div className="mt-24 md:mt-32">
            <SectionHeading
              index="03"
              label="Public speaking"
              title="On stage"
              subtitle="Sharing knowledge across AI, fintech, and startup tech."
            />
            <SpeakingSection />
          </div>
        </div>
      </section>

      {/* ── Work ── */}
      <section id="work" aria-label="Projects and Work" className="relative" style={{ background: 'var(--bg)' }}>
        <div className={INNER}>
          <SectionHeading
            index="04"
            label="Selected work"
            title="Things I've built and led."
            subtitle="Production platforms, AI agents, and open-source tools — from ride-hailing infrastructure to multi-agent systems."
          />
          <ProjectGrid />
        </div>
      </section>

      {/* ── Skills ── */}
      <section id="skills" aria-label="Skills and Technologies" className="relative" style={{ background: 'var(--surface)' }}>
        <div className={INNER}>
          <SectionHeading
            index="05"
            label="My toolbox"
            title="Skills & stack"
            subtitle="Languages, frameworks, AI tools, and cloud infrastructure I work with daily."
          />
          <div
            className="mb-12 md:mb-16 rounded-3xl overflow-hidden"
            style={{ background: 'var(--surface-2)', border: '1px solid var(--border)' }}
          >
            <SkillsGlobeClient />
          </div>
          <SkillsGrid />
        </div>
      </section>

      {/* ── Contact ── */}
      <section id="contact" aria-label="Contact Lanre Sanni" className="relative" style={{ background: 'var(--bg)' }}>
        <div className={INNER}>
          <SectionHeading
            index="06"
            label="Get in touch"
            title="Let's build something together."
            subtitle="Have a role, a project, or an idea? I'd love to hear from you."
          />
          <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-10 lg:gap-14">
            <ContactForm />
            <div className="space-y-6">
              <Availability />
              <div>
                <p className="eyebrow mb-4">Connect with me</p>
                <SocialLinks />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
