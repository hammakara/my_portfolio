import React, { useEffect, useState, useRef } from "react";

export default function StarBackground() {
  const [stars, setStars] = useState([]);
  const [meteors, setMeteors] = useState([]);
  const meteorTimeout = useRef(null);

  useEffect(() => {
    generateStars();
    spawnMeteor(); // continuous meteor loop

    const handleResize = () => generateStars();
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      clearTimeout(meteorTimeout.current);
    };
  }, []);

  // ⭐ Create 3 layers of stars for parallax depth
  const generateStars = () => {
    const total = Math.floor((window.innerWidth * window.innerHeight) / 7000);
    const created = [];

    for (let i = 0; i < total; i++) {
      const depth = Math.random(); // 0 = far, 1 = near
      created.push({
        id: i,
        size: depth * 2 + 0.8, // Smaller = deeper
        x: Math.random() * 100,
        y: Math.random() * 100,
        opacity: depth * 0.6 + 0.4,
        animationDuration: Math.random() * 3 + 2,
        blur: depth * 2, // Soft glow
      });
    }

    setStars(created);
  };

  // 🌠 Spawn meteors continuously with random timing
  const spawnMeteor = () => {
    const id = Date.now();

    const newMeteor = {
      id,
      size: Math.random() * 2 + 1,
      x: Math.random() * 100,
      y: Math.random() * 30,
      delay: 0,
      duration: Math.random() * 2 + 2,
    };

    setMeteors((prev) => [...prev, newMeteor]);

    // remove after finishing animation
    setTimeout(() => {
      setMeteors((prev) => prev.filter((m) => m.id !== id));
    }, 4000);

    // spawn next meteor between 1–3 seconds
    meteorTimeout.current = setTimeout(
      spawnMeteor,
      Math.random() * 2000 + 1000
    );
  };

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {/* ⭐ STARS */}
      {stars.map((star) => (
        <div
          key={star.id}
          className="absolute rounded-full bg-white animate-pulse-subtle"
          style={{
            width: `${star.size}px`,
            height: `${star.size}px`,
            left: `${star.x}%`,
            top: `${star.y}%`,
            opacity: star.opacity,
            animationDuration: `${star.animationDuration}s`,
            filter: `blur(${star.blur}px)`,
          }}
        />
      ))}

      {/* 🌠 METEORS */}
      {meteors.map((m) => (
        <div
          key={m.id}
          className="absolute bg-white rounded-full animate-meteor"
          style={{
            width: `${m.size * 50}px`,
            height: `${m.size}px`,
            left: `${m.x}%`,
            top: `${m.y}%`,
            animationDuration: `${m.duration}s`,
            animationDelay: `${m.delay}s`,
            boxShadow: `0 0 20px 8px rgba(255,255,255,0.4)`,
          }}
        />
      ))}

      {/* 🌌 EXTRA GLOW LAYER */}
      <div className="absolute inset-0 bg-gradient-radial from-transparent via-transparent to-black/50" />
    </div>
  );
}
