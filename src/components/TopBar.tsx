import { SITE } from '../data/site';
import { Icon } from './Icons';

export function TopBar() {
  return (
    <div className="topbar">
      <div className="container topbar__in">
        <p className="topbar__tag"><Icon name="bolt" size={16} /> {SITE.tagline}</p>
        <div className="topbar__links">
          <a href={SITE.telHref}><Icon name="phone" size={16} /> {SITE.phoneDisplay}</a>
          <a href={SITE.mailHref} className="topbar__mail"><Icon name="mail" size={16} /> {SITE.email}</a>
        </div>
      </div>
    </div>
  );
}
