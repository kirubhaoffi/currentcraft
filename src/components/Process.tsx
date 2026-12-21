import { STEPS } from '../data/site';
import { Reveal } from './Reveal';
import { SectionHead } from './SectionHead';

export function Process() {
  return (
    <section id="process" className="section section--tint">
      <div className="container">
        <SectionHead eyebrow="Our Work Process" title="Simple, clear and professional" lead="Five straightforward steps from your first call to a safely finished job." />
        <ol className="steps">
          {STEPS.map((s, i) => (
            <Reveal as="li" key={s.title} delay={i * 80} className="step">
              <span className="step__num">{i + 1}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
