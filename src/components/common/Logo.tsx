import type { SVGProps } from 'react';

export function Logo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M2 13.2c0-2.1 1.2-3.8 3-4.5v-3.7h1" />
      <path d="M6 8.8c0-2.1 1.2-3.8 3-4.5v-1.3h1" />
      <path d="M10 6c0-2.1 1.2-3.8 3-4.5V1h1" />
      <path d="M5 22v-4.8" />
      <path d="M9 22v-7.8" />
      <path d="M13 22v-10.8" />
      <path d="M17 22v-13.8" />
      <path d="m22 7.2-4.6 4.6" />
      <path d="m14 15.2-3.4 3.4" />
      <circle cx="19" cy="5" r="1" />
      <path d="m7 12.2-2.8 2.8" />
    </svg>
  );
}
