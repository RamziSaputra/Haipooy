import { useState, useCallback } from 'react';

export default function IntroScreen({ onOpen }) {
  const [opened, setOpened] = useState(false);

  const burstConfetti = useCallback(() => {
    const colors = ['#ffb7c5', '#ff8fa3', '#ffd700', '#fff', '#e74c7a', '#ff6b9d', '#ffc0cb'];
    const shapes = ['🌸', '✨', '💖', '🌹', '💐', '🎀'];

    for (let i = 0; i < 50; i++) {
      const piece = document.createElement('div');
      const isEmoji = Math.random() > 0.5;

      if (isEmoji) {
        piece.innerText = shapes[Math.floor(Math.random() * shapes.length)];
        piece.style.fontSize = (Math.random() * 16 + 12) + 'px';
        piece.style.background = 'transparent';
      } else {
        piece.style.background = colors[Math.floor(Math.random() * colors.length)];
        piece.style.width = (Math.random() * 10 + 5) + 'px';
        piece.style.height = (Math.random() * 10 + 5) + 'px';
        if (Math.random() > 0.5) piece.style.borderRadius = '0';
      }

      piece.classList.add('confetti-piece');

      const angle = (Math.random() * 360) * (Math.PI / 180);
      const distance = Math.random() * 400 + 150;
      const x = Math.cos(angle) * distance;
      const y = Math.sin(angle) * distance - 200;

      piece.style.setProperty('--confetti-x', x + 'px');
      piece.style.setProperty('--confetti-y', y + 'px');
      piece.style.left = '50%';
      piece.style.top = '50%';
      piece.style.animationDelay = (Math.random() * 0.3) + 's';

      document.body.appendChild(piece);
      setTimeout(() => piece.remove(), 2500);
    }
  }, []);

  const burstFlowers = useCallback(() => {
    const flowers = ['🌸', '🌺', '🌷', '🌹', '💐', '🏵️', '🌻', '💮', '🪷', '❀', '✿', '🌼', '💖', '🩷', '🎀'];

    for (let i = 0; i < 80; i++) {
      const piece = document.createElement('div');
      piece.classList.add('flower-burst-piece');
      piece.innerText = flowers[Math.floor(Math.random() * flowers.length)];
      piece.style.fontSize = (Math.random() * 24 + 14) + 'px';

      const angle = (Math.random() * 360) * (Math.PI / 180);
      const distance = Math.random() * 500 + 200;
      const fx = Math.cos(angle) * distance;
      const fy = Math.sin(angle) * distance - 150;

      piece.style.setProperty('--fx', fx + 'px');
      piece.style.setProperty('--fy', fy + 'px');
      piece.style.left = '50%';
      piece.style.top = '50%';
      piece.style.animationDelay = (Math.random() * 0.5) + 's';
      piece.style.animationDuration = (Math.random() * 1.5 + 2) + 's';

      document.body.appendChild(piece);
      setTimeout(() => piece.remove(), 3500);
    }
  }, []);

  const handleOpen = useCallback(() => {
    if (opened) return;
    setOpened(true);

    // Fire confetti + extra flower burst
    burstConfetti();
    burstFlowers();

    // Second wave of flowers after 300ms
    setTimeout(() => burstFlowers(), 300);

    setTimeout(() => {
      onOpen();
    }, 800);
  }, [opened, onOpen, burstConfetti, burstFlowers]);

  return (
    <div
      className={`intro-screen${opened ? ' hidden' : ''}`}
      onClick={handleOpen}
    >
      <div className="gift-box-wrapper">
        <div className="gift-glow"></div>
        <div className={`gift-box${opened ? ' opened' : ''}`}>
          <div className="ribbon-bow">🌸</div>
          <div className="gift-box-lid"></div>
          <div className="gift-box-body"></div>
        </div>
        <p className="intro-text">🎁 Tap to open your gift ✨</p>
      </div>
    </div>
  );
}
