"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { useReducedSafe as useReducedMotion } from "../fx/use-reduced";
import { Field, PasswordField } from "../forms/field";
import { AlertIcon } from "../forms/options";

/* ---------- Text field ----------
   Thin adapters over the shared field language (components/forms/field.tsx):
   settling label, focus ring, rule, inline validation, drawn check. The
   props the auth pages already pass are unchanged. */

export function AuthField({
  id,
  label,
  type = "text",
  value,
  onChange,
  placeholder,
  autoComplete,
  required,
  rightSlot,
  status,
  message,
}: {
  id: string;
  label: string;
  type?: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  autoComplete?: string;
  required?: boolean;
  rightSlot?: React.ReactNode;
  status?: "valid" | "invalid";
  message?: string;
}) {
  return (
    <Field
      id={id}
      dense
      label={label}
      type={type}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      autoComplete={autoComplete}
      required={required}
      requiredMark={false}
      labelSlot={rightSlot}
      status={status}
      message={message}
    />
  );
}

/* ---------- Password field (with show/hide) ---------- */

export function AuthPasswordField(props: {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  autoComplete?: string;
  placeholder?: string;
  rightSlot?: React.ReactNode;
  /** Show the strength hint (sign-up / new password). */
  strength?: boolean;
  status?: "valid" | "invalid";
  message?: string;
}) {
  return (
    <PasswordField
      id={props.id}
      dense
      label={props.label}
      value={props.value}
      onChange={props.onChange}
      autoComplete={props.autoComplete}
      placeholder={props.placeholder ?? "••••••••"}
      required
      requiredMark={false}
      labelSlot={props.rightSlot}
      strength={props.strength}
      status={props.status}
      message={props.message}
    />
  );
}

/* ---------- Primary submit (press + in-button progress) ---------- */

export function AuthSubmit({
  children,
  loading,
  variant = "primary",
}: {
  children: React.ReactNode;
  loading?: boolean;
  /** secondary = outlined, for when a stronger CTA sits above the form. */
  variant?: "primary" | "secondary";
}) {
  return (
    <button
      type="submit"
      disabled={loading}
      aria-busy={loading || undefined}
      className={`group btn-premium rounded-btn relative w-full h-12 overflow-hidden font-mono text-xs uppercase tracking-[0.22em] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-tone focus-visible:ring-offset-2 focus-visible:ring-offset-page-bg mt-1 disabled:cursor-not-allowed flex items-center justify-center gap-2 ${
        variant === "primary"
          ? "btn-premium-primary border border-accent bg-accent text-accent-fg"
          : "btn-premium-secondary border border-border-strong text-fg"
      }`}
    >
      <span
        className={`inline-flex items-center gap-2 transition-opacity duration-300 ${loading ? "opacity-60" : ""}`}
      >
        {children}
      </span>
      {/* While the request is out, a line sweeps along the lower edge. */}
      {loading ? <span className="fs-bar" aria-hidden="true" /> : null}
      {loading ? <span className="sr-only">Folyamatban…</span> : null}
    </button>
  );
}

/* ---------- OAuth buttons ---------- */

export function AuthOAuth({
  onGoogle,
  disabled,
}: {
  onGoogle: () => void;
  disabled?: boolean;
}) {
  return (
    <div className="grid grid-cols-1 gap-3">
      <button
        type="button"
        onClick={onGoogle}
        disabled={disabled}
        className="flex items-center justify-center gap-2.5 h-12 px-4 rounded-btn border border-border-strong text-fg text-sm font-medium hover:bg-surface-hover transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fg-dim disabled:opacity-60"
      >
        <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
          <path fill="#4285F4" d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844a4.14 4.14 0 0 1-1.796 2.716v2.259h2.908c1.702-1.567 2.684-3.875 2.684-6.615z" />
          <path fill="#34A853" d="M9 18c2.43 0 4.467-.806 5.956-2.18l-2.908-2.259c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332A8.997 8.997 0 0 0 9 18z" />
          <path fill="#FBBC05" d="M3.964 10.71A5.41 5.41 0 0 1 3.682 9c0-.593.102-1.17.282-1.71V4.958H.957A8.996 8.996 0 0 0 0 9c0 1.452.348 2.827.957 4.042l3.007-2.332z" />
          <path fill="#EA4335" d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0A8.997 8.997 0 0 0 .957 4.958L3.964 7.29C4.672 5.163 6.656 3.58 9 3.58z" />
        </svg>
        <span>Folytatás Google-fiókkal</span>
      </button>
    </div>
  );
}

/* ---------- Divider ---------- */

export function AuthDivider({ label = "vagy" }: { label?: string }) {
  return (
    <div className="flex items-center gap-4">
      <div className="h-px bg-border-strong flex-1" />
      <span className="font-mono text-[10px] tracking-[0.15em] text-fg-dim uppercase">
        {label}
      </span>
      <div className="h-px bg-border-strong flex-1" />
    </div>
  );
}

/* ---------- Alerts ---------- */

export function AuthAlert({
  kind,
  children,
}: {
  kind: "error" | "success";
  children: React.ReactNode;
}) {
  const reduce = useReducedMotion();
  const isError = kind === "error";
  return (
    <motion.div
      role="alert"
      aria-live={isError ? "assertive" : "polite"}
      // Same hidden state on server and client (an alert can be server-rendered
      // via ?error=auth); under reduced motion it simply appears.
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: reduce ? 0 : 0.32, ease: [0.22, 1, 0.36, 1] }}
      className="ff-alert"
      data-kind={kind}
    >
      <AlertIcon kind={kind} />
      <span>{children}</span>
    </motion.div>
  );
}

/* ---------- Drawn confirmation mark ----------
   The closing icon of a finished auth step (mail sent, link sent, password
   saved). The frame and the glyph draw in; nothing else moves. */

const MARKS = {
  mail: ["M3 6h18v12H3z", "M3 7.5l9 5.5 9-5.5"],
  sent: ["M21 3 10.5 13.5", "M21 3l-6.6 18-3.9-7.5L3 9.6 21 3z"],
  check: ["M19.5 6.5 9 17l-4.5-4.5"],
} as const;

export function AuthDoneMark({ kind }: { kind: keyof typeof MARKS }) {
  const reduce = useReducedMotion();
  return (
    <div className="flex justify-center py-2">
      <svg
        width="56"
        height="56"
        viewBox="0 0 56 56"
        fill="none"
        stroke="var(--color-accent-tone)"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <motion.rect
          x="0.5"
          y="0.5"
          width="55"
          height="55"
          stroke="var(--color-border-hover)"
          strokeWidth="1"
          initial={reduce ? false : { pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        />
        <g transform="translate(15 15) scale(1.0833)" strokeWidth="1.4">
          {MARKS[kind].map((d, i) => (
            <motion.path
              key={d}
              d={d}
              initial={reduce ? false : { pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.35 + i * 0.25 }}
            />
          ))}
        </g>
      </svg>
    </div>
  );
}
