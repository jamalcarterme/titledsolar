/* Decorative shapes taken from the logo's ideas: sun rays, tilted solar panels and a lightning bolt.
   Colours follow the theme, so branding changes apply. All are hidden from screen readers. */

/** Half sun with rays. */
export function SunArc({ className = '' }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 200 110" className={`pointer-events-none ${className}`} fill="currentColor">
      <path d="M45 110a55 55 0 0 1 110 0h-16a39 39 0 0 0-78 0z" />
      {[-72, -48, -24, 0, 24, 48, 72].map((a) => <path key={a} d="M100 8 L107 40 L93 40 Z" transform={`rotate(${a} 100 110)`} />)}
    </svg>
  );
}

/** Tilted grid of solar cells. */
export function PanelGrid({ className = '' }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 200 110" className={`pointer-events-none ${className}`} fill="currentColor">
      <g transform="translate(45 0) skewX(-22)">
        {Array.from({ length: 12 }, (_, i) => <rect key={i} x={(i % 4) * 42} y={Math.floor(i / 4) * 36} width="38" height="32" rx="2" opacity={1 - (i % 4) * 0.2} />)}
      </g>
    </svg>
  );
}

/** Lightning-shaped edge between a dark section and the white one below. */
export function BoltDivider() {
  return (
    <svg aria-hidden viewBox="0 0 1200 60" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 -bottom-px h-8 w-full md:h-14">
      <path className="fill-orange" d="M0 36 L640 6 L600 30 L1200 0 L1200 14 L560 46 L600 22 L0 52 Z" />
      <path fill="#fff" d="M0 48 L600 20 L560 44 L1200 12 L1200 60 L0 60 Z" />
    </svg>
  );
}
