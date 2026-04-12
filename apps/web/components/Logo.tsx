import React from "react";

interface LogoProps {
  className?: string;
  size?: number;
}

export default function Logo({ className = "", size = 34 }: LogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <defs>
        <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="1" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
      </defs>

      {/* Background Box - Centered in 40x40 */}
      <rect
        x="2"
        y="2"
        width="36"
        height="36"
        rx="10"
        fill="#e6e6e6"
        stroke="#00000010"
        strokeWidth="1"
      />

      {/* Favicon Design Inside - Centered in 40x40 */}
      <g transform="translate(4, 4)">
        {/* Primary Pathways (Indigo/Blue) */}
        <path d="M16 16C16 10 12 6 6 6" stroke="#4F46E5" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M16 16C16 22 20 26 26 26" stroke="#4F46E5" strokeWidth="2.5" strokeLinecap="round" />

        {/* Secondary Pathways (White) */}
        <path d="M16 16C22 16 26 12 26 6" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" opacity="0.8" />
        <path d="M16 16C10 16 6 20 6 26" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" opacity="0.8" />

        {/* Nodes */}
        <circle cx="16" cy="16" r="3.5" fill="#4F46E5" />
        <circle cx="6" cy="6" r="2.5" fill="#4F46E5" />
        <circle cx="26" cy="26" r="2.5" fill="#4F46E5" />
        <circle cx="26" cy="6" r="2" fill="#FFFFFF" />
        <circle cx="6" cy="26" r="2" fill="#FFFFFF" />
      </g>
    </svg>
  );
}
