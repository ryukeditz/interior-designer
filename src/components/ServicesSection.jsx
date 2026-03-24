import { services } from '../content';

const servicePalette = ['#ccb177', '#d5b9af', '#a8b08b', '#7c8787'];

export default function ServicesSection() {
  return (
    <section id="services" className="services home-section" data-portal-section>
      <div className="services__stack" data-portal-panel>
        <div className="frame services__head">
          <div>
            <span className="eyebrow" data-portal-text>
              Services
            </span>
            <h2 className="services__title" data-portal-text>
              Disciplines shaped through narrative interiors and precise visual systems.
            </h2>
          </div>
          <p className="services__lede" data-portal-text>
            From pre-concept framing to final realization, the studio builds spaces and identities that feel calm,
            tactile, and unmistakably authored.
          </p>
        </div>

        <div className="services__bands">
          {services.map((service, index) => (
            <article
              key={service.title}
              className="service-band"
              style={{ '--service-band': servicePalette[index % servicePalette.length] }}
              data-portal-text
            >
              <div className="frame service-band__inner">
                <div className="service-band__header">
                  <span className="service-band__index">{String(index + 1).padStart(2, '0')}</span>
                  <h3>{service.title}</h3>
                </div>

                <div className="service-band__detail">
                  <p>{service.description}</p>
                  <a href="#contact" className="line-link" data-cursor="link">
                    More Info
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="frame services__afterword">
          <p data-portal-text>
            Every service is developed with the same editorial rigor: proportion first, material second, and motion
            only where it sharpens the experience.
          </p>
        </div>
      </div>
    </section>
  );
}
