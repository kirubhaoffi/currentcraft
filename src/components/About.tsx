import { asset } from '../lib/asset';
import { Icon, type IconName } from './Icons';
import { Reveal } from './Reveal';
import { SectionHead } from './SectionHead';

const POINTS: { icon: IconName; title: string; text: string }[] = [
  { icon: 'shield', title: 'Safety-focused work', text: 'Proper protection, secure connections and careful testing guide how we work.' },
  { icon: 'gear', title: 'Professional workmanship', text: 'Neat routing, tidy panels and clean finishing you can see and trust.' },
  { icon: 'clock', title: 'Reliable service', text: 'Clear communication and dependable follow-through from enquiry to handover.' },
  { icon: 'check', title: 'Customer satisfaction', text: 'We aim to leave every home safer, more comfortable and exactly as you expected.' },
];

export function About() {
  return (
    <section id="about" className="section about">
      <div className="container about__grid">
        <Reveal className="about__media">
          <img className="about__main" src={asset('/images/panel.jpg')} alt="Neatly wired home distribution board" width={1200} height={1797} loading="lazy" />
          <img className="about__inset" src={asset('/images/switchboard.jpg')} alt="Hands fitting modular sockets into a wall" width={1200} height={1797} loading="lazy" />
          <div className="about__note">
            <Icon name="bolt" size={22} />
            <span>Safe Home... Happy Family...</span>
          </div>
        </Reveal>

        <div>
          <SectionHead center={false} eyebrow="About Us" title="Electrical work done safely, neatly and properly" />
          <Reveal delay={80}>
            <p className="lead">
              Currentcraft Electrical Services is a professional electrical service provider for homes. We handle residential
              electrical installation, maintenance, repairs and upgrades — from wiring a new house to fixing a stubborn fault.
            </p>
            <p>
              Our approach is simple: understand what you need, recommend what is right for your home, and carry out the work
              with care. Electricity powers everything your family relies on, so we treat every connection as something that
              has to be safe, secure and built to last.
            </p>
          </Reveal>
          <ul className="about__points">
            {POINTS.map((p, i) => (
              <Reveal as="li" key={p.title} delay={120 + i * 70}>
                <span className="icon-chip"><Icon name={p.icon} size={22} /></span>
                <div><h3>{p.title}</h3><p>{p.text}</p></div>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
