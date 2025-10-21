import React from "react";
import Navbar from "./components/portfolio/Navbar.jsx";
import Hero from "./components/portfolio/Hero.jsx";
import About from "./components/portfolio/About.jsx";
import Skills from "./components/portfolio/Skills.jsx";
import Projects from "./components/portfolio/Projects.jsx";
import Contact from "./components/portfolio/Contact.jsx";

function App() {
  return (
    <div className="min-h-screen bg-white text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <Navbar />
      <main className="container mx-auto px-4">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>
    </div>
  );
}

export default App;
