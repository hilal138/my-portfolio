import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import About from "./components/About";
import Skills from "./components/Skills";
import Services from "./components/Services";
import Projects from "./components/Projects";
import Education from "./components/Education";
import ContactMe from "./components/ContactMe";
import Fotter from "./components/Fotter";
import Welcome from "./components/Welcome";

function App() {
  const [darkMode, setDarkMode] = useState(true);
  const [showWelcome, setShowWelcome] = useState(true);

  useEffect(() => {
    const root = window.document.documentElement;
    if (darkMode) {
      root.classList.remove("light");
    } else {
      root.classList.add("light");
    }
  }, [darkMode]);

  return (
    <div className={`selection:bg-[#c08457] selection:text-black transition-colors duration-500 ${showWelcome ? "overflow-hidden h-screen bg-[#0a0a0a]" : "bg-[var(--color-main-bg)]"}`}>
      {showWelcome ? (
        <Welcome onFinish={() => setShowWelcome(false)} />
      ) : (
        <div className="animate-fadeIn">
          <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />
          <main>
            <Home />
            <About />
            <Skills />
            <Services />
            <Projects />
            <Education />
            <ContactMe />
          </main>
          <Fotter />
        </div>
      )}
    </div>
  );
}

export default App;