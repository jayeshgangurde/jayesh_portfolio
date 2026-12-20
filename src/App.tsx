import personalLogo from '../assets/jg-cyan-logo.png';
import atom from '../assets/react-chrome.webp';
import { useEffect, useLayoutEffect, useRef } from 'react';
import Contact, { ContactForm } from './Contact';
import { About, Experience, Skills } from './ProfileSections';
import Projects from './Projects';
import ProjectWorkflow from './ProjectWorkflow';
import SiteHeader from './SiteHeader';

function Hero() {
  const dialog = useRef<HTMLDialogElement>(null);
  const atomStage = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stage = atomStage.current;
    const graphic = stage?.querySelector('img');
    if (!stage || !graphic) return;
    const badges = Array.from(stage.querySelectorAll<HTMLElement>('.atom-badge'));
    const lines = Array.from(stage.querySelectorAll<SVGLineElement>('.atom-connectors line'));
    const anchors = [[.26, .18], [.81417, .32], [.1725, .73], [.73583, .86]];
    let frame = 0;
    function update() {
      if (!stage || !graphic) return;
      const bounds = stage.getBoundingClientRect();
      const style = getComputedStyle(graphic);
      const matrix = new DOMMatrix(style.transform === 'none' ? undefined : style.transform);
      const [ox, oy] = style.transformOrigin.split(' ').map(parseFloat);
      anchors.forEach(([x, y], index) => {
        const point = new DOMPoint(x * graphic.offsetWidth - ox, y * graphic.offsetHeight - oy).matrixTransform(matrix);
        const badge = badges[index].getBoundingClientRect();
        const line = lines[index];
        line.setAttribute('x1', String((index % 2 ? badge.left : badge.right) - bounds.left));
        line.setAttribute('y1', String(badge.top + badge.height / 2 - bounds.top));
        line.setAttribute('x2', String(graphic.offsetLeft + ox + point.x));
        line.setAttribute('y2', String(graphic.offsetTop + oy + point.y));
      });

    }
    const scheduleUpdate = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };
    const resizeObserver = new ResizeObserver(scheduleUpdate);
    resizeObserver.observe(stage);
    badges.forEach(badge => resizeObserver.observe(badge));
    graphic.addEventListener('load', scheduleUpdate);
    scheduleUpdate();
    return () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      graphic.removeEventListener('load', scheduleUpdate);
    };
  }, []);

  return (
    <section className="hero" id="home">
      <div className="wrap hero-layout">
        <div data-reveal="">
          <p className="hero-introduction"><span>Hi, I’m</span> <strong>Jayesh Gangurde<span className="name-dot">.</span></strong></p>
          <p className="kicker hero-kicker">Open to frontend opportunities</p>
          <h1 className="hero-role"><span>React</span> Frontend<br />Developer.</h1>
          <p className="hero-description">Senior Software Engineer at <strong>Thinkitive Technologies</strong> with <strong>2+ years of frontend experience.</strong> I build responsive web applications across HR, healthcare, and AI platforms.</p>
          <ul className="hero-skills" aria-label="Core skills">
            {['React', 'TypeScript', 'REST APIs', 'Storybook'].map(skill => <li key={skill}>{skill}</li>)}
          </ul>
          <div className="hero-buttons">
            
            <button className="button" type="button" aria-haspopup="dialog" onClick={() => dialog.current?.showModal()}>
              Contact Me <span className="arrow" aria-hidden="true">↗</span>
            </button>
            <a className="button outline" href="#projects">View My Work <span className="arrow" aria-hidden="true">↗</span></a>
          </div>
          <p className="hero-location"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></svg>Pune, India <span aria-hidden="true">·</span> Open to remote roles</p>
        </div>
        <div className="atom" aria-hidden="true" ref={atomStage}>
          <div className="atom-motion">
          <img src={atom} width="1200" height="1088" alt="" fetchPriority="high" />
          <svg className="atom-connectors" aria-hidden="true">
            <line /><line /><line /><line />
          </svg>
          <div className="atom-badges">
            {['React Hooks', 'Redux Toolkit', 'React Router', 'TypeScript'].map((term, index) => (
              <span className={`atom-badge atom-badge-${index + 1}`} key={term}><small>0{index + 1}</small>{term}</span>
            ))}
          </div>
          </div>
        </div>
      </div>
      <dialog
        ref={dialog}
        className="contact-popup"
        aria-labelledby="popup-title"
        onClick={event => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
      >
        <div className="popup-content">
          <button className="icon-button popup-close" type="button" aria-label="Close contact form" onClick={() => dialog.current?.close()}>×</button>
          <h2 id="popup-title">Get in touch<span>.</span></h2>
          <ContactForm popup />
        </div>
      </dialog>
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
        <div className="wrap process"><ProjectWorkflow /></div>
        <Projects />
        <Experience />
        <About />
        <Contact />
      </main>
      <footer className="footer">
        <div className="wrap">
          <a className="brand personal-brand" href="#home" aria-label="Jayesh Gangurde home"><img src={personalLogo} alt="JG" width="1734" height="907" /></a>
          <p className="meta">© <span id="year">{new Date().getFullYear()}</span> Jayesh Pradip Gangurde</p>
          <a className="text-link" href="#home">Back to top <span aria-hidden="true">↑</span></a>
        </div>
      </footer>
    </>
  );
}
