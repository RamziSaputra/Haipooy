import { useState } from 'react';
import useScrollAnimation from '../hooks/useScrollAnimation';

const flowers = [
  { emoji: '🌷', wish: 'May this year bring you endless joy and laughter that fills your heart to the brim 🥰' },
  { emoji: '🌹', wish: 'I wish you a love so deep and true that it takes your breath away — you deserve it all 💕' },
  { emoji: '🌸', wish: "May every dream you've ever whispered to the stars finally come true this year ✨" },
  { emoji: '🌻', wish: 'I hope your days ahead are as warm and bright as the sunshine you bring to everyone 🌞' },
  { emoji: '💐', wish: 'May you always be surrounded by people who love and cherish you the way you deserve 💗' },
  { emoji: '🌺', wish: 'I wish you courage to chase every adventure and the wisdom to enjoy the journey 🦋' },
  { emoji: '🪻', wish: "My Apology, beautiful soul — the world is so much better because you're in it 🌍💖" },
];

export default function GardenSection() {
  const sectionRef = useScrollAnimation();
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFlower = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="garden-section" id="garden" ref={sectionRef}>
      <span className="section-label animate-on-scroll">your garden</span>
      <h2 className="section-heading animate-on-scroll stagger-1">
        A Garden Blooming<br />Just For You Today
      </h2>
      <div className="garden-flowers animate-on-scroll stagger-2">
        {flowers.map((flower, i) => (
          <div
            key={i}
            className={`garden-flower${activeIndex === i ? ' active' : ''}`}
            onClick={() => toggleFlower(i)}
          >
            <span className="flower-emoji">{flower.emoji}</span>
            <div className="garden-tooltip">{flower.wish}</div>
          </div>
        ))}
      </div>
      <p className="garden-note animate-on-scroll stagger-3">
        👇 Hover or tap each flower — a Apology wish is hiding inside ✨
      </p>
    </section>
  );
}
