import useScrollAnimation from '../hooks/useScrollAnimation';

export default function LetterSection() {
  const sectionRef = useScrollAnimation();

  return (
    <section className="letter-section" id="letter" ref={sectionRef}>
      <span className="section-label animate-on-scroll">from the bottom of my heart</span>
      <h2 className="section-heading animate-on-scroll stagger-1">
        A Sincere Apology <br />From My Heart
      </h2>
      <div className="letter-content animate-on-scroll stagger-2">
        <p>
          I know I've made mistakes, and I know some of them have hurt you in ways I never wanted. For that, I am deeply
          sorry.
          {' '}You are someone incredibly precious to me, and realizing that I caused you pain is something I carry heavily
          in my heart. If I could take back the moments that made you sad, disappointed, or hurt, I would do it without
          hesitation.
        </p>
        <p>
          The truth is, you deserve patience, understanding, and love every single day. There were times when I failed
          to give you those things, and I regret that more than words can express. My apology is not just for what
          happened, but for every moment I made you feel less valued than you truly are.
        </p>
        <p>
          Thank you for every smile you've shared with me, every moment you've stayed by my side, and every chance
          you've given me to learn and grow. You have brought so much happiness into my life, and the last thing I ever
          wanted was to be the reason for your tears.
          {' '}Today, I simply want you to know that I am truly sorry. I am willing to learn from my mistakes, become a
          better person, and do my best to make things right. No matter what happens, I will always be grateful for you
          and the beautiful moments we've shared together.
        </p>
        <div className="divider"></div>
        <p className="letter-signoff">— Yours, always &amp; forever 🌹</p>
      </div>
    </section>
  );
}
