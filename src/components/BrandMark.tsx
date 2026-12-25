export default function BrandMark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 50 50"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="kkt-brand-grad" x1="0" y1="0" x2="50" y2="50" gradientUnits="userSpaceOnUse">
          <stop stopColor="#3B82F6" />
          <stop offset="1" stopColor="#1D4ED8" />
        </linearGradient>
      </defs>
      <rect width="50" height="50" rx="16" fill="url(#kkt-brand-grad)" />
      <path
        d="M15 14.5H20.2V23.4L28.5 14.5H34.9L25.8 24.1L35.4 35.5H28.9L22.2 27.3L20.2 29.4V35.5H15V14.5Z"
        fill="white"
      />
    </svg>
  );
}
