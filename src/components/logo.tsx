export function Logo({ className }: { className?: string }) {
    return (
      <svg
        className={className}
        width="32"
        height="32"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12 5V19" />
        <path d="M5 12H19" />
        <path d="M21 12a9 9 0 1 1-9-9c2.5 0 4.7.9 6.4 2.4" />
        <path d="M21 3v5h-5" />
      </svg>
    );
  }
  