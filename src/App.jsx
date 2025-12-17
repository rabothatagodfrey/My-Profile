import React, { useEffect, useState } from "react";
import { useTheme } from "./context/ThemeContext";
import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import About from "./components/About/About";
import Skills from "./components/Skills/Skills";
import Projects from "./components/Projects/Projects";
import Contact from "./components/Contact/Contact";
import ParticleBackground from "./components/Background/ParticleBackground";
import RetroGameBackground from "./components/Background/RetroGameBackground";
import "./App.css";

// ASCII Art Loading Screen
const LoadingScreen = () => (
  <div className="loading-screen">
    <div className="loading-content">
      {/* ASCII Art Logo */}
      <pre className="loading-ascii">
        {`
    ██████╗ ███████╗██╗   ██╗
    ██╔══██╗██╔════╝██║   ██║
    ██║  ██║█████╗  ██║   ██║
    ██║  ██║██╔══╝  ╚██╗ ██╔╝
    ██████╔╝███████╗ ╚████╔╝ 
    ╚═════╝ ╚══════╝  ╚═══╝  
`}
      </pre>

      {/* Loading Bar */}
      <div className="loading-bar-container">
        <div className="loading-bar">
          <div className="loading-bar-fill"></div>
        </div>
        <span className="loading-percentage">Loading...</span>
      </div>

      {/* Loading Text */}
      <p className="loading-text">Initializing system...</p>
    </div>
  </div>
);

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const { isDarkMode } = useTheme();

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 2500);
    return () => clearTimeout(timer);
  }, []);

  if (isLoading) return <LoadingScreen />;

  return (
    <div className={`app ${isDarkMode ? "dark" : "light"}`}>
      <ParticleBackground />
      <RetroGameBackground /> {/* Add retro game background */}
      <Navbar />
      <main>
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
