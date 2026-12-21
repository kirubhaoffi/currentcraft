import { asset } from '../lib/asset';
export function Logo({ variant = 'color', className = '' }: { variant?: 'color' | 'white'; className?: string }) {
  return (
    <img
      src={asset(variant === 'white' ? '/images/logo-white.webp' : '/images/logo.webp')}
      alt="Currentcraft Electrical Services – Powering your home with safety & comfort"
      width={900}
      height={313}
      className={className}
      decoding="async"
    />
  );
}
