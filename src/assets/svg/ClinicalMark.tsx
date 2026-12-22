interface ClinicalMarkProps {
  className?: string;
}

/**
 * Minimal architectural medical monogram for Sync Care Assistant.
 * Uses currentColor so it adapts cleanly to monochrome light/dark surfaces.
 */
export default function ClinicalMark({
  className = "w-5 h-5",
}: ClinicalMarkProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="3" y="3" width="18" height="18" rx="5.5" />
      <path d="M12 7.75v8.5" />
      <path d="M7.75 12h2.1l1.1-2.1 2.1 4.2 1.1-2.1h2.1" />
    </svg>
  );
}
