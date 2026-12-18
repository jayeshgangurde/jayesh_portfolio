import type { CSSProperties } from 'react';

interface Project {
  title: string;
  time: string;
  description: string;
  preview: 'hr' | 'health' | 'ai';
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
    title: 'InstantAuth',
    time: 'Mar 2025 – Jul 2025',
    description: 'A healthcare web application for managing patient and provider information.',
    preview: 'health',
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
  return (
    <div className={`preview ${preview}`} aria-hidden="true">
      <div className="mockup">
        <div className="mock-chrome"><span /><span /><span /></div>
        {preview === 'ai' ? (
          <div className="mock-landing">
            <div>Scout <strong>AI agent governance</strong></div> 
            <div className="mock-diagram">✦</div>
          </div>
        ) : (
          <div className="mock-dashboard">
            <div className="mock-sidebar">
              <b>{preview === 'hr' ? 'goWorkly' : 'InstantAuth'}</b>
              <i /><i /><i />
            </div>
            <div className="mock-main">
              {preview === 'hr' ? (
                <>
                  <strong>Attendance overview</strong>
                  <div className="mock-stats"><i /><i /><i /></div>
                  <div className="mock-bars">
                    {[50, 86, 69, 94, 75].map(height => (
                      <i key={height} style={{ '--bar-height': `${height}%` } as CSSProperties} />
                    ))}
                  </div>
                </>
              ) : (
                <>
                  <strong>Patient &amp; provider records</strong>
                  <div className="mock-stats"><i /><i /></div>
                  <div className="mock-rows"><i /><i /><i /></div>
                </>
              )}
            </div>
          </div>
        )}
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
              <p className="meta">{time}</p>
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
