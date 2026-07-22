import { useEffect, useState } from 'react';
import { siteContent } from '../data/siteContent';
import { useScrollHeader } from '../hooks/useScrollHeader';

export function Header() {
  const { scrolled } = useScrollHeader();
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeHref, setActiveHref] = useState('#top');

  useEffect(() => {
    const sectionIds = siteContent.nav
      .map((item) => item.href.replace('#', ''))
      .filter(Boolean);

    const onScroll = () => {
      const offset = 120;
      let current = '#top';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= offset) {
          current = `#${id}`;
        }
      }
      setActiveHref(current);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const onNavClick = (href: string) => {
    setMenuOpen(false);
    setActiveHref(href);
  };

  const headerClass = [
    'transparent',
    'scroll-light',
    'clone',
    'no-separator',
    scrolled ? 'smaller' : '',
    menuOpen ? 'header-mobile' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <header className={headerClass} style={menuOpen ? { height: '100%' } : undefined}>
      <div className="container">
        <div className="row">
          <div className="col-md-12">
            <div id="logo">
              <a href="#wrapper" onClick={() => onNavClick('#top')}>
                <img className="logo" src={siteContent.logoLight} alt={siteContent.name} />
                <img className="logo-2" src={siteContent.logoDark} alt={siteContent.name} />
              </a>
            </div>

            <span
              id="menu-btn"
              role="button"
              tabIndex={0}
              aria-label="Toggle menu"
              onClick={() => setMenuOpen((v) => !v)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') setMenuOpen((v) => !v);
              }}
            />

            <nav style={menuOpen ? { display: 'block' } : undefined}>
              <ul id="mainmenu" className="no-separator">
                {siteContent.nav.map((item) => (
                  <li key={item.href}>
                    <a
                      className={activeHref === item.href ? 'active' : undefined}
                      href={item.href}
                      onClick={() => onNavClick(item.href)}
                    >
                      {item.label}
                      <span />
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
}
