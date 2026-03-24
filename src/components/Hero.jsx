import { heroContent } from '../content';

export default function Hero() {
  return (
    <section id="hero" className="hero" aria-label="Nestora Studio introduction">
      <div className="hero__media">
        <img
          className="hero__image"
          src={heroContent.heroImage}
          alt="A quiet, editorial interior architecture scene by Nestora Studio"
        />
      </div>
      <div className="hero__gradient" />

      <div className="hero__content">
        <div className="frame hero__content-inner">
          <div className="hero__center">
            <p className="hero__eyebrow">{heroContent.eyebrow}</p>

            <h1 className="hero__title" aria-label={heroContent.wordmark}>
              <span className="hero__title-line">
                <span className="hero__title-word">{heroContent.wordmark}</span>
              </span>
            </h1>

            <div className="hero__copy-column">
              <p className="hero__kicker">Design Studio</p>
              <p className="hero__description">{heroContent.description}</p>

              <div className="hero__cta-row">
                <a href="#projects" className="line-link" data-cursor="link">
                  View Projects
                </a>
                <a href="#contact" className="line-link" data-cursor="link">
                  Start a Project Inquiry
                </a>
              </div>
            </div>
          </div>

          <div className="hero__footer">
            <span className="hero__footer-item">Design Studio</span>
            <span className="hero__footer-item">{heroContent.kicker}</span>
            <a href="#contact" className="hero__footer-item" data-cursor="link">
              Start Inquiry
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
