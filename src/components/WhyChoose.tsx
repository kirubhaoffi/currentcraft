import { PROMISES } from '../data/site';
import { Icon } from './Icons';
import { Reveal } from './Reveal';
import { SectionHead } from './SectionHead';

export function WhyChoose() {
  return (
    <section id="why-us" className="section why">
      <div className="container">
        <SectionHead eyebrow="Why Choose Currentcraft?" title="Our promise to every home" lead="Four commitments guide every installation, repair and upgrade we carry out." />
        <ul className="promises">
          {PROMISES.map((p, i) => (
            <Reveal as="li" key={p.title} delay={i * 80} className="promise">
              <span className="promise__ring"><Icon name={p.icon} size={34} /></span>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
