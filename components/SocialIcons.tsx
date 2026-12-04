import React from "react";

export function LeetCodeIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M16.5 4.5 9.5 11.5a3.5 3.5 0 0 0 0 5l2 2a3.5 3.5 0 0 0 5 0l3.5-3.5" />
      <path d="M12.5 8.5 16 5" />
      <path d="M11 14h8" />
    </svg>
  );
}

export function GeeksforGeeksIcon({
  className = "w-5 h-5",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M11 8.5a4.5 4.5 0 1 0 0 7H7.5" />
      <path d="M13 8.5a4.5 4.5 0 1 1 0 7h3.5" />
      <path d="M8.5 12h7" />
    </svg>
  );
}
