import { footerContent, navigationItems } from '../content';

export default function Footer() {
  return (
    <footer className="footer home-section">
      <div className="frame">
        <div className="footer__wordmark-wrap">
          <h2 className="footer__wordmark">{footerContent.closingWordmark}</h2>
        </div>

        <div className="footer__hero">
          <div className="footer__statement">
            <span className="eyebrow">Studio Closing Note</span>
            <p className="footer__closing">{footerContent.statement}</p>
            <a href="#contact" className="button button--primary" data-cursor="link">
              {footerContent.inquiryCta}
            </a>
          </div>

          <div className="footer__visual" aria-hidden="true">
            <img src={footerContent.image} alt="" />
          </div>
        </div>

        <div className="footer__grid">
          <div className="footer__columns">
            <div>
              <span className="footer__label">Email</span>
              <a href={`mailto:${footerContent.email}`} data-cursor="link">
                {footerContent.email}
              </a>
            </div>

            <div>
              <span className="footer__label">Location</span>
              <p>{footerContent.location}</p>
            </div>

            <div>
              <span className="footer__label">Instagram</span>
              <a href={footerContent.instagram} target="_blank" rel="noreferrer" data-cursor="link">
                @nestorastudio
              </a>
            </div>

            <div className="footer__nav">
              <span className="footer__label">Navigate</span>
              {navigationItems.map((item) => (
                <a key={item.href} href={item.href} data-cursor="link">
                  {item.label}
                </a>
              ))}
            </div>
          </div>

          <div className="footer__bottom">
            <span>Interior architecture and spatial branding for residences, hospitality, and workplaces.</span>
            <a href="#hero" className="line-link" data-cursor="link">
              Back to Top
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
