import { principles } from "../data/content";

export function Principles({ headingLevel = 3 }: { headingLevel?: 3 | 4 }) {
  const H = headingLevel === 4 ? "h4" : "h3";
  return (
    <ol className="principles">
      {principles.map((p, i) => (
        <li className="principle" key={p.title} data-reveal>
          <span className="num" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
          <H>{p.title}</H>
          <p>{p.body}</p>
        </li>
      ))}
    </ol>
  );
}
