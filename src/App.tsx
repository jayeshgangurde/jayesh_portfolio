import { useLayoutEffect, useRef } from 'react';
import Contact from './Contact';
import { About, Experience, Skills } from './ProfileSections';
import Projects from './Projects';
import ProjectWorkflow from './ProjectWorkflow';
import SiteHeader from './SiteHeader';

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="wrap hero-layout">
        <div data-reveal="">
          <p className="kicker hero-kicker">React Frontend Developer</p>
          <h1>Jayesh Pradip <em>Gangurde.</em></h1>
          <p className="hero-description">I build responsive web applications with React, TypeScript, and REST APIs. I’m a Senior Software Engineer at Thinkitive Technologies.</p>
          <div className="hero-buttons">
            <a className="button" href="#projects">View Projects <span className="arrow" aria-hidden="true">↗</span></a>
            <a className="button outline" href="#contact">Get in Touch <span className="arrow" aria-hidden="true">↗</span></a>
          </div>
        </div>
        <ProjectWorkflow />
      </div>
    </section>
  );
}

export default function App() {
  const main = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const targetId = window.location.hash.slice(1);
    if (targetId) document.getElementById(targetId)?.scrollIntoView({ behavior: 'instant' });

    if (!('IntersectionObserver' in window)) return;
    if (!window.matchMedia('(prefers-reduced-motion: no-preference)').matches) return;

    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.setAttribute('data-revealed', '');
        observer.unobserve(entry.target);
      }
    });

    main.current?.querySelectorAll('[data-reveal]').forEach(element => observer.observe(element));
    const root = document.documentElement;
    root.classList.add('reveal-ready');

    return () => {
      observer.disconnect();
      root.classList.remove('reveal-ready');
    };
  }, []);

  return (
    <>
      <a className="skip-link button" href="#home">Skip to content</a>
      <SiteHeader />
      <main ref={main}>
        <Hero />
        <div className="facts">
          <ul className="wrap" aria-label="At a glance">
            <li><strong>Based in</strong> Pune, India</li>
            <li><strong>2+ years</strong> of frontend experience</li>
            <li><strong>Languages</strong> Marathi and English</li>
          </ul>
        </div>
        <Skills />
        <Projects />
        <Experience />
        <About />
        <Contact />
      </main>
      <footer className="footer">
        <div className="wrap">
          <a className="brand" href="#home">Jayesh<span>.dev</span></a>
          <p className="meta">© <span id="year">{new Date().getFullYear()}</span> Jayesh Pradip Gangurde</p>
          <a className="text-link" href="#home">Back to top <span aria-hidden="true">↑</span></a>
        </div>
      </footer>
    </>
  );
}
