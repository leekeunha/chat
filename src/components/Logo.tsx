'use client';

import Link from 'next/link';

export default function Logo() {
  return (
    <Link
      href="/"
      className="flex items-center gap-2 font-bold text-xl text-indigo-600 hover:text-indigo-700 transition-colors"
    >
      <svg
        width="28"
        height="28"
        viewBox="0 0 28 28"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <rect width="28" height="28" rx="8" fill="currentColor" />
        <path
          d="M7 9h14M7 14h10M7 19h8"
          stroke="white"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
      Chat
    </Link>
  );
}
