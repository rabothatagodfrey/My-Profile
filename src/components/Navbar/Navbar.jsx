import React, { useState, useEffect } from "react";
import { FaBars, FaTimes, FaSun, FaMoon, FaTerminal } from "react-icons/fa";
import { useTheme } from "../../context/ThemeContext";
import "./Navbar.css";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { isDarkMode, toggleTheme } = useTheme();

  const navItems = [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "skills", label: "Skills" },
    { id: "projects", label: "Projects" },
    { id: "contact", label: "Contact" },
  ];

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setIsOpen(false);
  };

  return (
    <nav className={`navbar ${scrolled ? "scrolled" : ""}`}>
      <div className="navbar-container">
        {/* Logo */}
        <div className="navbar-logo" onClick={() => scrollToSection("home")}>
          <div className="logo-icon">
            <FaTerminal />
          </div>
          <span className="logo-text">
            <span className="logo-bracket">{"<"}</span>
            Dev
            <span className="logo-slash">/</span>
            <span className="logo-bracket">{">"}</span>
          </span>
        </div>

        {/* Desktop Menu */}
        <ul className="navbar-menu">
          {navItems.map((item) => (
            <li key={item.id}>
              <button
                className="nav-link"
                onClick={() => scrollToSection(item.id)}
              >
                {item.label}
              </button>
            </li>
          ))}
        </ul>

        {/* Right Side - Theme Toggle & Status */}
        <div className="navbar-right">
          {/* Theme Toggle */}
          <button
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label="Toggle theme"
          >
            <div className={`toggle-track ${isDarkMode ? "dark" : "light"}`}>
              <div className="toggle-thumb">
                {isDarkMode ? <FaMoon /> : <FaSun />}
              </div>
            </div>
          </button>

          {/* Status Badge */}
          <div className="status-badge">
            <span className="status-dot"></span>
            <span className="status-text">Available</span>
          </div>
        </div>

        {/* Mobile Toggle */}
        <button className="navbar-toggle" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`mobile-menu ${isOpen ? "open" : ""}`}>
        {navItems.map((item) => (
          <button
            key={item.id}
            className="mobile-nav-link"
            onClick={() => scrollToSection(item.id)}
          >
            {item.label}
          </button>
        ))}
        <button className="mobile-theme-toggle" onClick={toggleTheme}>
          {isDarkMode ? (
            <>
              <FaSun /> Light Mode
            </>
          ) : (
            <>
              <FaMoon /> Dark Mode
            </>
          )}
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
