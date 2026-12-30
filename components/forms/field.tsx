"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useReducedSafe as useReducedMotion } from "../fx/use-reduced";
import { cn } from "../ui/cn";

/**
 * Field — the one field language shared by every form on the site (contact,
 * questionnaire, onboarding, auth). Styles: styles/fx-forms.css (`.ff-*`).
 *
 *  - a real <label> that rests inside the empty field and settles above it on
 *    focus / fill (pure CSS, so autofill and no-JS resolve correctly);
 *  - `.fx-field` focus ring + a rule that draws in under the field;
 *  - inline validation that appears on blur with a short motion, clears live
 *    as soon as the value is fixed, and uses the error colour + icon + text;
 *  - a check that draws when the value is accepted.
 *
 * The validation here is feedback only. It never blocks anything: each form
 * keeps its own submit / step gating exactly as it was.
 */

const EASE = [0.22, 1, 0.36, 1] as const;

// Same shape the lead endpoint accepts (app/api/lead/route.ts), so the inline
// hint and the server never disagree about what a usable address is.
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const FIELD_MESSAGES = {
  missing: "Ezt a mezőt kérjük, töltsd ki.",
  email: "Kérlek, adj meg egy érvényes e-mail-címet.",
  url: "Teljes címet adj meg, például https://pelda.hu",
  invalid: "Ez az érték így nem megfelelő.",
} as const;

type FieldState = "idle" | "valid" | "invalid";

interface FieldBaseProps {
  id: string;
  label: React.ReactNode;
  value: string;
  onChange: (value: string) => void;
  required?: boolean;
  /** Show the asterisk after the label (defaults to `required`). */
  requiredMark?: boolean;
  /** Compact label register (auth, onboarding). */
  dense?: boolean;
  /** Keep the label above the field at all times. */
  floating?: boolean;
  placeholder?: string;
  autoComplete?: string;
  name?: string;
  /** Rendered at the right end of the label row (e.g. "forgot password"). */
  labelSlot?: React.ReactNode;
  /** Interactive element inside the field, on the right (password toggle). */
  adornment?: React.ReactNode;
  /** Parent-controlled verdict; overrides the built-in check. */
  status?: "valid" | "invalid";
  /** Message shown with an `invalid` status (or instead of the built-in one). */
  message?: string;
  /** Draw the check when the value passes the built-in test (default true). */
  validMark?: boolean;
  /** Extra content under the field (strength meter, helper). */
  below?: React.ReactNode;
  /** id of extra descriptive content for assistive tech. */
  describedBy?: string;
  className?: string;
}

export interface FieldProps extends FieldBaseProps {
  type?: string;
  inputMode?: React.HTMLAttributes<HTMLInputElement>["inputMode"];
  onKeyDown?: React.KeyboardEventHandler<HTMLInputElement>;
}

export interface TextareaFieldProps extends FieldBaseProps {
  rows?: number;
  onKeyDown?: React.KeyboardEventHandler<HTMLTextAreaElement>;
}

function useFieldState(
  ref: React.RefObject<HTMLInputElement | HTMLTextAreaElement | null>,
  { value, required, type, status, message, validMark = true }: {
    value: string;
    required?: boolean;
    type?: string;
    status?: "valid" | "invalid";
    message?: string;
    validMark?: boolean;
  },
) {
  const [touched, setTouched] = React.useState(false);
  const [focused, setFocused] = React.useState(false);
  const [problem, setProblem] = React.useState<keyof typeof FIELD_MESSAGES | null>(null);

  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const empty = value.trim() === "";
    if (required && empty) setProblem("missing");
    else if (!empty && type === "email" && !EMAIL_RE.test(value.trim())) setProblem("email");
    else if (!empty && !el.validity.valid) setProblem(type === "url" ? "url" : "invalid");
    else setProblem(null);
  }, [ref, value, required, type]);

  const filled = value.trim() !== "";
  let state: FieldState = "idle";
  if (status) state = status;
  else if (touched && problem) state = "invalid";
  else if (validMark && filled && !problem && !focused) state = "valid";

  const text =
    state === "invalid" ? (message ?? (problem ? FIELD_MESSAGES[problem] : FIELD_MESSAGES.invalid)) : "";

  return {
    state,
    filled,
    text,
    onFocus: () => setFocused(true),
    onBlur: () => {
      setFocused(false);
      setTouched(true);
    },
  };
}

