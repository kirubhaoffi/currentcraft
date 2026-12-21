import { useEffect, useRef, useState, type FormEvent } from 'react';
import { SERVICES, SITE, WHATSAPP_HREF, waLink } from '../data/site';
import { WhatsAppIcon } from './WhatsApp';
import { Icon } from './Icons';
import { Reveal } from './Reveal';
import { SectionHead } from './SectionHead';

type Status = 'idle' | 'submitting' | 'success' | 'whatsapp' | 'error';
type Errors = Partial<Record<'name' | 'phone' | 'service', string>>;

const PHONE_RE = /^\+?[\d\s-]{8,16}$/;

export function Contact() {
  const [status, setStatus] = useState<Status>('idle');
  const [errors, setErrors] = useState<Errors>({});
  const [service, setService] = useState('');
  const form = useRef<HTMLFormElement>(null);
  const live = useRef<HTMLDivElement>(null);
  const [waUrl, setWaUrl] = useState(WHATSAPP_HREF);

  useEffect(() => {
    const onSelect = (e: Event) => setService((e as CustomEvent<string>).detail);
    window.addEventListener('select-service', onSelect);
    return () => window.removeEventListener('select-service', onSelect);
  }, []);

  useEffect(() => {
    const onPrefill = (e: Event) => {
      const d = (e as CustomEvent<{ name: string; phone: string; service: string }>).detail;
      const f = form.current;
      if (!f) return;
      (f.elements.namedItem('name') as HTMLInputElement).value = d.name;
      (f.elements.namedItem('phone') as HTMLInputElement).value = d.phone;
      if (d.service) setService(d.service);
    };
    window.addEventListener('prefill-contact', onPrefill);
    return () => window.removeEventListener('prefill-contact', onPrefill);
  }, []);

  useEffect(() => {
    if (status !== 'idle' && status !== 'submitting') live.current?.focus();
  }, [status]);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    if (fd.get('website')) return; // honeypot – bots only

    const name = String(fd.get('name') ?? '').trim();
    const phone = String(fd.get('phone') ?? '').trim();
    const svc = String(fd.get('service') ?? '').trim();
    const message = String(fd.get('message') ?? '').trim();

    const next: Errors = {};
    if (name.length < 2) next.name = 'Please enter your name.';
    if (!PHONE_RE.test(phone) || phone.replace(/\D/g, '').length < 8) next.phone = 'Please enter a valid phone number.';
    if (!svc) next.service = 'Please choose the service you need.';
    setErrors(next);
    if (Object.keys(next).length) {
      form.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
      return;
    }

    if (SITE.formEndpoint) {
      setStatus('submitting');
      try {
        const res = await fetch(SITE.formEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ name, phone, service: svc, message, _subject: `Website enquiry: ${svc}` }),
        });
        if (!res.ok) throw new Error(String(res.status));
        form.current?.reset();
        setService('');
        setStatus('success');
      } catch {
        setStatus('error');
      }
      return;
    }

    // No backend needed: open WhatsApp with the enquiry already typed. The visitor presses Send there.
    const text = [
      'Hi Currentcraft Electrical Services, I would like a free quote.',
      '',
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Service required: ${svc}`,
      message ? `Message: ${message}` : '',
    ].filter((l, i, a) => l !== '' || a[i - 1] !== '').join('\n');
    const url = waLink(text);
    setWaUrl(url);
    const win = window.open(url, '_blank', 'noopener');
    if (!win) window.location.href = url; // pop-up blocked: navigate instead
    setStatus('whatsapp');
  }

  const fieldErr = (k: keyof Errors) => (errors[k] ? <p className="field__err" id={`err-${k}`}>{errors[k]}</p> : null);

  return (
    <section id="contact" className="section contact">
      <div className="contact__bg" aria-hidden="true" />
      <div className="container">
        <SectionHead light eyebrow="Contact Us" title="Let’s make your home safer" lead="Tell us what you need and get a free quote. Call, email or send a message — whichever is easiest for you." />

        <div className="contact__grid">
          <Reveal className="contact__info">
            <h3>Talk to Currentcraft</h3>
            <a className="contact__row" href={SITE.telHref}>
              <span className="icon-chip icon-chip--orange"><Icon name="phone" size={24} /></span>
              <span><small>Phone</small><strong>{SITE.phone}</strong></span>
            </a>
            <a className="contact__row" href={WHATSAPP_HREF} target="_blank" rel="noopener noreferrer">
              <span className="icon-chip icon-chip--green"><WhatsAppIcon size={24} /></span>
              <span><small>WhatsApp</small><strong>Chat with us now</strong></span>
            </a>
            <a className="contact__row" href={SITE.mailHref}>
              <span className="icon-chip icon-chip--blue"><Icon name="mail" size={24} /></span>
              <span><small>Email</small><strong>{SITE.email}</strong></span>
            </a>
            <div className="contact__btns">
              <a href={SITE.telHref} className="btn btn--primary btn--lg"><Icon name="phone" size={20} /> Call Now</a>
              <a href={WHATSAPP_HREF} className="btn btn--wa btn--lg" target="_blank" rel="noopener noreferrer"><WhatsAppIcon size={20} /> WhatsApp</a>
              <a href={SITE.mailHref} className="btn btn--ghost btn--lg"><Icon name="mail" size={20} /> Email Us</a>
            </div>
            <p className="contact__script">{SITE.message}</p>
          </Reveal>

          <Reveal delay={100} className="contact__card">
            <h3>Get a Free Quote</h3>
            <p className="contact__sub">Fill in the details and we’ll get back to you.</p>

            <div ref={live} tabIndex={-1} className="form-status-wrap" aria-live="polite">
              {status === 'success' && (
                <div className="form-status form-status--ok" role="status">
                  <Icon name="check" size={22} /> <div><strong>Thank you!</strong> Your enquiry has been sent. We’ll contact you shortly.</div>
                </div>
              )}
              {status === 'whatsapp' && (
                <div className="form-status form-status--info" role="status">
                  <WhatsAppIcon size={22} />
                  <div><strong>WhatsApp should now be open</strong> with your enquiry typed in. Press <em>Send</em> there to deliver it — nothing is sent until you do. Didn’t open? <a href={waUrl} target="_blank" rel="noopener noreferrer">Open WhatsApp again</a> or call <a href={SITE.telHref}>{SITE.phone}</a>.</div>
                </div>
              )}
              {status === 'error' && (
                <div className="form-status form-status--err" role="alert">
                  <Icon name="close" size={22} />
                  <div><strong>Sorry, we couldn’t send that.</strong> Please try again, or call <a href={SITE.telHref}>{SITE.phone}</a> / email <a href={SITE.mailHref}>{SITE.email}</a>.</div>
                </div>
              )}
            </div>

            <form ref={form} onSubmit={onSubmit} noValidate>
              <div className="field">
                <label htmlFor="name">Your name</label>
                <input id="name" name="name" type="text" autoComplete="name" placeholder="e.g. Ramesh Kumar" aria-invalid={!!errors.name} aria-describedby={errors.name ? 'err-name' : undefined} />
                {fieldErr('name')}
              </div>
              <div className="field">
                <label htmlFor="phone">Phone number</label>
                <input id="phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="Your mobile number" aria-invalid={!!errors.phone} aria-describedby={errors.phone ? 'err-phone' : undefined} />
                {fieldErr('phone')}
              </div>
              <div className="field">
                <label htmlFor="service">Service required</label>
                <select id="service" name="service" value={service} onChange={(e) => setService(e.target.value)} aria-invalid={!!errors.service} aria-describedby={errors.service ? 'err-service' : undefined}>
                  <option value="">Select a service…</option>
                  {SERVICES.map((s) => <option key={s.id} value={s.title}>{s.title}</option>)}
                  <option value="Other / Not sure">Other / Not sure</option>
                </select>
                {fieldErr('service')}
              </div>
              <div className="field">
                <label htmlFor="message">Message <span>(optional)</span></label>
                <textarea id="message" name="message" rows={4} placeholder="Tell us a little about your requirement…" />
              </div>
              <div className="hp" aria-hidden="true"><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>

              <button type="submit" className={`btn btn--lg btn--block ${SITE.formEndpoint ? 'btn--primary' : 'btn--wa'}`} disabled={status === 'submitting'}>
                {status === 'submitting' ? (<><span className="spinner" aria-hidden="true" /> Sending…</>) : (SITE.formEndpoint ? <><Icon name="send" size={20} /> Send Enquiry</> : <><WhatsAppIcon size={22} /> Send on WhatsApp</>)}
              </button>
              {!SITE.formEndpoint && <p className="form-note">This opens WhatsApp with your details typed in — just press Send. Or call us on {SITE.phoneDisplay}.</p>}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
