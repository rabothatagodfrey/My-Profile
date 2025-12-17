import React from "react";
import { motion } from "framer-motion";
import "./Background.css";

const RetroGrid = () => {
  return (
    <div className="retro-grid-container">
      {/* Perspective Grid */}
      <div className="perspective-grid">
        <div className="grid-plane"></div>
      </div>

      {/* Floating Pixels/Particles */}
      <div className="floating-pixels">
        {[...Array(50)].map((_, i) => (
          <motion.div
            key={i}
            className="pixel"
            initial={{
              x: Math.random() * window.innerWidth,
              y: Math.random() * window.innerHeight,
              opacity: Math.random() * 0.5 + 0.2,
            }}
            animate={{
              y: [null, Math.random() * -100 - 50],
              opacity: [null, 0],
            }}
            transition={{
              duration: Math.random() * 3 + 2,
              repeat: Infinity,
              repeatType: "loop",
              delay: Math.random() * 2,
            }}
            style={{
              width: `${Math.random() * 4 + 2}px`,
              height: `${Math.random() * 4 + 2}px`,
              backgroundColor: ["#00ff41", "#00ffff", "#ff00ff", "#ffff00"][
                Math.floor(Math.random() * 4)
              ],
            }}
          />
        ))}
      </div>

      {/* Retro Sun */}
      <div className="retro-sun">
        <div className="sun-body"></div>
        <div className="sun-lines">
          {[...Array(8)].map((_, i) => (
            <div
              key={i}
              className="sun-line"
              style={{ top: `${50 + i * 10}%` }}
            ></div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default RetroGrid;