function FieldFrame({
  id,
  label,
  required,
  requiredMark,
  dense,
  floating = true,
  multiline,
  labelSlot,
  adornment,
  below,
  className,
  state,
  filled,
  text,
  children,
}: Pick<
  FieldBaseProps,
  "id" | "label" | "required" | "requiredMark" | "dense" | "floating" | "labelSlot" | "adornment" | "below" | "className"
> & {
  multiline?: boolean;
  state: FieldState;
  filled: boolean;
  text: string;
  children: React.ReactNode;
}) {
  const reduce = useReducedMotion();
  const showMark = requiredMark ?? required;
  return (
    <div
      className={cn("ff", className)}
      data-float={floating ? "" : undefined}
      data-dense={dense ? "" : undefined}
      data-multiline={multiline ? "" : undefined}
      data-filled={filled ? "" : undefined}
      data-state={state}
      data-adorn={adornment ? "2" : "1"}
      data-adorned={adornment ? "" : undefined}
    >
      <div className="ff-top">
        <label htmlFor={id} className="ff-label">
          {label}
          {showMark ? (
            <span className="ff-req" aria-hidden="true">
              *
            </span>
          ) : null}
        </label>
        {labelSlot}
      </div>
      <div className="ff-control">
        {children}
        <span className="ff-rule-clip" aria-hidden="true">
          <span className="ff-rule" />
        </span>
        <span className="ff-adorn">
          {adornment}
          <svg className="ff-check" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path
              d="M3.2 8.6l3.1 3 6.5-7.2"
              pathLength={1}
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      </div>
      {/* Polite live region: stays mounted so the message is announced when it
          appears, without stealing focus. */}
      <div id={`${id}-msg`} aria-live="polite">
        <AnimatePresence initial={false}>
          {text ? (
            <motion.p
              key="msg"
              initial={reduce ? false : { height: 0, opacity: 0, y: -4 }}
              animate={{ height: "auto", opacity: 1, y: 0 }}
              exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0, y: -4 }}
              transition={{ duration: 0.28, ease: EASE }}
              className="overflow-hidden"
            >
              <span className="ff-msg">
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <circle cx="8" cy="8" r="6.4" stroke="currentColor" strokeWidth="1.3" />
                  <path d="M8 4.8v3.8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                  <circle cx="8" cy="11" r="0.85" fill="currentColor" />
                </svg>
                <span>{text}</span>
              </span>
            </motion.p>
          ) : null}
        </AnimatePresence>
      </div>
      {below}
    </div>
  );
}

function describe(id: string, state: FieldState, describedBy?: string) {
  const ids = [state === "invalid" ? `${id}-msg` : null, describedBy].filter(Boolean);
  return ids.length ? ids.join(" ") : undefined;
}

export function Field({
  id,
  label,
  value,
  onChange,
  type = "text",
  required,
  requiredMark,
  dense,
  floating,
  placeholder,
  autoComplete,
  inputMode,
  name,
  labelSlot,
  adornment,
  status,
  message,
  validMark,
  below,
  describedBy,
  onKeyDown,
  className,
}: FieldProps) {
  const ref = React.useRef<HTMLInputElement>(null);
  const f = useFieldState(ref, { value, required, type, status, message, validMark });
  return (
    <FieldFrame
      id={id}
      label={label}
      required={required}
      requiredMark={requiredMark}
      dense={dense}
      floating={floating}
      labelSlot={labelSlot}
      adornment={adornment}
      below={below}
      className={className}
      state={f.state}
      filled={f.filled}
      text={f.text}
    >
      <input
        ref={ref}
        id={id}
        name={name}
        type={type}
        required={required}
        aria-required={required || undefined}
        aria-invalid={f.state === "invalid" || undefined}
        aria-describedby={describe(id, f.state, describedBy)}
        autoComplete={autoComplete}
        inputMode={inputMode}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onFocus={f.onFocus}
        onBlur={f.onBlur}
        onKeyDown={onKeyDown}
        // A non-empty placeholder is what drives the resting / settled label.
        placeholder={placeholder || " "}
        className="ff-input fx-field"
      />
    </FieldFrame>
  );
}

export function TextareaField({
  id,
  label,
  value,
  onChange,
  required,
  requiredMark,
  dense,
  floating,
  placeholder,
  autoComplete,
  name,
  labelSlot,
  status,
  message,
  validMark,
  below,
  describedBy,
  rows = 4,
  onKeyDown,
  className,
}: TextareaFieldProps) {
  const ref = React.useRef<HTMLTextAreaElement>(null);
  const f = useFieldState(ref, { value, required, status, message, validMark });
  return (
    <FieldFrame
      id={id}
      label={label}
      required={required}
      requiredMark={requiredMark}
      dense={dense}
      floating={floating}
      multiline
      labelSlot={labelSlot}
      below={below}
      className={className}
      state={f.state}
      filled={f.filled}
      text={f.text}
    >
      <textarea
        ref={ref}
        id={id}
        name={name}
        required={required}
        aria-required={required || undefined}
        aria-invalid={f.state === "invalid" || undefined}
        aria-describedby={describe(id, f.state, describedBy)}
        autoComplete={autoComplete}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onFocus={f.onFocus}
        onBlur={f.onBlur}
        onKeyDown={onKeyDown}
        placeholder={placeholder || " "}
        rows={rows}
        className="ff-input fx-field"
      />
    </FieldFrame>
  );
}

