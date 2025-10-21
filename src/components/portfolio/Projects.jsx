import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const initialProjects = [
  {
    title: "TaskMate",
    description: "A task manager with drag-and-drop and offline support.",
    tech: ["React", "TypeScript", "Tailwind"],
    link: "#",
  },
  {
    title: "API Explorer",
    description: "Visual API client with saved collections and auth flows.",
    tech: ["React", "Node", "Express"],
    link: "#",
  },
  {
    title: "Quiz Master",
    description: "Interactive quiz app with results sharing.",
    tech: ["React", "Framer Motion"],
    link: "#",
  },
];

export default function Projects() {
  const [active, setActive] = useState(null);

  return (
    <section id="projects" className="py-20 border-t border-slate-200/60 dark:border-slate-800">
      <h2 className="text-2xl font-semibold">Projects</h2>
      <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {initialProjects.map((p, idx) => (
          <motion.button
            key={p.title}
            onClick={() => setActive(p)}
            className="text-left rounded-lg border border-slate-200 dark:border-slate-800 p-4 hover:shadow-md focus:shadow-md focus:outline-none"
            whileHover={{ y: -2 }}
          >
            <div className="flex items-center justify-between">
              <h3 className="font-medium">{p.title}</h3>
              <span className="text-xs rounded bg-primary/10 text-primary px-2 py-0.5">{idx + 1}</span>
            </div>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{p.description}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {p.tech.map((t) => (
                <span key={t} className="text-xs border border-slate-200 dark:border-slate-800 rounded px-2 py-0.5">{t}</span>
              ))}
            </div>
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/60 grid place-items-center p-4"
            onClick={() => setActive(null)}
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ type: "spring", stiffness: 260, damping: 20 }}
              className="max-w-lg w-full rounded-lg bg-white dark:bg-slate-900 p-6"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-xl font-semibold">{active.title}</h3>
                  <p className="mt-2 text-slate-600 dark:text-slate-300">{active.description}</p>
                </div>
                <button onClick={() => setActive(null)} className="text-slate-500 hover:text-slate-900">✕</button>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {active.tech.map((t) => (
                  <span key={t} className="text-xs border border-slate-200 dark:border-slate-800 rounded px-2 py-0.5">{t}</span>
                ))}
              </div>
              <div className="mt-6">
                <a href={active.link} className="inline-block bg-primary text-white px-4 py-2 rounded-md" target="_blank" rel="noreferrer">Open project</a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
