import React from "react";
import "./index.css";

import AboutMe from "./components/AboutMe";
import Education from "./components/Education";
import Experience from "./components/Experience";
import Skills from "./components/Skills";
import Contact from "./components/Contact";

function App() {
  return (
    <div className="bg-gray-50 text-gray-900 font-sans">
<header className="text-center py-10 bg-gradient-to-r from-blue-500 to-indigo-600 text-white">
  <h1 className="text-4xl font-bold">Vinz Yver S. Estayo</h1>
  <p className="text-lg mt-2 opacity-90">
    Frontend Developer Portfolio
  </p>
</header>

      <main className="max-w-5xl mx-auto p-6">
        <AboutMe />
        <Education />
        <Experience />
        <Skills />
        <Contact />
      </main>
    </div>
  );
}

export default App;