/* ── Select ──────────────────────────────────────────────────────────────── */

export function SelectField({
  id,
  label,
  value,
  onChange,
  required,
  requiredMark,
  dense,
  name,
  className,
  children,
}: Pick<
  FieldBaseProps,
  "id" | "label" | "value" | "onChange" | "required" | "requiredMark" | "dense" | "name" | "className"
> & { children: React.ReactNode }) {
  const filled = value !== "";
  return (
    <div
      className={cn("ff", className)}
      data-dense={dense ? "" : undefined}
      data-filled={filled ? "" : undefined}
      data-state={filled ? "valid" : "idle"}
      data-adorn="2"
    >
      <div className="ff-top">
        <label htmlFor={id} className="ff-label">
          {label}
          {(requiredMark ?? required) ? (
            <span className="ff-req" aria-hidden="true">
              *
            </span>
          ) : null}
        </label>
      </div>
      <div className="ff-control">
        <select
          id={id}
          name={name}
          required={required}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="ff-input fx-field"
        >
          {children}
        </select>
        <span className="ff-rule-clip" aria-hidden="true">
          <span className="ff-rule" />
        </span>
        <span className="ff-adorn" aria-hidden="true">
          <svg className="ff-check" viewBox="0 0 16 16" fill="none">
            <path
              d="M3.2 8.6l3.1 3 6.5-7.2"
              pathLength={1}
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none" className="mr-1.5 text-fg-dim">
            <path d="M2 4l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </div>
    </div>
  );
}

/* ── Password ────────────────────────────────────────────────────────────── */

/** Client-side heuristic, 0–4. A hint for the visitor — it gates nothing. */
export function passwordScore(pw: string): number {
  if (!pw) return 0;
  let score = 0;
  if (pw.length >= 8) score++;
  if (pw.length >= 12) score++;
  const kinds = [/[a-záéíóöőúüű]/, /[A-ZÁÉÍÓÖŐÚÜŰ]/, /\d/, /[^\p{L}\d]/u].filter((r) => r.test(pw)).length;
  if (kinds >= 2) score++;
  if (kinds >= 3 && pw.length >= 10) score++;
  if (pw.length < 8) score = Math.min(score, 1);
  return Math.max(1, Math.min(4, score));
}

const STRENGTH_LABELS = ["", "Gyenge", "Közepes", "Jó", "Erős"] as const;

export function PasswordStrength({ id, value }: { id: string; value: string }) {
  const score = passwordScore(value);
  return (
    <div id={id} className="mt-2.5 flex items-center gap-3">
      <div className="ff-strength flex-1" aria-hidden="true">
        {[1, 2, 3, 4].map((n) => (
          <span key={n} data-on={score >= n ? "" : undefined} />
        ))}
      </div>
      <p className="w-[9.5rem] text-right font-mono text-[10px] uppercase tracking-[0.14em] text-fg-dim">
        <span className="sr-only">Jelszó erőssége, tájékoztató becslés. </span>
        {score ? (
          <>
            <span aria-hidden="true">Becslés · </span>
            <span className={score >= 3 ? "text-accent-tone" : "text-fg-muted"}>{STRENGTH_LABELS[score]}</span>
          </>
        ) : (
          <span aria-hidden="true">Erősség · becslés</span>
        )}
      </p>
    </div>
  );
}

export function PasswordField({
  strength,
  ...props
}: Omit<FieldProps, "type" | "adornment" | "below"> & {
  /** Show the strength hint under the field. */
  strength?: boolean;
}) {
  const [show, setShow] = React.useState(false);
  const meterId = `${props.id}-strength`;
  return (
    <Field
      // A password is only "accepted" when the page says so (e.g. long enough,
      // or matching its confirmation) — never just because it is non-empty.
      validMark={false}
      {...props}
      type={show ? "text" : "password"}
      describedBy={strength ? meterId : props.describedBy}
      adornment={
        <button
          type="button"
          onClick={() => setShow((v) => !v)}
          className="ff-eye"
          data-on={show ? "" : undefined}
          aria-label={show ? "Jelszó elrejtése" : "Jelszó megjelenítése"}
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
            <circle className="ff-eye-pupil" cx="12" cy="12" r="3" />
            <path className="ff-eye-slash" pathLength={1} d="M3.5 3.5l17 17" />
          </svg>
        </button>
      }
      below={strength ? <PasswordStrength id={meterId} value={props.value} /> : undefined}
    />
  );
}
