import { evidenceKinds } from "../data/content";
import { allResults, kindOrder, resultCountByKind } from "../lib/derived";
import { EvidenceBadge } from "./Evidence";

/** Legend plus a stacked bar of how every result on the site is labelled. */
export function EvidenceLegend() {
  const total = allResults.length;
  return (
    <div className="legend">
      <figure className="legend-bar" data-reveal>
        <figcaption className="label">Results on this site, by evidence kind</figcaption>
        <div className="legend-bar-track" aria-hidden="true">
          {kindOrder.map((k) => (
            <div
              key={k}
              className={`legend-bar-seg ev--${k}`}
              style={{ flex: `${resultCountByKind[k]} 1 0` }}
            >
              {resultCountByKind[k]}
              {resultCountByKind[k] / total >= 0.12 && <span>&nbsp;{evidenceKinds[k].label.toLowerCase()}</span>}
            </div>
          ))}
        </div>
        <p className="sr-only">
          {kindOrder.map((k) => `${evidenceKinds[k].label}: ${resultCountByKind[k]}`).join(", ")} of {total} results.
        </p>
        <div className="legend-bar-caption label" aria-hidden="true">
          <span>{total} results across all projects</span>
          <span>Width ∝ count</span>
        </div>
      </figure>
      <ul className="legend-items">
        {kindOrder.map((k) => (
          <li className="legend-item" key={k} data-reveal>
            <EvidenceBadge kind={k} size="lg" />
            <p>{evidenceKinds[k].description}</p>
            <span className="count">{resultCountByKind[k]} of {total} results</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
