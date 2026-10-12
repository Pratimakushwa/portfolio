


import React from "react";

import Navbar from "./component/Navbar";
import Home from "./component/Home";
import Projects from "./component/Projects";
import About from "./component/About";
import TechStack from "./component/TechStack";
import Experience from "./component/Experience";
import Contact from "./component/Contact";
function App() {
  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#222222]">
      {/* Navbar */}
      <Navbar />

      {/* Home */}
      <Home />
      <About />
      <TechStack />
      <Experience />
    

      {/* Existing Projects */}
      <section id="projects">
        <Projects />
        <Contact />
      </section>
    </div>
  );
}

export default App;