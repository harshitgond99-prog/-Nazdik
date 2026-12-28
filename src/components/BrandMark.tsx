interface BrandMarkProps {
  className?: string;
  inverted?: boolean;
}

export function BrandMark({ className = 'w-8 h-8', inverted = false }: BrandMarkProps) {
  const stroke = inverted ? '#FFFFFF' : '#111315';
  const accent = inverted ? '#FFFFFF' : '#3B5BDB';
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M8 22.5L24 9L40 22.5V39C40 40.6569 38.6569 42 37 42H11C9.34315 42 8 40.6569 8 39V22.5Z"
        stroke={stroke}
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
      <path
        d="M17 42V25M31 42V25M17 31H31"
        stroke={stroke}
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      <circle cx="24" cy="19.5" r="2.2" fill={accent} />
    </svg>
  );
}
