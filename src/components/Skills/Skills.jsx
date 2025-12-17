import React from "react";
import {
  FaReact,
  FaNodeJs,
  FaPython,
  FaAws,
  FaDocker,
  FaLinux,
  FaGitAlt,
  FaJs,
  FaHtml5,
  FaCss3Alt,
  FaDatabase,
  FaCloud,
} from "react-icons/fa";
import "./Skills.css";

const Skills = () => {
  const skills = [
    { name: "React.js", icon: <FaReact />, level: 95, color: "#61DAFB" },
    { name: "JavaScript", icon: <FaJs />, level: 95, color: "#F7DF1E" },
    { name: "Node.js", icon: <FaNodeJs />, level: 90, color: "#339933" },
    { name: "Python", icon: <FaPython />, level: 85, color: "#3776AB" },
    { name: "HTML5", icon: <FaHtml5 />, level: 98, color: "#E34F26" },
    { name: "CSS3", icon: <FaCss3Alt />, level: 95, color: "#1572B6" },
    { name: "AWS", icon: <FaAws />, level: 88, color: "#FF9900" },
    { name: "Azure", icon: <FaCloud />, level: 82, color: "#0078D4" },
    { name: "Docker", icon: <FaDocker />, level: 90, color: "#2496ED" },
    { name: "Linux", icon: <FaLinux />, level: 95, color: "#FCC624" },
    { name: "Git", icon: <FaGitAlt />, level: 95, color: "#F05032" },
    { name: "Databases", icon: <FaDatabase />, level: 85, color: "#4169E1" },
  ];

  const getRank = (level) => {
    if (level >= 95) return { rank: "S", color: "#ff0080" };
    if (level >= 85) return { rank: "A", color: "#00ff41" };
    if (level >= 75) return { rank: "B", color: "#00ffff" };
    return { rank: "C", color: "#ffff00" };
  };

  return (
    <section id="skills" className="skills">
      <div className="section-header">
        <div className="section-tag">
          <span className="tag-number">02.</span>
          <span className="tag-text">~/skills</span>
          <span className="tag-line"></span>
        </div>
        <h2 className="section-title">
          <span className="title-bracket">{"["}</span>
          SKILL TREE
          <span className="title-bracket">{"]"}</span>
        </h2>
      </div>

      <div className="skills-grid">
        {skills.map((skill, index) => {
          const rankInfo = getRank(skill.level);
          return (
            <div
              key={skill.name}
              className="skill-card"
              style={{
                "--skill-color": skill.color,
                "--delay": `${index * 0.1}s`,
              }}
            >
              <span
                className="skill-rank"
                style={{ color: rankInfo.color, borderColor: rankInfo.color }}
              >
                {rankInfo.rank}
              </span>
              <div className="skill-icon">{skill.icon}</div>
              <h3 className="skill-name">{skill.name}</h3>
              <div className="skill-bar">
                <div
                  className="skill-fill"
                  style={{ width: `${skill.level}%` }}
                ></div>
              </div>
              <span className="skill-level">{skill.level}/100</span>
            </div>
          );
        })}
      </div>

      <div className="skills-legend">
        <span className="legend-title">RANKS:</span>
        <span className="legend-item">
          <span style={{ color: "#ff0080" }}>S</span> Master (95+)
        </span>
        <span className="legend-item">
          <span style={{ color: "#00ff41" }}>A</span> Expert (85+)
        </span>
        <span className="legend-item">
          <span style={{ color: "#00ffff" }}>B</span> Advanced (75+)
        </span>
        <span className="legend-item">
          <span style={{ color: "#ffff00" }}>C</span> Intermediate
        </span>
      </div>
    </section>
  );
};

export default Skills;
