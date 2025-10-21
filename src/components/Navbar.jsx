import { useMemo, useState } from 'react';
import { useTheme } from './ThemeProvider.jsx';

const NAV_SECTIONS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'timeline', label: 'Timeline' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar({ activeSection }) {
  const { theme, toggle } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);

  const links = useMemo(() => NAV_SECTIONS, []);

  return (
    <nav className="nav">
      <div className="container nav-inner">
        <a href="#home" style={{ fontWeight: 800 }}>Abush<span style={{ color: 'var(--primary)' }}>.</span></a>

        <button aria-label="Menu" className="btn ghost" onClick={() => setMenuOpen((v) => !v)} style={{ display: 'none' }}>
          ☰
        </button>

        <div className="" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div className="hide-on-mobile" style={{ display: 'flex', gap: 6 }}>
            {links.map((l) => (
              <a key={l.id} href={`#${l.id}`} className={activeSection === l.id ? 'active' : ''}>
                {l.label}
              </a>
            ))}
          </div>
          <button className="btn ghost" onClick={toggle} aria-label="Toggle theme" title="Toggle theme">
            {theme === 'light' ? '🌙' : '☀️'}
          </button>
        </div>
      </div>
      {menuOpen && (
        <div className="container" style={{ paddingBottom: 12, display: 'none' }}>
          {links.map((l) => (
            <a key={l.id} href={`#${l.id}`} className={activeSection === l.id ? 'active' : ''} onClick={() => setMenuOpen(false)} style={{ display: 'inline-block', marginRight: 8 }}>
              {l.label}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}
