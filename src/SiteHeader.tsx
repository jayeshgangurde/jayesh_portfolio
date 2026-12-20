import personalLogo from '../assets/jg-cyan-logo.png';
import { useEffect, useRef, useState } from 'react';

const navigation = [
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
];

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [darkTheme, setDarkTheme] = useState(
    () => document.documentElement.dataset.theme === 'dark',
  );
  const menuToggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!menuOpen) return;

    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        menuToggle.current?.focus();
      }
    }

    document.addEventListener('keydown', closeOnEscape);
    return () => document.removeEventListener('keydown', closeOnEscape);
  }, [menuOpen]);

  function toggleTheme() {
    const theme = darkTheme ? 'light' : 'dark';
    document.documentElement.dataset.theme = theme;
    setDarkTheme(theme === 'dark');

    try {
      localStorage.setItem('theme', theme);
    } catch {
      // The active theme still applies when storage is unavailable.
    }
  }

  return (
    <header className="site-header">
      <div className="wrap nav-wrap">
        <a className="brand personal-brand" href="#home" aria-label="Jayesh Gangurde home"><img src={personalLogo} alt="JG" width="1734" height="907" /></a>
        <nav className="nav-links" id="navigation" aria-label="Primary" data-open={menuOpen ? '' : undefined}>
          {navigation.map(({ id, label }) => (
            <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}>{label}</a>
          ))}
        </nav>
        <div className="nav-actions">
          <button
            className="icon-button"
            id="theme-toggle"
            type="button"
            aria-label={darkTheme ? 'Switch to light theme' : 'Switch to dark theme'}
            onClick={toggleTheme}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              {darkTheme ? (
                <>
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
                </>
              ) : (
                <path d="M20.9 13.1A9 9 0 0 1 10.9 3.1 9 9 0 1 0 20.9 13.1Z" />
              )}
            </svg>
          </button>
          <button
            ref={menuToggle}
            className="icon-button menu-button"
            id="menu-toggle"
            type="button"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="navigation"
            onClick={() => setMenuOpen(open => !open)}
          >
            <span aria-hidden="true">{menuOpen ? '×' : '☰'}</span>
          </button>
          <a className="button" href="#contact" onClick={() => setMenuOpen(false)}>Email me <span className="arrow" aria-hidden="true">↗</span></a>
        </div>
      </div>
    </header>
  );
}
