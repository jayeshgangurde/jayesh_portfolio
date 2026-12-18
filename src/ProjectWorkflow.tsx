import { useEffect, useRef, useState } from 'react';
import type { AnimationEvent, CSSProperties, ReactNode } from 'react';

const steps: ReadonlyArray<{ title: string; description: string; icon: ReactNode }> = [
  {
    title: 'Design',
    description: 'Sketch the layout',
    icon: (
      <svg viewBox="0 0 24 24">
        <path d="m4 20 2.5-10.5L14 5l5 5-4.5 7.5L4 20Zm0 0 6.6-6.6M14 5l2.5-2.5 5 5L19 10" />
        <circle cx="12" cy="12" r="2" />
      </svg>
    ),
  },
  { title: 'Build', description: 'Build components', icon: '</>' },
  {
    title: 'Test',
    description: 'Check on devices',
    icon: (
      <svg viewBox="0 0 24 24">
        <path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2" />
        <rect x="9" y="3" width="6" height="4" rx="1" />
        <path d="m9 14 2 2 4-4" />
      </svg>
    ),
  },
  {
    title: 'Deploy',
    description: 'Publish and verify',
    icon: (
      <svg viewBox="0 0 24 24">
        <path d="M7 14c2.5-6.5 7.2-10 14-11-.8 6.8-4.5 11.5-11 14l-3-3Zm1-3-3.5.5L3 15l4-.5m6 .5-.5 4.5L9 21l.5-4M5.5 18.5 3 21" />
        <circle cx="15.5" cy="8.5" r="1.6" />
      </svg>
    ),
  },
];

export default function ProjectWorkflow() {
  const workflow = useRef<HTMLElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const panel = workflow.current;
    if (!panel) return;

    const motion = window.matchMedia('(prefers-reduced-motion: no-preference)');
    const supportsObserver = 'IntersectionObserver' in window;
    let inView = !supportsObserver;

    function syncPlayback() {
      setPlaying(inView && motion.matches && !document.hidden);
    }

    const observer = supportsObserver
      ? new IntersectionObserver(([entry]) => {
          inView = entry.isIntersecting;
          syncPlayback();
        })
      : null;

    observer?.observe(panel);
    motion.addEventListener('change', syncPlayback);
    document.addEventListener('visibilitychange', syncPlayback);
    syncPlayback();

    return () => {
      observer?.disconnect();
      motion.removeEventListener('change', syncPlayback);
      document.removeEventListener('visibilitychange', syncPlayback);
    };
  }, []);

  function restartAnimation(event: AnimationEvent<HTMLElement>) {
    if (event.animationName !== 'workflow-signal' || !playing) return;

    const panel = event.currentTarget;
    panel.classList.remove('is-playing');
    // Restart the synchronized CSS animations on the existing elements.
    void panel.offsetWidth;
    panel.classList.add('is-playing');
  }

  return (
    <section
      ref={workflow}
      className={playing ? 'workflow is-playing' : 'workflow'}
      id="project-workflow"
      aria-labelledby="workflow-title"
      data-reveal=""
      style={{ '--delay': '.12s' } as CSSProperties}
      onAnimationEnd={restartAnimation}
    >
      <h2 className="workflow-title" id="workflow-title">Design to <em>deployment.</em></h2>
      <div className="workflow-panel">
        <div className="workflow-flow">
          <div className="workflow-track" aria-hidden="true"><span className="workflow-pulse" /></div>
          <ol className="workflow-steps" role="list">
            {steps.map(({ title, description, icon }) => (
              <li className="workflow-step" key={title}>
                <span className="workflow-marker" aria-hidden="true">{icon}</span>
                <div className="workflow-copy">
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
