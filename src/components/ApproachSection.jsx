import { approachContent } from '../content';

export default function ApproachSection() {
  return (
    <section id="approach" className="approach home-section" data-portal-section>
      <div className="frame">
        <div className="portal-shell approach__portal" data-portal-panel>
          <div className="approach__head">
            <div>
              <span className="eyebrow" data-portal-text>
                {approachContent.eyebrow}
              </span>
              <h2 className="approach__title" data-portal-text>
                {approachContent.title}
              </h2>
            </div>
            <p className="approach__summary" data-portal-text>
              {approachContent.summary}
            </p>
          </div>

          <div className="approach__grid">
            <div className="approach__visual" data-portal-image aria-hidden="true">
              <img src={approachContent.image} alt="" />
              <div className="approach__label">Material / Light / Flow</div>
            </div>

            <div>
              <div className="approach__steps">
                {approachContent.stages.map((stage, index) => (
                  <article key={stage.title} className="approach__step" data-portal-text>
                    <div className="approach__step-index">{String(index + 1).padStart(2, '0')}</div>
                    <div className="approach__step-copy">
                      <h3>{stage.title}</h3>
                      <p>{stage.description}</p>
                    </div>
                  </article>
                ))}
              </div>

              <div className="approach__cta" data-portal-text>
                <a href={approachContent.cta.href} className="line-link" data-cursor="link">
                  {approachContent.cta.label}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
