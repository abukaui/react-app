import React from "react";

const skills = {
  "Languages": ["JavaScript", "TypeScript", "Python"],
  "Frontend": ["React", "Vite", "Tailwind CSS"],
  "Backend": ["Node.js", "Express"],
  "Databases": ["PostgreSQL", "MongoDB"],
  "Tools": ["Git", "GitHub", "Vercel", "Docker (basics)"]
};

export default function Skills() {
  return (
    <section id="skills" className="py-20 border-t border-slate-200/60 dark:border-slate-800">
      <h2 className="text-2xl font-semibold">Skills</h2>
      <div className="mt-6 grid sm:grid-cols-2 md:grid-cols-3 gap-6">
        {Object.entries(skills).map(([group, items]) => (
          <div key={group} className="rounded-lg border border-slate-200 dark:border-slate-800 p-4">
            <h3 className="font-medium">{group}</h3>
            <ul className="mt-2 grid gap-1 text-slate-600 dark:text-slate-300">
              {items.map((s) => (
                <li key={s}>• {s}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
