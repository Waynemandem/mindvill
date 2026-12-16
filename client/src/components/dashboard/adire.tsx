// A quiet nod to adire, the Yoruba indigo resist-dye cloth: a repeat of stitched
// concentric circles and running dots, drawn in thin cream lines at low opacity.
export function AdirePattern({ className = "" }: { className?: string }) {
  return (
    <svg className={className} aria-hidden="true" width="100%" height="100%">
      <defs>
        <pattern id="adire" width="56" height="56" patternUnits="userSpaceOnUse">
          <g fill="none" stroke="currentColor" strokeWidth="1">
            <circle cx="28" cy="28" r="17" />
            <circle cx="28" cy="28" r="11" strokeDasharray="2 3" />
            <circle cx="28" cy="28" r="4.5" />
          </g>
          <g fill="currentColor">
            <circle cx="0" cy="0" r="1.6" />
            <circle cx="56" cy="0" r="1.6" />
            <circle cx="0" cy="56" r="1.6" />
            <circle cx="56" cy="56" r="1.6" />
            <circle cx="28" cy="0" r="0.9" />
            <circle cx="0" cy="28" r="0.9" />
            <circle cx="56" cy="28" r="0.9" />
            <circle cx="28" cy="56" r="0.9" />
          </g>
        </pattern>
        <linearGradient id="adire-fade" x1="0" x2="1" y1="0" y2="0.4">
          <stop offset="0.25" stopColor="white" stopOpacity="0" />
          <stop offset="1" stopColor="white" stopOpacity="1" />
        </linearGradient>
        <mask id="adire-mask">
          <rect width="100%" height="100%" fill="url(#adire-fade)" />
        </mask>
      </defs>
      <rect width="100%" height="100%" fill="url(#adire)" mask="url(#adire-mask)" />
    </svg>
  );
}
