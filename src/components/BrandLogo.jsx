import { useId } from "react";

export default function BrandLogo({ className }) {
  const gradientId = useId();

  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id={gradientId} x1="4" y1="4" x2="36" y2="36" gradientUnits="userSpaceOnUse">
          <stop stopColor="#2563EB" />
          <stop offset="1" stopColor="#4F46E5" />
        </linearGradient>
      </defs>
      <rect x="1" y="1" width="38" height="38" rx="12" fill={`url(#${gradientId})`} />
      <path d="M8 12h5l3.2 13 3.8-8 3.8 8L27 12h5l-5.3 17h-5l-1.7-4.1-1.7 4.1h-5L8 12Z" fill="white" />
      <circle cx="31.5" cy="8.5" r="3.5" fill="#67E8F9" stroke="white" strokeWidth="1.5" />
    </svg>
  );
}
