import React from "react";
import {
  FaGithub,
  FaLinkedin,
  FaTwitter,
  FaDownload,
  FaArrowRight,
  FaMapMarkerAlt,
  FaAws,
  FaEnvelope,
  FaWhatsapp,
} from "react-icons/fa";
import { SiAmazon } from "react-icons/si";
import TypeWriter from "../TypeWriter/TypeWriter";
import "./Hero.css";

const Hero = () => {
  // Roles for typing animation
  const roles = [
    "Software Development Engineer",
    "Cloud Engineer",
    "AWS Specialist",
    "Distributed Systems Engineer",
    "Full Stack Developer",
  ];

  // Tech stack icons for display
  const techStack = [
    { name: "Java", icon: "☕" },
    { name: "C++", icon: "⚡" },
    { name: "Python", icon: "🐍" },
    { name: "AWS", icon: "☁️" },
  ];

  return (
    <section id="home" className="hero">
      <div className="hero-container">
        {/* Main Glass Card */}
        <div className="hero-card glass-card">
          <div className="hero-card-content">
            {/* ==========================================
                LEFT SIDE - Profile Section
                ========================================== */}
            <div className="hero-profile">
              {/* Profile Image */}
              <div className="profile-image-container">
                <div className="profile-image-wrapper">
                  {/* 
                    Replace with your profile picture:
                    Option 1: URL - src="https://your-image-url.com/photo.jpg"
                    Option 2: Local - src="/images/profile.jpg" (put image in public/images/)
                    Option 3: Import - import profileImg from '../../assets/profile.jpg'
                  */}
                  <img
                    src="https://via.placeholder.com/200x200/1a1a2e/00ff41?text=YOUR+PHOTO"
                    alt="Profile"
                    className="profile-image"
                  />
                  {/* Online Status Indicator */}
                  <div className="profile-status">
                    <span className="status-indicator"></span>
                  </div>
                </div>
                {/* Animated Rings */}
                <div className="profile-ring"></div>
                <div className="profile-ring ring-2"></div>
              </div>

              {/* Company Badge */}
              <div className="company-badge">
                <SiAmazon className="company-icon" />
                <span>Amazon Web Services</span>
              </div>

              {/* Social Links */}
              <div className="profile-socials">
                <a
                  href="https://github.com/yourusername"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-btn"
                  aria-label="GitHub"
                >
                  <FaGithub />
                </a>
                <a
                  href="https://linkedin.com/in/yourusername"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-btn"
                  aria-label="LinkedIn"
                >
                  <FaLinkedin />
                </a>
                <a
                  href="https://wa.me/0711872695"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-btn"
                  aria-label="WhatsApp"
                >
                  <FaWhatsapp />
                </a>
                <a
                  href="mailto:your.email@example.com"
                  className="social-btn"
                  aria-label="Email"
                >
                  <FaEnvelope />
                </a>
              </div>

              {/* Tech Stack */}
              <div className="tech-stack">
                {techStack.map((tech, index) => (
                  <span key={index} className="tech-item" title={tech.name}>
                    {tech.icon}
                  </span>
                ))}
              </div>
            </div>

            {/* ==========================================
                RIGHT SIDE - Content Section
                ========================================== */}
            <div className="hero-content">
              {/* Availability Badge */}
              <div className="hero-badge">
                <span className="badge-dot"></span>
                <span>SDE @ Amazon EC2 Core Platform</span>
              </div>

              {/* Greeting */}
              <div className="hero-intro">
                <span className="intro-greeting">Hello, I'm</span>
              </div>

              {/* Name - UPDATE WITH YOUR NAME */}
              <h1 className="hero-name">
                <span className="name-first">Godfrey</span>
                <span className="name-last">Rabothata</span>
              </h1>

              {/* Animated Role */}
              <div className="hero-role">
                <span className="role-prefix">I'm a </span>
                <TypeWriter
                  texts={roles}
                  speed={80}
                  deleteSpeed={50}
                  pauseTime={2000}
                  className="role-text"
                />
              </div>

              {/* Description */}
              <p className="hero-description">
                Software Development Engineer at{" "}
                <span className="highlight">Amazon Web Services</span>, building
                core infrastructure for{" "}
                <span className="highlight">Amazon EC2</span> — the backbone of
                cloud computing serving millions of customers worldwide.
                Passionate about distributed systems, serverless architectures,
                and solving complex engineering challenges at scale.
              </p>

              {/* Location */}
              <div className="hero-location">
                <FaMapMarkerAlt />
                <span>South Africa, Cape Town</span> {/* LOCATION */}
              </div>

              {/* CTA Buttons */}
              <div className="hero-buttons">
                <a href="#contact" className="btn btn-primary">
                  <span>Let's Connect</span>
                  <FaArrowRight />
                </a>
                <a href="/resume.pdf" className="btn btn-secondary">
                  <FaDownload />
                  <span>Resume</span>
                </a>
              </div>

              {/* Stats */}
              <div className="hero-stats">
                <div className="stat-item">
                  <span className="stat-number">
                    <FaAws className="stat-icon" />
                  </span>
                  <span className="stat-label">EC2 Team</span>
                </div>
                <div className="stat-divider"></div>
                <div className="stat-item">
                  <span className="stat-number">5+</span>
                  <span className="stat-label">Years Exp.</span>
                </div>
                <div className="stat-divider"></div>
                <div className="stat-item">
                  <span className="stat-number">50+</span>
                  <span className="stat-label">Projects</span>
                </div>
                <div className="stat-divider"></div>
                <div className="stat-item">
                  <span className="stat-number">∞</span>
                  <span className="stat-label">Coffee</span>
                </div>
              </div>
            </div>
          </div>

          {/* Decorative Gradient Blobs */}
          <div className="hero-decoration dec-1"></div>
          <div className="hero-decoration dec-2"></div>
          <div className="hero-decoration dec-3"></div>
        </div>

        {/* Scroll Indicator */}
        <div className="scroll-indicator">
          <div className="scroll-mouse">
            <div className="scroll-wheel"></div>
          </div>
          <span className="scroll-text">Scroll to explore</span>
        </div>
      </div>
    </section>
  );
};

export default Hero;
