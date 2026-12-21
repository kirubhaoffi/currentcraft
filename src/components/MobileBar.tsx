import { SITE, WHATSAPP_HREF } from '../data/site';
import { Icon } from './Icons';
import { WhatsAppIcon } from './WhatsApp';

export function MobileBar() {
  return (
    <div className="mobile-bar">
      <a href={SITE.telHref} className="btn btn--primary"><Icon name="phone" size={20} /> Call Now</a>
      <a href={WHATSAPP_HREF} className="btn btn--wa btn--icon" target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp">
        <WhatsAppIcon size={26} />
      </a>
      <a href="#contact" className="btn btn--navy">Free Quote</a>
    </div>
  );
}
