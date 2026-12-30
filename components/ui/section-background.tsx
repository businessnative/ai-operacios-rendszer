"use client";

import * as React from "react";

/**
 * Static decorative background for content sections — no motion.
 * All elements are positioned at EDGES and CORNERS — never centered —
 * so they never overlap with text content.
 * 3 variants alternate between sections for visual variety.
 */
export function SectionBackground({
  variant = "default",
}: {
  variant?: "default" | "alt" | "minimal";
}) {
  if (variant === "default") {
    // Top-left and bottom-right quarter arcs — static decorative arcs, no motion
    return (
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none overflow-hidden"
      >
        {/* Top-left arc */}
        <svg
          className="absolute top-0 left-0 w-[120px] h-[120px]"
          viewBox="0 0 120 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M 0 60 A 60 60 0 0 1 60 0"
            stroke="white"
            strokeOpacity="0.04"
            strokeWidth="0.5"
          />
          <path
            d="M 0 40 A 40 40 0 0 1 40 0"
            stroke="white"
            strokeOpacity="0.03"
            strokeWidth="0.5"
          />
        </svg>
        {/* Bottom-right arc */}
        <svg
          className="absolute bottom-0 right-0 w-[120px] h-[120px]"
          viewBox="0 0 120 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M 120 60 A 60 60 0 0 1 60 120"
            stroke="white"
            strokeOpacity="0.04"
            strokeWidth="0.5"
          />
          <path
            d="M 120 80 A 40 40 0 0 1 80 120"
            stroke="white"
            strokeOpacity="0.03"
            strokeWidth="0.5"
          />
        </svg>
      </div>
    );
  }

  if (variant === "alt") {
    // Left edge: vertical dashed line top to 40%. Right edge: 60% to bottom.
    return (
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none overflow-hidden"
      >
        {/* Left edge dashed line */}
        <svg
          className="absolute top-0 left-[60px] h-[40%] w-px"
          viewBox="0 0 1 200"
          preserveAspectRatio="none"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <line
            x1="0.5"
            y1="0"
            x2="0.5"
            y2="200"
            stroke="white"
            strokeOpacity="0.03"
            strokeWidth="1"
            strokeDasharray="4 12"
          />
        </svg>
        {/* Right edge dashed line */}
        <svg
          className="absolute bottom-0 right-[60px] h-[40%] w-px"
          viewBox="0 0 1 200"
          preserveAspectRatio="none"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <line
            x1="0.5"
            y1="0"
            x2="0.5"
            y2="200"
            stroke="white"
            strokeOpacity="0.03"
            strokeWidth="1"
            strokeDasharray="4 12"
          />
        </svg>
      </div>
    );
  }

  // minimal: small static dots in corners, no motion
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 pointer-events-none overflow-hidden"
    >
      {/* Top-right corner dots */}
      <svg
        className="absolute top-[60px] right-[60px] w-[40px] h-[40px]"
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle cx="20" cy="0" r="1.5" fill="white" fillOpacity="0.04" />
        <circle cx="40" cy="20" r="1.5" fill="white" fillOpacity="0.04" />
      </svg>
      {/* Bottom-left corner dots */}
      <svg
        className="absolute bottom-[60px] left-[60px] w-[40px] h-[40px]"
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle cx="0" cy="20" r="1.5" fill="white" fillOpacity="0.04" />
        <circle cx="20" cy="40" r="1.5" fill="white" fillOpacity="0.04" />
      </svg>
    </div>
  );
}
