export default function LockIcon({ size = 24, className = '' , unlocked = false }) {
  const sw = 2.5;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect x="3" y="11" width="18" height="11" rx="3" fill="currentColor" />
      <path
        d={unlocked
          ? "M8 11V8C8 5.23858 10.2386 3 13 3C15.7614 3 18 5.23858 18 8"
          : "M8 11V8C8 5.23858 10.2386 3 13 3C15.7614 3 18 5.23858 18 8V11"
        }
        stroke="currentColor"
        strokeWidth={sw}
        strokeLinecap="round"
      />
      <circle cx="12" cy="16.5" r="1.5" fill="var(--color-warm-gray, #F5F3F0)" />
    </svg>
  );
}
