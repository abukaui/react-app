import React, { useEffect, useState } from "react";
import ThemeToggle from "./ThemeToggle.jsx";

const sections = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className="sticky top-0 z-50 backdrop-blur supports-[backdrop-filter]:bg-white/60 dark:supports-[backdrop-filter]:bg-slate-900/60 border-b border-slate-200/60 dark:border-slate-800">
      <nav className="container mx-auto px-4 py-3 flex items-center justify-between">
        <a href="#home" className="font-semibold text-lg">Abush Mengistu</a>
        <button aria-label="Toggle menu" className="md:hidden p-2 rounded hover:bg-slate-100 dark:hover:bg-slate-800" onClick={() => setOpen(!open)}>
          <span className="i-mdi-menu">☰</span>
        </button>
        <div className="hidden md:flex items-center gap-6">
          <ul className="flex gap-6">
            {sections.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className="hover:text-primary">{s.label}</a>
              </li>
            ))}
          </ul>
          <ThemeToggle />
        </div>
      </nav>
      {open && (
        <div className="md:hidden border-t border-slate-200/60 dark:border-slate-800">
          <ul className="container mx-auto px-4 py-3 grid gap-3">
            {sections.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className="block py-2" onClick={() => setOpen(false)}>
                  {s.label}
                </a>
              </li>
            ))}
            <li>
              <ThemeToggle />
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
