import useScrollAnimation from '../hooks/useScrollAnimation';

const cards = [
  { icon: '✨', title: 'Your Smile', desc: "The way your smile lights up every room — it's the sunrise I look forward to every day." },
  { icon: '💫', title: 'Your Soul', desc: 'A soul so radiant and genuine that it makes everyone around you feel like they matter.' },
  { icon: '🌸', title: 'Your Kindness', desc: "The gentle way you care for others — it's the most beautiful thing about you." },
  { icon: '💖', title: 'Your Laughter', desc: 'That magical sound that turns my worst days into the best ones. Pure medicine for my heart.' },
  { icon: '⚡', title: 'Your Strength', desc: 'The quiet courage you carry within — you handle everything with such grace and power.' },
  { icon: '💝', title: 'Simply You', desc: "Just you being you is more than enough. It's everything. It's my whole world." },
];

export default function CardsSection() {
  const sectionRef = useScrollAnimation();

  return (
    <section className="cards-section" id="celebrate" ref={sectionRef}>
      <span className="section-label animate-on-scroll">what i celebrate about you</span>
      <h2 className="section-heading animate-on-scroll stagger-1">
        Every Little Thing That<br />Makes You, <em>You</em>
      </h2>
      <div className="cards-grid">
        {cards.map((card, i) => (
          <div key={i} className={`celebration-card animate-on-scroll stagger-${i + 1}`}>
            <span className="card-icon">{card.icon}</span>
            <h3 className="card-title">{card.title}</h3>
            <p className="card-desc">{card.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
