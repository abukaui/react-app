import React from "react";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section id="home" className="py-20 grid md:grid-cols-2 gap-10 items-center">
      <div>
        <h1 className="text-4xl md:text-5xl font-bold leading-tight">
          Hi, I’m <span className="text-primary">Abush Mengistu</span>
        </h1>
        <p className="mt-4 text-lg text-slate-600 dark:text-slate-300">
          I’m a 3rd-year Software Engineering student and a full‑stack developer who loves JavaScript and Python.
        </p>
        <div className="mt-6 flex gap-3">
          <a href="#projects" className="inline-block bg-primary text-white px-5 py-2 rounded-md">View Projects</a>
          <a href="#contact" className="inline-block border border-slate-300 dark:border-slate-700 px-5 py-2 rounded-md">Contact Me</a>
        </div>
      </div>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="justify-self-center"
      >
        <div className="size-40 md:size-56 rounded-full bg-gradient-to-tr from-primary/20 to-primary/60 grid place-items-center">
          <span className="text-5xl">👨‍💻</span>
        </div>
      </motion.div>
    </section>
  );
}
