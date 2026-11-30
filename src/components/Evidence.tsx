import { evidenceKinds, type EvidenceKind } from "../data/content";

/** Shape per kind, so the badge never relies on colour alone. */
export function KindGlyph({ kind, className = "ev-glyph" }: { kind: EvidenceKind; className?: string }) {
  const common = { className, viewBox: "0 0 10 10", "aria-hidden": true, focusable: false } as const;
  switch (kind) {
    case "measured":
      return <svg {...common}><circle cx="5" cy="5" r="4" fill="currentColor" /></svg>;
    case "simulation":
      return <svg {...common}><path d="M0.6 5 C 2 0.8, 3.4 0.8, 5 5 S 8 9.2, 9.4 5" fill="none" stroke="currentColor" strokeWidth="1.6" /></svg>;
    case "model":
      return <svg {...common}><path d="M5 1 L9.2 9 H0.8 Z" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" /></svg>;
    case "synthetic":
      return <svg {...common}><rect x="2" y="2" width="6" height="6" transform="rotate(45 5 5)" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="2 1.4" /></svg>;
  }
}

export function EvidenceBadge({ kind, size }: { kind: EvidenceKind; size?: "lg" }) {
  const info = evidenceKinds[kind];
  return (
    <span className={`ev ev--${kind}${size ? ` ev--${size}` : ""}`} title={info.description}>
      <KindGlyph kind={kind} />
      {info.label}
    </span>
  );
}

/** Small glyph-only marker; always paired with an accessible name. */
export function KindPip({ kind }: { kind: EvidenceKind }) {
  return (
    <span className={`ev--${kind}`} style={{ display: "inline-flex" }} title={evidenceKinds[kind].label}>
      <KindGlyph kind={kind} className="kind-pip" />
      <span className="sr-only">{evidenceKinds[kind].label}</span>
    </span>
  );
}
