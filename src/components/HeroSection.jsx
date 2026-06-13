import useScrollAnimation from '../hooks/useScrollAnimation';

export default function HeroSection() {
  const sectionRef = useScrollAnimation();

  const scrollToLetter = () => {
    document.getElementById('letter')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="hero-section" id="hero" ref={sectionRef}>
      <h1 className="hero-heading animate-on-scroll">
        My Apology,<br /><span className="accent">My Everything</span>
      </h1>
      <p className="hero-sub animate-on-scroll stagger-1">
        Sometimes the people we love the most are the ones we hurt without meaning to. Today, I want to say from the
        deepest part of my heart: I'm sorry, and I hope I can make things right again.
      </p>
      <div className="scroll-indicator animate-on-scroll stagger-2" onClick={scrollToLetter}>
        <span className="flower-icon">🌸</span>
        <span>Discover your Apology surprise</span>
      </div>
    </section>
  );
}
