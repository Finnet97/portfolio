import { useEffect, useState } from 'react';
import './Hero.css';

export default function Hero() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(t);
  }, []);

  return (
    <section className={`hero ${visible ? 'is-visible' : ''}`}>
      <div className="hero__watermark" aria-hidden="true">
        CHIPONT
      </div>

      <div className="hero__content container">
        <div className="hero__badge" style={{ transitionDelay: '0.1s' }}>
          <span className="hero__badge-dot" />
          Digital Business · Frontend Developer · Buenos Aires
        </div>

        <h1 className="hero__name" style={{ transitionDelay: '0.2s' }}>
          <span className="hero__name-first">TOMÁS</span>
          <span className="hero__name-last">Chipont.</span>
        </h1>

        <hr className="hero__rule" style={{ transitionDelay: '0.4s' }} />

        <div className="hero__footer" style={{ transitionDelay: '0.5s' }}>
          <p className="hero__bio">
            Frontend developer crafting considered interfaces — clean architecture,
            thoughtful interactions, and intentional details.
          </p>

          <div className="hero__scroll" aria-hidden="true">
            <span className="hero__scroll-text">Scroll</span>
            <span className="hero__scroll-line" />
          </div>
        </div>
      </div>
    </section>
  );
}
