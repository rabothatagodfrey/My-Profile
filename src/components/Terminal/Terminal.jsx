import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import "./Terminal.css";

const Terminal = ({ commands, autoType = true, typingSpeed = 50 }) => {
  const [displayedLines, setDisplayedLines] = useState([]);
  const [currentLineIndex, setCurrentLineIndex] = useState(0);
  const [currentCharIndex, setCurrentCharIndex] = useState(0);
  const [isTyping, setIsTyping] = useState(true);

  const defaultCommands = [
    { type: "input", text: "whoami", prompt: "┌──(root㉿kali)-[~]\n└─$ " },
    { type: "output", text: "Software Developer & Cloud Engineer" },
    {
      type: "input",
      text: "cat skills.txt",
      prompt: "┌──(root㉿kali)-[~]\n└─$ ",
    },
    {
      type: "output",
      text: "→ React.js / Node.js / Python\n→ AWS / Azure / GCP\n→ Docker / Kubernetes\n→ Linux / DevOps / CI/CD",
    },
    {
      type: "input",
      text: "ls -la projects/",
      prompt: "┌──(root㉿kali)-[~]\n└─$ ",
    },
    {
      type: "output",
      text: "drwxr-xr-x  cloud-infrastructure\ndrwxr-xr-x  web-applications\ndrwxr-xr-x  automation-scripts\ndrwxr-xr-x  open-source-contrib",
    },
    {
      type: "input",
      text: "./start_portfolio.sh",
      prompt: "┌──(root㉿kali)-[~]\n└─$ ",
    },
    {
      type: "output",
      text: "[✓] Loading awesome portfolio...\n[✓] Initializing retro vibes...\n[✓] Welcome to my digital realm!",
    },
  ];

  const commandList = commands || defaultCommands;

  useEffect(() => {
    if (!autoType) {
      setDisplayedLines(commandList);
      return;
    }

    if (currentLineIndex >= commandList.length) {
      setIsTyping(false);
      return;
    }

    const currentCommand = commandList[currentLineIndex];
    const fullText =
      currentCommand.type === "input"
        ? currentCommand.text
        : currentCommand.text;

    if (currentCharIndex < fullText.length) {
      const timeout = setTimeout(
        () => {
          setDisplayedLines((prev) => {
            const newLines = [...prev];
            if (newLines.length <= currentLineIndex) {
              newLines.push({ ...currentCommand, text: "" });
            }
            newLines[currentLineIndex] = {
              ...currentCommand,
              text: fullText.substring(0, currentCharIndex + 1),
            };
            return newLines;
          });
          setCurrentCharIndex((prev) => prev + 1);
        },
        currentCommand.type === "input" ? typingSpeed : typingSpeed / 3
      );

      return () => clearTimeout(timeout);
    } else {
      const timeout = setTimeout(() => {
        setCurrentLineIndex((prev) => prev + 1);
        setCurrentCharIndex(0);
      }, 500);

      return () => clearTimeout(timeout);
    }
  }, [currentLineIndex, currentCharIndex, autoType, commandList, typingSpeed]);

  return (
    <motion.div
      className="terminal"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Terminal Header */}
      <div className="terminal-header">
        <div className="terminal-buttons">
          <span className="terminal-btn close"></span>
          <span className="terminal-btn minimize"></span>
          <span className="terminal-btn maximize"></span>
        </div>
        <div className="terminal-title">
          <span className="terminal-icon">🐧</span>
          root@portfolio: ~
        </div>
        <div className="terminal-tabs">
          <span className="tab active">bash</span>
        </div>
      </div>

      {/* Terminal Body */}
      <div className="terminal-body">
        {/* System Info Header */}
        <div className="system-info">
          <pre>{`
  ██████╗ ███████╗██╗   ██╗
  ██╔══██╗██╔════╝██║   ██║
  ██║  ██║█████╗  ██║   ██║
  ██║  ██║██╔══╝  ╚██╗ ██╔╝
  ██████╔╝███████╗ ╚████╔╝ 
  ╚═════╝ ╚══════╝  ╚═══╝  
          `}</pre>
          <div className="system-details">
            <p>
              <span className="label">OS:</span> Linux Portfolio 5.0
            </p>
            <p>
              <span className="label">Host:</span> Developer Machine
            </p>
            <p>
              <span className="label">Kernel:</span> React 18.x
            </p>
            <p>
              <span className="label">Shell:</span> bash 5.1.8
            </p>
            <p>
              <span className="label">Terminal:</span> portfolio-term
            </p>
          </div>
        </div>

        {/* Command Lines */}
        <div className="terminal-content">
          {displayedLines.map((line, index) => (
            <div key={index} className="terminal-line">
              {line.type === "input" ? (
                <>
                  <span className="prompt">{line.prompt}</span>
                  <span className="command">{line.text}</span>
                  {index === currentLineIndex && isTyping && (
                    <span className="cursor">█</span>
                  )}
                </>
              ) : (
                <span className="output">{line.text}</span>
              )}
            </div>
          ))}
          {!isTyping && (
            <div className="terminal-line">
              <span className="prompt">┌──(root㉿kali)-[~]{"\n"}└─$ </span>
              <span className="cursor blink">█</span>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default Terminal;
