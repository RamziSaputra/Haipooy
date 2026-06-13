import { useEffect, useRef } from 'react';

export default function PetalsBackground() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const petalEmojis = ['🌸', '🏵️', '✿', '❀', '💮'];

    function spawnPetal() {
      const petal = document.createElement('div');
      petal.classList.add('petal');
      petal.innerText = petalEmojis[Math.floor(Math.random() * petalEmojis.length)];
      petal.style.left = Math.random() * 100 + '%';
      petal.style.fontSize = (Math.random() * 16 + 12) + 'px';
      petal.style.animationDuration = (Math.random() * 8 + 8) + 's';
      petal.style.animationDelay = '0s';
      container.appendChild(petal);
      setTimeout(() => petal.remove(), 18000);
    }

    function spawnSparkle() {
      const sparkle = document.createElement('div');
      sparkle.classList.add('sparkle');
      sparkle.style.left = Math.random() * 100 + '%';
      sparkle.style.animationDuration = (Math.random() * 6 + 5) + 's';
      sparkle.style.width = (Math.random() * 3 + 2) + 'px';
      sparkle.style.height = sparkle.style.width;
      container.appendChild(sparkle);
      setTimeout(() => sparkle.remove(), 12000);
    }

    // Initial batch
    for (let i = 0; i < 8; i++) {
      setTimeout(spawnPetal, Math.random() * 3000);
    }
    for (let i = 0; i < 5; i++) {
      setTimeout(spawnSparkle, Math.random() * 2000);
    }

    // Continuous spawning
    const petalInterval = setInterval(spawnPetal, 1200);
    const sparkleInterval = setInterval(spawnSparkle, 1800);

    return () => {
      clearInterval(petalInterval);
      clearInterval(sparkleInterval);
    };
  }, []);

  return <div id="petals-container" ref={containerRef}></div>;
}
