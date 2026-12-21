import type { SVGProps } from 'react';

const paths = {
  house: (<><path d="M3 11.5 12 4l9 7.5" /><path d="M5.5 10v9.5h13V10" /><path d="m12.8 10.5-2.6 3.4h2.6l-1 3.1" /></>),
  rewire: (<><path d="M3 8c5 0 5 8 10 8h8" /><path d="M3 16c5 0 5-8 10-8h8" /><path d="m18.5 5.5 2.5 2.5-2.5 2.5M18.5 13.5l2.5 2.5-2.5 2.5" /></>),
  panel: (<><rect x="4" y="3" width="16" height="18" rx="2" /><path d="M8 7.5h8M8 12h8M8 16.5h8" /><path d="M9.5 6v3M14.5 10.5v3M11 15v3" /></>),
  socket: (<><path d="M9 3v4M15 3v4" /><path d="M6 7h12v4a6 6 0 0 1-12 0V7Z" /><path d="M12 17v4" /></>),
  bulb: (<><path d="M9 18h6M10 21h4" /><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2V16h5v-.1c0-.8.4-1.5 1-2A6 6 0 0 0 12 3Z" /></>),
  search: (<><circle cx="10.5" cy="10.5" r="6.5" /><path d="m20 20-4.9-4.9" /><path d="m11.2 7.5-2 3.2h2.6l-1.2 2.8" /></>),
  shield: (<><path d="M12 3 5 6v5.5c0 4.4 2.9 7.9 7 9.5 4.1-1.6 7-5.1 7-9.5V6l-7-3Z" /><path d="m8.8 12 2.3 2.3 4.2-4.6" /></>),
  handshake: (<><path d="m3 11 4-3.5 4 1.5 3-1.5 3 2.5" /><path d="m21 11-4.5 5.2a2 2 0 0 1-2.8.2l-1.1-1" /><path d="M7 14.5 5.5 13M10 17l-1.5-1.5" /><path d="m2.5 10.5 3 4.2c.5.7 1.4.8 2.1.3" /><path d="m21.5 10.5-2.8-3" /></>),
  gear: (<><circle cx="12" cy="12" r="3" /><path d="M12 2.8v2.4M12 18.8v2.4M2.8 12h2.4M18.8 12h2.4M5.5 5.5l1.7 1.7M16.8 16.8l1.7 1.7M5.5 18.5l1.7-1.7M16.8 7.2l1.7-1.7" /></>),
  clock: (<><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3.2 2" /></>),
  phone: (<path d="M5 4h3.5l1.7 4.2-2.1 1.4a11 11 0 0 0 6.3 6.3l1.4-2.1L20 15.5V19a1.5 1.5 0 0 1-1.6 1.5C10.6 20 4 13.4 3.5 5.6A1.5 1.5 0 0 1 5 4Z" />),
  mail: (<><rect x="3" y="5" width="18" height="14" rx="2.5" /><path d="m4 7.5 8 6 8-6" /></>),
  check: (<path d="m5 12.5 4.5 4.5L19 7.5" />),
  arrow: (<path d="M5 12h14m-5-5.5 5.5 5.5-5.5 5.5" />),
  menu: (<path d="M4 7h16M4 12h16M4 17h16" />),
  close: (<path d="m6 6 12 12M18 6 6 18" />),
  bolt: (<path d="M13 2.5 5 13.5h6l-1 8 8-11h-6l1-8Z" />),
  send: (<path d="M21 3 10 14M21 3l-6.5 18-4-7-7-4L21 3Z" />),
  expand: (<path d="M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7" />),
} as const;

export type IconName = keyof typeof paths;

export function Icon({ name, size = 24, ...rest }: { name: IconName; size?: number } & SVGProps<SVGSVGElement>) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...rest}
    >
      {paths[name]}
    </svg>
  );
}
