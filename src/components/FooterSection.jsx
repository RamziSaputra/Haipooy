import useScrollAnimation from '../hooks/useScrollAnimation';

export default function FooterSection() {
  const sectionRef = useScrollAnimation();

  return (
    <section className="footer-section" id="footer" ref={sectionRef}>
      <div className="animate-on-scroll">
        <h2 className="footer-heading">My Apology, My Love 👑</h2>
        <p className="footer-sub">You Are Loved More Than You Know</p>
      </div>
      <div className="hearts-row animate-on-scroll stagger-1">
        <span>💖</span>
        <span>💗</span>
        <span>💕</span>
        <span>💗</span>
        <span>💖</span>
      </div>
      <p className="footer-text animate-on-scroll stagger-2">
        Thank you for existing. Thank you for being my reason to smile, my safe place,
        and my greatest inspiration. Here's to another beautiful year of you being the
        most incredible person I know. I love you more than words could ever say — today,
        tomorrow, and forever.
      </p>
      <span className="footer-credit animate-on-scroll stagger-3">Made with endless love, just for you 💖</span>
    </section>
  );
}
