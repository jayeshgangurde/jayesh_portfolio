import type { CSSProperties, ReactNode } from 'react';

interface SkillGroup {
  title: string;
  description: string;
  tools: readonly string[];
  icon: ReactNode;
}

const skillGroups: readonly SkillGroup[] = [
  {
    title: 'Frontend Development',
    description: 'Build reusable interfaces and manage application state as features grow.',
    tools: ['React', 'React Hooks', 'Redux', 'TypeScript', 'JavaScript'],
    icon: <path d="m7 6-5 6 5 6m10-12 5 6-5 6m-4-14-2 16" />,
  },
  {
    title: 'UI & Styling',
    description: 'Turn designs into responsive layouts with consistent styling and SEO-friendly markup.',
    tools: ['HTML', 'CSS', 'Tailwind CSS', 'Bootstrap'],
    icon: <>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="M3 9h18m-12 0v11" />
    </>,
  },
  {
    title: 'APIs & Integrations',
    description: 'Connect interfaces to backend services. My healthcare work includes EMR, EHR, and HIPAA workflows.',
    tools: ['REST APIs', 'Twilio', 'WordPress', 'HubSpot CRM'],
    icon: <path d="M9 7V3m6 4V3M7 7h10v5a5 5 0 0 1-10 0Zm5 10v4" />,
  },
  {
    title: 'Developer Tools',
    description: 'Track changes, preview shared components, and prepare production builds.',
    tools: ['Git', 'Vite', 'Storybook'],
    icon: <>
      <circle cx="6" cy="5" r="2" />
      <circle cx="6" cy="19" r="2" />
      <circle cx="18" cy="6" r="2" />
      <path d="M6 7v10M18 8a7 7 0 0 1-7 7H6" />
    </>,
  },
];

export function Skills() {
  return (
    <section className="band" id="skills" aria-labelledby="skills-title">
      <div className="wrap">
        <div className="section-heading" data-reveal="">
          <div>
            <p className="kicker">Skills</p>
            <h2 className="section-title" id="skills-title">How I build <em>for the web.</em></h2>
          </div>
        </div>
        <div className="skills-grid">
          {skillGroups.map(({ title, description, tools, icon }, index) => (
            <article
              className="skill"
              key={title}
              data-reveal=""
              style={{ '--delay': `${index * 60}ms` } as CSSProperties}
            >
              <span className="skill-icon-wrap" aria-hidden="true">
                <svg className="skill-icon" width="24" height="24" viewBox="0 0 24 24">{icon}</svg>
              </span>
              <div>
                <h3>{title}</h3>
                <p>{description}</p>
                <ul className="tags skill-tags" aria-label={`${title} tools`}>
                  {tools.map(tool => <li key={tool}>{tool}</li>)}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Experience() {
  return (
    <section className="band experience" id="experience">
      <div className="wrap two-col">
        <div data-reveal="">
          <p className="kicker">Experience</p>
          <h2 className="section-title">Frontend work at <em>Thinkitive.</em></h2>
          <p className="experience-intro">My work spans responsive web applications, shared UI components, and frontend integrations.</p>
        </div>
        <article className="role" data-reveal="" style={{ '--delay': '.08s' } as CSSProperties}>
          <p className="meta">Jun 2024 – Present · Full-time · Pune, India</p>
          <h3>Senior Software Engineer (S1)</h3>
          <p>Thinkitive Technologies</p>
          <ul>
            <li>Build responsive web applications with React, TypeScript, JavaScript, HTML, and CSS.</li>
            <li>Develop reusable components, manage frontend state, and integrate backend APIs.</li>
            <li>Use Bootstrap and Tailwind CSS to create layouts that adapt across screen sizes.</li>
          </ul>
        </article>
      </div>
    </section>
  );
}

export function About() {
  return (
    <section className="band" id="about">
      <div className="wrap two-col">
        <div data-reveal="">
          <p className="kicker">About me</p>
          <h2 className="section-title">Engineering &amp; <em>research.</em></h2>
          <p className="about-copy">I studied Computer Science and Engineering in Pune. My research explored how optical character recognition and text-to-speech could make printed text more accessible.</p>
          <p className="meta">Marathi (expert) · English (proficient)</p>
        </div>
        <div className="credentials" data-reveal="" style={{ '--delay': '.08s' } as CSSProperties}>
          <article id="education">
            <p className="kicker">Education</p>
            <h3>Bachelor’s Degree in Computer Science and Engineering</h3>
            <p className="meta">RMD Sinhgad College of Engineering · 2019–2023</p>
            <p className="meta">Maharashtra · Class XII (2019), Class X (2017)</p>
          </article>
          <article>
            <p className="kicker">Publication &amp; patent application</p>
            <h3>Intelligent OCR Based Sunglasses</h3>
            <p className="meta">Co-authored a paper on assistive eyewear that reads printed text aloud. Published in JETIR, May 2023.</p>
            <a className="text-link" href="https://www.jetir.org/papers/JETIR2305519.pdf" target="_blank" rel="noopener">Read the paper <span className="arrow" aria-hidden="true">↗</span></a>
            <a className="text-link" href="https://rmdstic.sinhgad.edu/research-projects/" target="_blank" rel="noopener">Patent application 202221050372 <span className="arrow" aria-hidden="true">↗</span></a>
          </article>
        </div>
      </div>
    </section>
  );
}
