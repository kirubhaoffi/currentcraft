import { useEffect, useState } from 'react';
import { NAV, SITE } from '../data/site';
import { useActiveSection } from '../hooks/useActiveSection';
import { Icon } from './Icons';
import { Logo } from './Logo';

const IDS = NAV.map((n) => n.id);

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const active = useActiveSection(IDS);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    document.body.classList.add('no-scroll');
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.classList.remove('no-scroll');
    };
  }, [open]);

  return (
    <header className={`header ${scrolled || open ? 'is-solid' : ''}`}>
      <div className="container header__bar">
        <a href="#home" className="header__logo" aria-label="Currentcraft Electrical Services – home" onClick={() => setOpen(false)}>
          <Logo />
        </a>

        <nav className="nav" aria-label="Primary">
          {NAV.filter((n) => n.id !== 'home').map((n) => (
            <a key={n.id} href={`#${n.id}`} className={active === n.id ? 'is-active' : ''} aria-current={active === n.id ? 'location' : undefined}>
              {n.label}
            </a>
          ))}
        </nav>

        <div className="header__cta">
          <a href={SITE.telHref} className="header__phone" aria-label={`Call ${SITE.phone}`}>
            <Icon name="phone" size={18} /> {SITE.phoneDisplay}
          </a>
          <a href="#contact" className="btn btn--primary btn--sm">Get a Free Quote</a>
        </div>

        <button
          className="menu-btn"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((o) => !o)}
        >
          <Icon name={open ? 'close' : 'menu'} size={26} />
        </button>
      </div>

      <div id="mobile-menu" className={`mobile-menu ${open ? 'is-open' : ''}`} hidden={!open}>
        <nav aria-label="Mobile">
          {NAV.map((n) => (
            <a key={n.id} href={`#${n.id}`} onClick={() => setOpen(false)} className={active === n.id ? 'is-active' : ''}>
              {n.label}
              <Icon name="arrow" size={18} />
            </a>
          ))}
        </nav>
        <div className="mobile-menu__actions">
          <a href={SITE.telHref} className="btn btn--primary btn--block"><Icon name="phone" size={20} /> Call {SITE.phoneDisplay}</a>
          <a href="#contact" className="btn btn--ghost-dark btn--block" onClick={() => setOpen(false)}>Get a Free Quote</a>
        </div>
      </div>
    </header>
  );
}
