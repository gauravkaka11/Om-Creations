/** Repeating paisley + mirror-dot motif used as an art-directed stand-in for product photography. */
export function MotifPattern({ id, color }: { id: string; color: string }) {
  return (
    <svg className="absolute inset-0 h-full w-full opacity-25" aria-hidden>
      <defs>
        <pattern id={id} width="90" height="90" patternUnits="userSpaceOnUse">
          <path
            d="M45 12c14 0 20 12 14 24-4 8-16 10-16 20 0 6 5 9 11 9"
            fill="none"
            stroke={color}
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <circle cx="18" cy="70" r="2.6" fill={color} />
          <circle cx="70" cy="20" r="2.6" fill={color} />
          <circle cx="70" cy="70" r="1.6" fill={color} />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}
