export default function Header({ navigationItems, isScrolled, isHidden, detailMode = false }) {
  const className = ['site-header', isScrolled && 'site-header--scrolled', isHidden && 'site-header--hidden']
    .filter(Boolean)
    .join(' ');

  return (
    <header className={className}>
      <div className="site-header__inner">
        <a className="site-header__brand" href="#hero" data-cursor="link">
          Nestora Studio
        </a>

        <nav className="site-header__nav" aria-label="Primary navigation">
          <ul className="site-header__nav-list">
            {navigationItems.map((item) => (
              <li key={item.href}>
                <a className="site-header__nav-link" href={item.href} data-cursor="link">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <a className="site-header__utility" href={detailMode ? '#projects' : '#contact'} data-cursor="link">
          {detailMode ? 'Back to Studio' : 'Start a Project'}
        </a>
      </div>
    </header>
  );
}
