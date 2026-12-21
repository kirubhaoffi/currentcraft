import { Reveal } from './Reveal';

export function SectionHead({ eyebrow, title, lead, light = false, center = true }: { eyebrow: string; title: string; lead?: string; light?: boolean; center?: boolean }) {
  return (
    <Reveal className={`section-head ${center ? 'is-center' : ''} ${light ? 'is-light' : ''}`}>
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {lead && <p>{lead}</p>}
    </Reveal>
  );
}
