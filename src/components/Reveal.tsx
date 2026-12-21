import { useEffect, useRef, useState, type CSSProperties, type ElementType, type ReactNode } from 'react';

interface Props {
  as?: ElementType;
  className?: string;
  delay?: number;
  children: ReactNode;
}

/** Fades/slides content in once when it scrolls into view. Respects reduced motion via CSS. */
export function Reveal({ as: Tag = 'div', className = '', delay = 0, children }: Props) {
  const ref = useRef<HTMLElement>(null);
  const [shown, setShown] = useState(() => typeof window !== 'undefined' && !('IntersectionObserver' in window));

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <Tag
      ref={ref}
      className={`reveal ${shown ? 'is-in' : ''} ${className}`}
      style={{ '--d': `${delay}ms` } as CSSProperties}
    >
      {children}
    </Tag>
  );
}
