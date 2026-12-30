import * as React from "react";

/**
 * Sidebar icons. Each has one `data-part` detail that answers the hover of its
 * `.dash-nav` link (see styles/fx-dashboard.css): a small shift or turn and the
 * accent stroke, never a bounce.
 */

interface IconProps {
  active?: boolean;
}

function Svg({ active, children }: IconProps & { children: React.ReactNode }) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={active ? 1.9 : 1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="dash-ico shrink-0 overflow-visible"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

export function HomeIcon({ active }: IconProps) {
  return (
    <Svg active={active}>
      <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
      <polyline data-part="y" points="9 22 9 13 15 13 15 22" />
    </Svg>
  );
}

export function AgentsIcon({ active }: IconProps) {
  return (
    <Svg active={active}>
      <rect x="4" y="4" width="16" height="16" rx="2" />
      <path data-part="x" d="M9 9h5M9 13h5M9 17h3" />
    </Svg>
  );
}

export function ProfilesIcon({ active }: IconProps) {
  return (
    <Svg active={active}>
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
      <circle data-part="y" cx="12" cy="7" r="4" />
    </Svg>
  );
}

export function AccountsIcon({ active }: IconProps) {
  return (
    <Svg active={active}>
      <path data-part="in-a" d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
      <path data-part="in-b" d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
    </Svg>
  );
}

export function BillingIcon({ active }: IconProps) {
  return (
    <Svg active={active}>
      <rect x="1" y="4" width="22" height="16" rx="2" />
      <line data-part="down" x1="1" y1="10" x2="23" y2="10" />
    </Svg>
  );
}

export function SettingsIcon({ active }: IconProps) {
  return (
    <Svg active={active}>
      <circle cx="12" cy="12" r="3" />
      <path
        data-part="spin"
        d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"
      />
    </Svg>
  );
}

export function LogoutIcon() {
  return (
    <Svg>
      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
      <g data-part="x">
        <polyline points="16 17 21 12 16 7" />
        <line x1="21" y1="12" x2="9" y2="12" />
      </g>
    </Svg>
  );
}
