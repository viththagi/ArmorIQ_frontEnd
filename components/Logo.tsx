export function Logo({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <svg
        width="28"
        height="28"
        viewBox="0 0 32 32"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M16 2L28 7v9c0 7-5.2 12.6-12 14-6.8-1.4-12-7-12-14V7l12-5z"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinejoin="round"
          className="text-ink"
        />
        <path
          d="M16 11v10M11 16h10"
          stroke="var(--color-primary)"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      </svg>
      <span className="text-[17px] font-bold tracking-tight text-ink">
        ArmorIQ
      </span>
    </div>
  );
}
