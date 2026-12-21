import { SERVICES } from '../data/site';
import { Icon } from './Icons';
import { Reveal } from './Reveal';
import { SectionHead } from './SectionHead';

export function Services() {
  return (
    <section id="services" className="section services-sec">
      <div className="container">
        <SectionHead
          light
          eyebrow="Our Services"
          title="Complete electrical solutions for your home"
          lead="From the first wire to the final switch, we cover the residential electrical work your home needs."
        />
        <ul className="services">
          {SERVICES.map((s, i) => (
            <Reveal as="li" key={s.id} delay={(i % 3) * 80} className="service">
              <span className="service__no" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
              <span className="service__icon"><Icon name={s.icon} size={30} /></span>
              <h3>{s.title}</h3>
              <p>{s.description}</p>
              <a href="#contact" className="service__link" data-service={s.title} onClick={() => window.dispatchEvent(new CustomEvent('select-service', { detail: s.title }))}>
                Request this service <Icon name="arrow" size={18} />
              </a>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
