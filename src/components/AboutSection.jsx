import { aboutContent } from '../content';

export default function AboutSection() {
  return (
    <section id="about" className="studio home-section" data-portal-section>
      <div className="frame">
        <div className="portal-shell studio__portal" data-portal-panel>
          <div className="studio__header">
            <div>
              <span className="eyebrow" data-portal-text>
                {aboutContent.heading}
              </span>
              <h2 className="studio__title" data-portal-text>
                {aboutContent.philosophy}
              </h2>
            </div>
            <p className="studio__positioning" data-portal-text>
              {aboutContent.positioning}
            </p>
          </div>

          <div className="studio__grid">
            <div className="studio__copy">
              <p className="copy-large" data-portal-text>
                {aboutContent.process}
              </p>

              <a href="#contact" className="line-link" data-cursor="link" data-portal-text>
                Start a Conversation
              </a>

              <div className="studio__stats">
                <div data-portal-text>
                  <span className="stat__label">Residential</span>
                  <strong>Homes edited for atmosphere, proportion, and quiet daily rituals.</strong>
                </div>
                <div data-portal-text>
                  <span className="stat__label">Hospitality</span>
                  <strong>Spaces with tactile calm, memorable arrival sequences, and soft lighting.</strong>
                </div>
                <div data-portal-text>
                  <span className="stat__label">Workplace</span>
                  <strong>Studio environments shaped for clarity, material warmth, and focused flow.</strong>
                </div>
              </div>
            </div>

            <div className="studio__media" data-portal-image aria-hidden="true">
              <img src={aboutContent.image} alt="" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
