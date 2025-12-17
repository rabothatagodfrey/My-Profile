import React, { useState, useEffect } from "react";
import { useTheme } from "../../context/ThemeContext";
import "./RetroGameBackground.css";

const RetroGameBackground = () => {
  const { isDarkMode } = useTheme();
  const [characters, setCharacters] = useState([]);
  const [bullets, setBullets] = useState([]);
  const [explosions, setExplosions] = useState([]);

  // Character types
  const characterTypes = [
    { type: "soldier", emoji: "🔫", speed: 15, size: 30 },
    { type: "mario", emoji: "🏃", speed: 12, size: 28 },
    { type: "enemy", emoji: "👾", speed: 8, size: 26 },
    { type: "tank", emoji: "🎮", speed: 6, size: 35 },
  ];

  // Spawn characters periodically
  useEffect(() => {
    const spawnCharacter = () => {
      const charType =
        characterTypes[Math.floor(Math.random() * characterTypes.length)];
      const direction = Math.random() > 0.5 ? "left" : "right";
      const id = Date.now() + Math.random();

      const newCharacter = {
        id,
        ...charType,
        direction,
        y: Math.random() * 70 + 15, // 15% to 85% from top
        x: direction === "right" ? -10 : 110,
        shooting: charType.type === "soldier" || charType.type === "tank",
      };

      setCharacters((prev) => [...prev, newCharacter]);

      // Remove character after animation
      setTimeout(() => {
        setCharacters((prev) => prev.filter((c) => c.id !== id));
      }, charType.speed * 1000);
    };

    // Spawn a character every 4-8 seconds
    const interval = setInterval(() => {
      if (Math.random() > 0.3) {
        // 70% chance to spawn
        spawnCharacter();
      }
    }, 4000 + Math.random() * 4000);

    // Initial spawn
    setTimeout(spawnCharacter, 2000);

    return () => clearInterval(interval);
  }, []);

  // Handle shooting
  useEffect(() => {
    const shootInterval = setInterval(() => {
      const shootingChars = characters.filter((c) => c.shooting);
      if (shootingChars.length > 0 && Math.random() > 0.5) {
        const shooter =
          shootingChars[Math.floor(Math.random() * shootingChars.length)];
        const bulletId = Date.now() + Math.random();

        const bullet = {
          id: bulletId,
          x: shooter.direction === "right" ? 20 : 80,
          y: shooter.y,
          direction: shooter.direction,
        };

        setBullets((prev) => [...prev, bullet]);

        // Remove bullet after animation
        setTimeout(() => {
          setBullets((prev) => prev.filter((b) => b.id !== bulletId));

          // Create explosion
          if (Math.random() > 0.5) {
            const explosionId = Date.now() + Math.random();
            setExplosions((prev) => [
              ...prev,
              {
                id: explosionId,
                x:
                  shooter.direction === "right"
                    ? 70 + Math.random() * 20
                    : 10 + Math.random() * 20,
                y: shooter.y + (Math.random() * 10 - 5),
              },
            ]);

            setTimeout(() => {
              setExplosions((prev) => prev.filter((e) => e.id !== explosionId));
            }, 500);
          }
        }, 2000);
      }
    }, 3000);

    return () => clearInterval(shootInterval);
  }, [characters]);

  return (
    <div className={`retro-game-bg ${isDarkMode ? "dark" : "light"}`}>
      {/* Ground Line */}
      <div className="ground-line"></div>

      {/* Pixel Art Decorations */}
      <div className="pixel-cloud cloud-1">☁️</div>
      <div className="pixel-cloud cloud-2">☁️</div>
      <div className="pixel-cloud cloud-3">⛅</div>

      {/* Characters */}
      {characters.map((char) => (
        <div
          key={char.id}
          className={`game-character ${char.type} ${char.direction}`}
          style={{
            "--start-x": char.direction === "right" ? "-5%" : "105%",
            "--end-x": char.direction === "right" ? "105%" : "-5%",
            "--char-y": `${char.y}%`,
            "--speed": `${char.speed}s`,
            "--size": `${char.size}px`,
          }}
        >
          <span className="char-sprite">{char.emoji}</span>
          {char.shooting && <span className="muzzle-flash">💥</span>}
        </div>
      ))}

      {/* Bullets */}
      {bullets.map((bullet) => (
        <div
          key={bullet.id}
          className={`bullet ${bullet.direction}`}
          style={{
            "--bullet-y": `${bullet.y}%`,
            "--start-x": bullet.direction === "right" ? "10%" : "90%",
            "--end-x": bullet.direction === "right" ? "95%" : "5%",
          }}
        >
          •
        </div>
      ))}

      {/* Explosions */}
      {explosions.map((exp) => (
        <div
          key={exp.id}
          className="explosion"
          style={{
            "--exp-x": `${exp.x}%`,
            "--exp-y": `${exp.y}%`,
          }}
        >
          💥
        </div>
      ))}

      {/* Pixel Art Soldiers - Static Background Elements */}
      <div className="static-elements">
        <PixelSoldier
          position={{ bottom: "10%", left: "5%" }}
          direction="right"
        />
        <PixelMario
          position={{ bottom: "15%", right: "8%" }}
          direction="left"
        />
        <PixelTank position={{ bottom: "5%", left: "45%" }} />
      </div>

      {/* Coins */}
      <div className="floating-coin coin-1">🪙</div>
      <div className="floating-coin coin-2">🪙</div>
      <div className="floating-coin coin-3">⭐</div>

      {/* Question Blocks */}
      <div className="question-block block-1">❓</div>
      <div className="question-block block-2">❓</div>
    </div>
  );
};

// Pixel Art Soldier Component (CSS-based)
const PixelSoldier = ({ position, direction }) => (
  <div className={`pixel-soldier ${direction}`} style={position}>
    <div className="soldier-body">
      <div className="helmet"></div>
      <div className="head"></div>
      <div className="body"></div>
      <div className="gun"></div>
      <div className="legs">
        <div className="leg left"></div>
        <div className="leg right"></div>
      </div>
    </div>
  </div>
);

// Pixel Art Mario Component (CSS-based)
const PixelMario = ({ position, direction }) => (
  <div className={`pixel-mario ${direction}`} style={position}>
    <div className="mario-body">
      <div className="cap"></div>
      <div className="face"></div>
      <div className="mustache"></div>
      <div className="overalls"></div>
      <div className="mario-legs">
        <div className="mario-leg left"></div>
        <div className="mario-leg right"></div>
      </div>
    </div>
  </div>
);

// Pixel Tank Component
const PixelTank = ({ position }) => (
  <div className="pixel-tank" style={position}>
    <div className="tank-body">
      <div className="turret"></div>
      <div className="cannon"></div>
      <div className="hull"></div>
      <div className="tracks">
        <div className="wheel"></div>
        <div className="wheel"></div>
        <div className="wheel"></div>
      </div>
    </div>
  </div>
);

export default RetroGameBackground;
