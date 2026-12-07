import ParticleBackgroundClient from '@/components/home/ParticleBackgroundClient';
import HeroSection from '@/components/home/HeroSection';
import TechMarquee from '@/components/home/TechMarquee';
import SectionHeading from '@/components/ui/SectionHeading';
import AboutBio from '@/components/about/AboutBio';
import Terminal from '@/components/about/Terminal';
import Timeline from '@/components/about/Timeline';
import SpeakingSection from '@/components/about/SpeakingSection';
import ProjectGrid from '@/components/work/ProjectGrid';
import SkillsGlobeClient from '@/components/skills/SkillsGlobeClient';
import SkillsGrid from '@/components/skills/SkillsGrid';
import StackGameClient from '@/components/play/StackGameClient';
import ContactForm from '@/components/contact/ContactForm';
import SocialLinks from '@/components/contact/SocialLinks';
import Availability from '@/components/contact/Availability';
import { homeJsonLd, jsonLdScript } from '@/lib/seo';

/* Tailwind utilities (not a custom class) so centering and padding never depend on extra CSS. */
const INNER = 'w-full max-w-7xl mx-auto px-(--gutter) py-[clamp(4.5rem,10vw,7rem)]';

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
            subtitle="I care about two things: systems that hold up at scale, and the teams that ship them."
          />
          <AboutBio />
          <div className="mt-20 lg:mt-24 max-w-4xl mx-auto">
            <Terminal />
          </div>

          <div id="experience" className="mt-24 md:mt-32 scroll-mt-24">
            <SectionHeading
              index="02"
              label="Career path"
              title="Experience"
              subtitle="7+ years, from backend engineer to engineering lead, CTO and founder."
            />
            <Timeline />
          </div>

          <div className="mt-24 md:mt-32">
            <SectionHeading
              index="03"
              label="Public speaking"
              title="On stage"
              subtitle="Talks, panels and cohort sessions on AI, fintech and building startup infrastructure."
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
            subtitle="Production platforms, AI agents and open-source tools — from ride-hailing infrastructure to multi-agent marketing systems."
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
            subtitle="The tools I reach for in production — rated honestly, from expert to still learning."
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

      {/* ── Play ── */}
      <section id="play" aria-label="Scale the Stack — a mini game" className="relative" style={{ background: 'var(--bg)' }}>
        <div className={INNER}>
          <SectionHeading
            index="06"
            label="Take a break"
            title="Scale the stack."
            subtitle="A tiny 3D game about what I do all day: stack services on top of each other without letting the system topple."
          />
          <StackGameClient />
        </div>
      </section>

      {/* ── Contact ── */}
      <section id="contact" aria-label="Contact Lanre Sanni" className="relative" style={{ background: 'var(--bg)', borderTop: '1px solid var(--border)' }}>
        <div className={INNER}>
          <SectionHeading
            index="07"
            label="Get in touch"
            title="Let's build something together."
            subtitle="Hiring an engineering leader, need a CTO's second opinion, or building with AI? Tell me what you're working on."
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
