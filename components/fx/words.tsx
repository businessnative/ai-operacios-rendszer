import * as React from "react";

/**
 * fxWords — wraps every word of a heading in <span class="fx-w" style="--i:n">
 * so the parent can reveal it word by word:
 *
 *   <h2 data-fx="words">{fxWords(title)}</h2>
 *
 * Works on plain strings and on nested nodes (e.g. a muted <span> inside the
 * title). Pure render — safe in server components.
 */
export function fxWords(node: React.ReactNode): React.ReactNode {
  const counter = { i: 0 };
  return split(node, counter);
}

function split(node: React.ReactNode, counter: { i: number }): React.ReactNode {
  if (typeof node === "string" || typeof node === "number") {
    const parts = String(node).split(/(\s+)/);
    return parts.map((part, k) => {
      if (part === "") return null;
      if (/^\s+$/.test(part)) return " ";
      const i = counter.i++;
      return (
        <span key={`w${i}-${k}`} className="fx-w" style={{ "--i": i } as React.CSSProperties}>
          {part}
        </span>
      );
    });
  }
  if (Array.isArray(node)) {
    return node.map((child, k) => (
      <React.Fragment key={k}>{split(child, counter)}</React.Fragment>
    ));
  }
  if (React.isValidElement(node)) {
    const el = node as React.ReactElement<{ children?: React.ReactNode }>;
    if (el.props.children === undefined) return el;
    return React.cloneElement(el, undefined, split(el.props.children, counter));
  }
  return node;
}
