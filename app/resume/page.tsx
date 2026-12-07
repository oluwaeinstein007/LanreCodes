import type { Metadata } from 'next';
import { resume } from '@/lib/data/resume';
import ResumeToolbar from './ResumeToolbar';
import { BASE_URL, jsonLdScript, resumeJsonLd } from '@/lib/seo';
import './resume.css';

export const metadata: Metadata = {
  title: 'Resume',
  description:
    'Resume of Sanni Olanrewaju (Lanre) — Engineering Lead, CTO and AI Engineer with 7+ years across fintech, mobility, travel and AI.',
  alternates: { canonical: '/resume' },
  openGraph: {
    title: 'Resume — Sanni Olanrewaju (Lanre)',
    description: 'Engineering Lead, CTO and AI Engineer — 7+ years across fintech, mobility, travel and AI.',
    url: `${BASE_URL}/resume`,
    type: 'profile',
  },
};

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="r-section">
      <h2 className="r-h2">{title}</h2>
      {children}
    </section>
  );
}

export default function ResumePage() {
  const r = resume;
  return (
    <div className="resume-shell">
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(resumeJsonLd())} />
      <ResumeToolbar />

      <article className="resume-paper" aria-label={`Resume of ${r.name}`}>
        <header className="r-header">
          <h1 className="r-name">{r.name}</h1>
          <p className="r-title">
            {r.title}
            <span className="r-loc"> · {r.location}</span>
          </p>
          <ul className="r-contact">
            {r.contact.map((c) => (
              <li key={c.label}>{c.href ? <a href={c.href}>{c.label}</a> : c.label}</li>
            ))}
          </ul>
        </header>

        <Section title="Profile">
          <p className="r-summary">{r.summary}</p>
          <ul className="r-highlights">
            {r.highlights.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
        </Section>

        <Section title="Skills">
          <dl className="r-skills">
            {r.skills.map((s) => (
              <div key={s.group}>
                <dt>{s.group}</dt>
                <dd>{s.items}</dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section title="Experience">
          {r.experience.map((job) => (
            <div key={`${job.company}-${job.period}`} className="r-role">
              <div className="r-role-head">
                <h3>
                  {job.role} <span className="r-at">·</span>{' '}
                  {job.url ? <a href={job.url}>{job.company}</a> : job.company}
                  {job.context && <span className="r-context"> — {job.context}</span>}
                </h3>
                <span className="r-period">{job.period}</span>
              </div>
              <p className="r-meta">
                {job.location} <span className="r-sep">|</span> <span className="r-stack-label">Stack:</span> {job.stack}
              </p>
              <ul className="r-bullets">
                {job.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </div>
          ))}
        </Section>

        <Section title="Selected Projects">
          <ul className="r-projects">
            {r.projects.map((p) => (
              <li key={p.name}>
                <strong>{p.url ? <a href={p.url}>{p.name}</a> : p.name}</strong>
                <span className="r-tagline"> — {p.tagline}: </span>
                {p.description}
              </li>
            ))}
          </ul>
        </Section>

        <Section title="Education">
          <div className="r-role-head">
            <h3>
              {r.education.school}
              <span className="r-context"> — {r.education.degree}</span>
            </h3>
            <span className="r-period">{r.education.period}</span>
          </div>
          <p className="r-meta">{r.education.notes}</p>
        </Section>

        <div className="r-columns">
          <Section title="Speaking">
            <ul className="r-bullets r-compact">
              {r.speaking.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </Section>
          <Section title="Recognition">
            <ul className="r-bullets r-compact">
              {r.recognition.map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ul>
          </Section>
        </div>
      </article>
    </div>
  );
}
