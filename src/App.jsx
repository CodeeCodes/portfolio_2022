import React from "react";
import About from "./components/about";
import Contact from "./components/contact";
import Hero from "./components/hero";
import Projects from "./components/projects";

export default function App() {
  return (
    <>
      <Hero />
      <main>
        <Projects />
        <About />
      </main>
      <Contact />
    </>
  );
}
