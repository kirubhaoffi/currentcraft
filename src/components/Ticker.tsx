import { SERVICES } from '../data/site';
import { Icon } from './Icons';

export function Ticker() {
  const items = [...SERVICES.map((s) => s.title), 'Safe Home... Happy Family...'];
  const row = (hidden: boolean) => (
    <ul className="ticker__row" aria-hidden={hidden || undefined}>
      {items.map((t) => (
        <li key={t}><Icon name="bolt" size={18} /> {t}</li>
      ))}
    </ul>
  );
  return (
    <div className="ticker" role="region" aria-label="Services we offer">
      <div className="ticker__track">{row(false)}{row(true)}</div>
    </div>
  );
}
