import { useState, type FormEvent } from 'react';
import { SERVICES, SITE } from '../data/site';
import { asset } from '../lib/asset';
import { Icon } from './Icons';

export function Hero() {
  const [err, setErr] = useState('');

  function onQuick(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const phone = String(fd.get('qphone') ?? '').trim();
    if (phone.replace(/\D/g, '').length < 8) {
      setErr('Please enter a valid phone number.');
      return;
    }
    setErr('');
    window.dispatchEvent(
      new CustomEvent('prefill-contact', {
        detail: { name: String(fd.get('qname') ?? '').trim(), phone, service: String(fd.get('qservice') ?? '') },
      }),
    );
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  }

  return (
    <section id="home" className="hero" aria-labelledby="hero-title">
      <img className="hero__bg" src={asset('/images/lighting.jpg')} alt="" width={1200} height={1800} fetchPriority="high" />
      <div className="hero__shade" aria-hidden="true" />
      <svg className="hero__bolt" viewBox="0 0 64 64" aria-hidden="true"><path d="M36 4 12 38h15l-5 22 30-38H36z" /></svg>

      <div className="container hero__grid">
        <div className="hero__copy">
          <p className="hero__script">{SITE.message}</p>
          <h1 id="hero-title">
            Powering Your Home with <span className="hl">Safe &amp; Reliable</span> Electrical Solutions.
          </h1>
          <p className="hero__lead">
            Professional residential wiring, upgrades, lighting and repairs — carried out neatly, tested carefully and
            finished with your family’s safety in mind.
          </p>
          <div className="hero__actions">
            <a href="#contact" className="btn btn--primary btn--lg">Get a Free Quote <Icon name="arrow" size={20} /></a>
            <a href={SITE.telHref} className="btn btn--ghost btn--lg"><Icon name="phone" size={20} /> Call Now</a>
          </div>
          <ul className="hero__trust">
            <li><span><Icon name="shield" size={22} /></span> Safety First</li>
            <li><span><Icon name="handshake" size={22} /></span> Professional Service</li>
            <li><span><Icon name="gear" size={22} /></span> Quality Work</li>
            <li><span><Icon name="clock" size={22} /></span> On-Time Service</li>
          </ul>
        </div>

        <form className="quick" onSubmit={onQuick} noValidate aria-labelledby="quick-title">
          <span className="quick__ribbon"><Icon name="bolt" size={16} /> Free quote</span>
          <h2 id="quick-title">Request a call back</h2>
          <p>Tell us what you need and we’ll get in touch.</p>
          <label className="quick__f"><span>Your name</span>
            <input name="qname" type="text" autoComplete="name" placeholder="e.g. Ramesh Kumar" />
          </label>
          <label className="quick__f"><span>Phone number</span>
            <input name="qphone" type="tel" inputMode="tel" autoComplete="tel" placeholder="Your mobile number" aria-invalid={!!err} aria-describedby={err ? 'quick-err' : undefined} />
          </label>
          <label className="quick__f"><span>Service required</span>
            <select name="qservice" defaultValue="">
              <option value="">Select a service…</option>
              {SERVICES.map((s) => <option key={s.id} value={s.title}>{s.title}</option>)}
              <option value="Other / Not sure">Other / Not sure</option>
            </select>
          </label>
          {err && <p className="quick__err" id="quick-err" role="alert">{err}</p>}
          <button type="submit" className="btn btn--primary btn--lg btn--block">Continue <Icon name="arrow" size={20} /></button>
          <p className="quick__or">or call <a href={SITE.telHref}>{SITE.phoneDisplay}</a></p>
        </form>
      </div>
    </section>
  );
}
