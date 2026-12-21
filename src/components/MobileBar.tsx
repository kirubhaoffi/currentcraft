import { SITE } from '../data/site';
import { Icon } from './Icons';

export function MobileBar() {
  return (
    <div className="mobile-bar">
      <a href={SITE.telHref} className="btn btn--primary"><Icon name="phone" size={20} /> Call Now</a>
      <a href="#contact" className="btn btn--navy">Free Quote</a>
    </div>
  );
}
