import { asset } from '../lib/asset';
import { useEffect, useRef, useState } from 'react';
import { GALLERY } from '../data/site';
import { Icon } from './Icons';
import { Reveal } from './Reveal';
import { SectionHead } from './SectionHead';

type Item = (typeof GALLERY)[number];

function Media({ item, eager }: { item: Item; eager?: boolean }) {
  return (
    <img
      src={asset(item.image)}
      alt={`${item.title} – ${item.caption}`}
      style={{ objectPosition: item.position }}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
    />
  );
}

export function Gallery() {
  const [open, setOpen] = useState<Item | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  const show = (item: Item, el: HTMLElement) => {
    opener.current = el;
    setOpen(item);
  };
  const close = () => {
    setOpen(null);
    opener.current?.focus();
  };

  return (
    <section id="work" className="section">
      <div className="container">
        <SectionHead eyebrow="Our Work" title="The kind of work we do" lead="A look at the residential electrical work Currentcraft carries out, from panels and switchboards to lighting and upkeep." />
        <ul className="gallery">
          {GALLERY.map((g, i) => (
            <Reveal as="li" key={g.id} delay={(i % 3) * 70} className={`gallery__item g-${g.id}`}>
              <button type="button" onClick={(e) => show(g, e.currentTarget)} aria-label={`View ${g.title}`}>
                <Media item={g} />
                <span className="gallery__cap">
                  <strong>{g.title}</strong>
                  <small>{g.caption}</small>
                </span>
                <span className="gallery__zoom"><Icon name="expand" size={18} /></span>
              </button>
            </Reveal>
          ))}
        </ul>
      </div>

      <dialog ref={dialog} className="lightbox" onClose={() => setOpen(null)} onClick={(e) => e.target === dialog.current && close()} aria-label={open?.title}>
        {open && (
          <div className="lightbox__inner">
            <button className="lightbox__close" onClick={close} aria-label="Close preview"><Icon name="close" size={24} /></button>
            <div className="lightbox__media"><Media item={open} eager /></div>
            <div className="lightbox__cap"><strong>{open.title}</strong><span>{open.caption}</span></div>
          </div>
        )}
      </dialog>
    </section>
  );
}
