import scoutLogo from '../assets/scout-logo.webp';
import goworklyLogo from '../assets/goworkly-logo.svg';
import type { CSSProperties } from 'react';

interface Project {
  title: string;
  time?: string;
  description: string;
  preview: 'hr' | 'sygnal' | 'ai';
  technologies?: readonly string[];
}

const projects: Project[] = [
  {
    title: 'goWorkly HRMS',
    time: 'Thinkitive Technologies · Aug 2025 – Mar 2026',
    description: 'An HR portal for attendance, leave requests, employee records, shifts, and holidays. The frontend connects to backend APIs and uses Storybook to preview shared components.',
    preview: 'hr',
    technologies: ['React', 'TypeScript', 'Vite', 'Storybook'],
  },
  {
    title: 'SYGNAL',
    time: 'SYGNAL · Nov 2026 – Present',
    description: 'A unified platform for healthcare and business solutions, bringing virtual services, revenue cycle management, and AI-powered communication together.',
    preview: 'sygnal',
    technologies: ['React', 'TypeScript', 'Vite', 'Storybook'],
  },
  {
    title: 'Scout Agentic',
    time: 'ANI Solutions · Jul 2023 – Present',
    description: 'A marketing site for Scout’s AI agent governance and observability platform, covering real-time monitoring, risk management, and automated workflows.',
    preview: 'ai',
    technologies: ['React', 'Tailwind CSS', 'JavaScript'],
  },
];

function ProjectPreview({ preview }: { preview: Project['preview'] }) {
  if (preview === 'hr') return (
    <div className="preview hr" aria-hidden="true">
      <div className="goworkly-preview">
        <div className="goworkly-topbar"><img className="goworkly-logo" src={goworklyLogo} alt="goWorkly" width="619" height="168" /><i /></div>
        <div className="goworkly-body">
          <div className="goworkly-sidebar"><span>Attendance</span><span>HR Admin</span></div>
          <div className="goworkly-panels">
            <div className="goworkly-panel"><strong>Attendance</strong><div className="calendar-placeholders">{Array.from({ length: 28 }, (_, i) => <i key={i} />)}</div></div>
            <div className="goworkly-panel"><strong>Today’s Timeline</strong><div className="goworkly-skeleton"><i /><i /></div><strong>Manage Attendance</strong><div className="goworkly-skeleton"><i /><i /></div></div>
            <div className="goworkly-panel"><strong>Holidays</strong><div className="goworkly-skeleton"><i /><i /></div></div>
            <div className="goworkly-panel"><strong>Leave Summary</strong><div className="goworkly-skeleton"><i /></div><strong>Work Summary</strong><div className="goworkly-skeleton"><i /></div></div>
          </div>
        </div>
      </div>
    </div>
  );
  if (preview === 'sygnal') return (
    <div className="preview sygnal" aria-hidden="true">
      <div className="sygnal-site">
        <div className="sygnal-nav">
          <b className="sygnal-brand">
            <svg className="sygnal-mark" viewBox="0 0 32 32" fill="none" aria-hidden="true"> 
              <defs>
                <linearGradient id="sygnal-icon-bg" x2="0" y2="1"><stop stopColor="#253c10" /><stop offset="1" stopColor="#081409" /></linearGradient>
              </defs>
              <rect x="1" y="1" width="30" height="30" rx="9" fill="url(#sygnal-icon-bg)" stroke="#516c24" />
              <path d="M9 13v8m5-12v16m5-14v12m5-9v6" stroke="#c8f64c" strokeWidth="2" strokeLinecap="round" />
            </svg>
            SYGNAL
          </b>
          <span className="sygnal-demo">Request a demo</span>
        </div>
        <div className="sygnal-hero">
          <strong>One platform.<br /><span>Built around your organization.</span></strong>
          <div className="sygnal-copy-placeholder"><i /><i /></div>
          <div className="sygnal-choices">
            <div><i /><i /><i /></div>
            <div><i /><i /><i /></div>
          </div>
          <div className="sygnal-divider" />
          <div className="sygnal-services">
            {['Virtual Services', 'RCM', 'Call Center'].map((name, i) => (
              <div key={name}><span>{['⌁', '▤', '◉'][i]}</span><b>{name}</b><i /><i /><i /></div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
  return (
    <div className="preview scout" aria-hidden="true">
      <div className="scout-site">
        <div className="scout-nav">
          <img className="scout-logo" src={scoutLogo} alt="Scout" width="378" height="125" />
          <span className="scout-nav-lines"><i /><i /><i /></span>
          <span className="scout-demo">Book a Demo</span>
        </div>
        <div className="scout-hero">
          <div className="scout-copy">
            <span className="scout-pill">Governing AI agents responsibly</span>
            <strong>Build, Deploy &amp;<br />Command AI Agents<br /><span>With Confidence</span></strong>
            <div className="scout-placeholder"><i /><i /><i /><i /></div>
            <div className="scout-actions"><span>Schedule a Demo ↗</span><span>Explore the Platform</span></div>
            <div className="scout-trust"><i /><i /><i /></div>
          </div>
          <div className="scout-feature">
            <div className="scout-feature-art">
              <div className="scout-placeholder"><i /><i /><i /></div>
              <div className="scout-feature-tile"><span>◎</span><i /><i /></div>
            </div>
            <div className="scout-placeholder"><i /><i /><i /><i /></div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  return (
    <section className="band projects" id="projects">
      <div className="wrap">
        <div className="section-heading" data-reveal="">
          <div>
            <p className="kicker">Portfolio</p>
            <h2 className="section-title">Selected <em>work.</em></h2>
          </div>
          <p>Illustrative previews of projects in HR software, healthcare, and AI governance.</p>
        </div>
        <div className="project-grid">
          {projects.map(({ title, time, description, preview, technologies }, index) => (
            <article
              className="project"
              key={title}
              data-reveal=""
              style={{ '--delay': `${index * 80}ms` } as CSSProperties}
            >
              <ProjectPreview preview={preview} />
              <h3>{title}</h3>
              {time && <p className="meta">{time}</p>}
              <p className="project-description">{description}</p>
              {technologies && (
                <ul className="tags" aria-label="Technologies">
                  {technologies.map(technology => <li key={technology}>{technology}</li>)}
                </ul>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
