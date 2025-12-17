import React from "react";
import { FaCode, FaCloud, FaServer, FaTerminal } from "react-icons/fa";
import "./About.css";

const About = () => {
  const services = [
    {
      icon: <FaCode />,
      title: "Web Development",
      desc: "Building responsive, scalable web applications.",
    },
    {
      icon: <FaCloud />,
      title: "Cloud Architecture",
      desc: "Designing cloud-native solutions on AWS, Azure, GCP.",
    },
    {
      icon: <FaServer />,
      title: "DevOps & CI/CD",
      desc: "Automating deployments and infrastructure.",
    },
    {
      icon: <FaTerminal />,
      title: "System Admin",
      desc: "Linux server management and optimization.",
    },
  ];

  return (
    <section id="about" className="about">
      <div className="section-header">
        <div className="section-tag">
          <span className="tag-number">01.</span>
          <span className="tag-text">~/about</span>
          <span className="tag-line"></span>
        </div>
        <h2 className="section-title">
          <span className="title-bracket">{"{"}</span>
          WHO AM I<span className="title-bracket">{"}"}</span>
        </h2>
      </div>

      <div className="about-container">
        <div className="about-content">
          <div className="terminal-box">
            <div className="terminal-header">
              <span className="dot red"></span>
              <span className="dot yellow"></span>
              <span className="dot green"></span>
              <span className="terminal-title">about.sh</span>
            </div>
            <div className="terminal-body">
              <p className="line">
                <span className="prompt">$</span> cat about.txt
              </p>
              <p className="output">
                Hi! I'm a passionate{" "}
                <span className="highlight">Software Developer</span> and
                <span className="highlight"> Cloud Engineer</span> with
                expertise in building scalable applications and cloud
                infrastructure.
              </p>
              <p className="line">
                <span className="prompt">$</span> echo $PASSIONS
              </p>
              <p className="output">
                → Coding | Cloud | Gaming | Linux | Open Source
              </p>
              <p className="line">
                <span className="prompt">$</span> echo $STATUS
              </p>
              <p className="output success">
                → Available for new opportunities! 🚀
              </p>
            </div>
          </div>

          <div className="stats-grid">
            <div className="stat-card">
              <span className="stat-number">5+</span>
              <span className="stat-label">Years Exp</span>
            </div>
            <div className="stat-card">
              <span className="stat-number">50+</span>
              <span className="stat-label">Projects</span>
            </div>
            <div className="stat-card">
              <span className="stat-number">99%</span>
              <span className="stat-label">Uptime</span>
            </div>
            <div className="stat-card">
              <span className="stat-number">∞</span>
              <span className="stat-label">Coffee</span>
            </div>
          </div>
        </div>

        <div className="services-grid">
          <h3 className="services-title">
            <span className="prompt-symbol">$</span> WHAT I DO
          </h3>
          {services.map((service, index) => (
            <div key={index} className="service-card">
              <div className="service-icon">{service.icon}</div>
              <div className="service-content">
                <h4>{service.title}</h4>
                <p>{service.desc}</p>
              </div>
              <span className="arrow">→</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
