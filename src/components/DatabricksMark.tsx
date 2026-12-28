interface DatabricksMarkProps {
  className?: string;
}

export function DatabricksMark({ className = 'h-7 w-7' }: DatabricksMarkProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M16 2.5L3 9.75v4.35L16 21.35l9.4-5.22v2.75L16 24.1 3 16.85v4.35L16 28.5l13-7.3v-4.35L16 24.1 3 16.85"
        fill="#FF3621"
      />
      <path
        d="M16 2.5L3 9.75 16 17l9.4-5.22v2.75L16 19.75 3 12.5v4.35L16 24.1l13-7.25V12.5L16 19.75 3 12.5"
        fill="#E02815"
        opacity="0.35"
      />
    </svg>
  );
}
