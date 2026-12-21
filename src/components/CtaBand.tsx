import { SITE } from '../data/site';
import { Icon } from './Icons';
import { Reveal } from './Reveal';

export function CtaBand() {
  return (
    <section className="cta" aria-labelledby="cta-title">
      <div className="container cta__in">
        <Reveal className="cta__copy">
          <p className="cta__script">{SITE.message}</p>
          <h2 id="cta-title">Need an electrician you can trust at home?</h2>
          <p>Call us today for an inspection and a clear, no-surprise quotation.</p>
        </Reveal>
        <Reveal className="cta__actions" delay={100}>
          <a href={SITE.telHref} className="btn btn--navy btn--lg"><Icon name="phone" size={20} /> {SITE.phoneDisplay}</a>
          <a href="#contact" className="btn btn--white btn--lg">Get a Free Quote <Icon name="arrow" size={20} /></a>
        </Reveal>
      </div>
    </section>
  );
}
