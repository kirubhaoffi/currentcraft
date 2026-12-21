import { NAV, SERVICES, SITE } from '../data/site';
import { Icon } from './Icons';
import { Logo } from './Logo';

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__brand">
          <a href="#home" aria-label="Back to top"><Logo variant="white" /></a>
          <p>Professional residential electrical installation, maintenance, repairs and upgrades — {SITE.tagline.toLowerCase()}.</p>
          <p className="footer__script">{SITE.message}</p>
        </div>
        <nav aria-label="Footer">
          <h3>Quick Links</h3>
          <ul>{NAV.map((n) => <li key={n.id}><a href={`#${n.id}`}>{n.label}</a></li>)}</ul>
        </nav>
        <div>
          <h3>Our Services</h3>
          <ul>{SERVICES.map((s) => <li key={s.id}><a href="#services">{s.title}</a></li>)}</ul>
        </div>
        <div>
          <h3>Contact</h3>
          <ul className="footer__contact">
            <li><a href={SITE.telHref}><Icon name="phone" size={18} /> {SITE.phone}</a></li>
            <li><a href={SITE.mailHref}><Icon name="mail" size={18} /> {SITE.email}</a></li>
          </ul>
          <a href="#contact" className="btn btn--primary btn--sm">Get a Free Quote</a>
        </div>
      </div>
      <div className="container footer__legal">
        <p>© {new Date().getFullYear()} {SITE.name}. All rights reserved.</p>
      </div>
    </footer>
  );
}
