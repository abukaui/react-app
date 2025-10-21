import React from "react";
import { motion } from "framer-motion";

export default function About() {
  return (
    <motion.section
      id="about"
      className="py-20 border-t border-slate-200/60 dark:border-slate-800"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
    >
      <h2 className="text-2xl font-semibold">About</h2>
      <p className="mt-4 max-w-3xl text-slate-600 dark:text-slate-300">
        I’m Abush Mengistu, a 3rd‑year Software Engineering student and full‑stack developer. I love building beautiful, responsive UIs with React and solving backend problems with Node.js and Python.
      </p>
    </motion.section>
  );
}
