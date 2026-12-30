import * as React from "react";
import { cn } from "./cn";
import { AccentLine } from "./accent-line";
import { Eyebrow } from "./eyebrow";
import { fxWords } from "../fx/words";

export interface SectionHeaderProps {
  eyebrow?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  align?: "center" | "left";
  className?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "center",
  className,
}: SectionHeaderProps) {
  const isCenter = align === "center";
  return (
    <div
      className={cn(
        "flex flex-col gap-6",
        isCenter ? "items-center text-center" : "items-start text-left",
        className,
      )}
    >
      <div data-fx="line" className="w-16">
        <AccentLine className="w-16 !bg-[var(--fx-accent-line)]" />
      </div>
      {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
      <h2 data-fx="words" className="type-h2 text-fg max-w-3xl">
        {fxWords(title)}
      </h2>
      {description ? (
        <p
          className={cn(
            "type-body text-fg-muted max-w-2xl",
            isCenter ? "mx-auto" : "",
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
