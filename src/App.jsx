import { useEffect, useMemo, useState } from 'react';
import { ThemeProvider } from './components/ThemeProvider.jsx';
import { Navbar } from './components/Navbar.jsx';
import { Hero } from './components/Hero.jsx';
import { About } from './components/About.jsx';
import { Skills } from './components/Skills.jsx';
import { Projects } from './components/Projects.jsx';
import { Timeline } from './components/Timeline.jsx';
import { Contact } from './components/Contact.jsx';
import { Footer } from './components/Footer.jsx';
import { profile, links, skills, projects, timeline } from './data/portfolio.js';

function useScrollSpy(ids, offset = 100) {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    function onScroll() {
      let current = ids[0];
      for (const id of ids) {
        const el = document.getElementById(id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top;
        if (top <= offset) current = id;
      }
      setActive(current);
    }
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [ids, offset]);
  return active;
}

function useReveal() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll('.reveal'));
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('visible'));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) e.target.classList.add('visible');
      });
    }, { threshold: 0.12 });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

function App() {
  const sections = useMemo(() => ['home', 'about', 'skills', 'projects', 'timeline', 'contact'], []);
  const active = useScrollSpy(sections, 120);
  useReveal();

  return (
    <ThemeProvider>
      <Navbar activeSection={active} />
      <main>
        <Hero profile={profile} links={links} />
        <About profile={profile} />
        <Skills skills={skills} />
        <Projects projects={projects} />
        <Timeline items={timeline} />
        <Contact emailLink={links.email} />
      </main>
      <footer className="footer">
        <div className="container">
          <Footer copyright={`© ${new Date().getFullYear()} ${profile.name}`}/>
        </div>
      </footer>
    </ThemeProvider>
  );
}

export default App
