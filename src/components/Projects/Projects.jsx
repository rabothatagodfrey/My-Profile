import React from "react";
import {
  FaGithub,
  FaExternalLinkAlt,
  FaStar,
  FaCodeBranch,
} from "react-icons/fa";
import "./Projects.css";

const Projects = () => {
  const projects = [
    {
      title: "Cloud Infrastructure Automation",
      description:
        "Terraform-based infrastructure as code for multi-cloud deployment with automated CI/CD pipelines.",
      tags: ["Terraform", "AWS", "Docker", "CI/CD"],
      github: "https://github.com",
      live: "https://example.com",
      stars: 128,
      forks: 45,
      difficulty: "LEGENDARY",
    },
    {
      title: "Kubernetes Cluster Manager",
      description:
        "Web-based dashboard for managing Kubernetes clusters with real-time monitoring.",
      tags: ["React", "Node.js", "Kubernetes", "Prometheus"],
      github: "https://github.com",
      live: "https://example.com",
      stars: 256,
      forks: 89,
      difficulty: "EPIC",
    },
    {
      title: "Real-time Chat Application",
      description:
        "Scalable real-time messaging platform with end-to-end encryption.",
      tags: ["React", "Socket.io", "MongoDB", "Redis"],
      github: "https://github.com",
      stars: 189,
      forks: 67,
      difficulty: "RARE",
    },
    {
      title: "DevOps Pipeline Generator",
      description:
        "CLI tool that generates customized CI/CD pipelines for various platforms.",
      tags: ["Python", "Docker", "GitHub Actions"],
      github: "https://github.com",
      stars: 342,
      forks: 123,
      difficulty: "EPIC",
    },
  ];

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case "LEGENDARY":
        return "#ff0080";
      case "EPIC":
        return "#a855f7";
      case "RARE":
        return "#00ffff";
      default:
        return "#00ff41";
    }
  };

  return (
    <section id="projects" className="projects">
      <div className="section-header">
        <div className="section-tag">
          <span className="tag-number">03.</span>
          <span className="tag-text">~/projects</span>
          <span className="tag-line"></span>
        </div>
        <h2 className="section-title">
          <span className="title-bracket">{"<"}</span>
          QUEST LOG
          <span className="title-bracket">{"/>"}</span>
        </h2>
      </div>

      <div className="projects-grid">
        {projects.map((project, index) => (
          <div
            key={project.title}
            className="project-card"
            style={{ "--delay": `${index * 0.15}s` }}
          >
            <div className="card-header">
              <span
                className="difficulty-badge"
                style={{
                  color: getDifficultyColor(project.difficulty),
                  borderColor: getDifficultyColor(project.difficulty),
                }}
              >
                {project.difficulty}
              </span>
              <div className="card-links">
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <FaGithub />
                  </a>
                )}
                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <FaExternalLinkAlt />
                  </a>
                )}
              </div>
            </div>

            <h3 className="card-title">{project.title}</h3>
            <p className="card-description">{project.description}</p>

            <div className="card-tags">
              {project.tags.map((tag) => (
                <span key={tag} className="tag">
                  {tag}
                </span>
              ))}
            </div>

            <div className="card-stats">
              <span>
                <FaStar /> {project.stars}
              </span>
              <span>
                <FaCodeBranch /> {project.forks}
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="more-projects">
        <a
          href="https://github.com/yourusername"
          target="_blank"
          rel="noopener noreferrer"
          className="more-link"
        >
          VIEW ALL PROJECTS ON GITHUB
          <FaGithub />
        </a>
      </div>
    </section>
  );
};

export default Projects;
