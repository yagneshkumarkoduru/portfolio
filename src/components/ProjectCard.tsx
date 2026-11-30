import { Link } from "react-router-dom";
import type { Project } from "../data/content";
import { projectIndex, projectKinds } from "../lib/derived";
import { EvidenceBadge, KindPip } from "./Evidence";
import { Tick } from "./Tick";

export function ProjectCard({ project, headingLevel = 3, featured = false }: { project: Project; headingLevel?: 2 | 3; featured?: boolean }) {
  const lead = project.results[0];
  const kinds = projectKinds(project);
  const H = headingLevel === 2 ? "h2" : "h3";
  return (
    <article className="sheet" data-reveal>
      <div className="sheet-top">
        <span className="label">{projectIndex(project)} · {project.domain}</span>
        <span className="label">{project.year}</span>
      </div>
      <div className="sheet-head">
        <H className="sheet-title">
          <Link to={`/work/${project.id}`}>{project.title}</Link>
        </H>
        <p className="sheet-name">{project.name}</p>
      </div>
      <div className="sheet-result">
        <div className="sheet-result-row">
          <span className="label">Lead result</span>
          <EvidenceBadge kind={lead.kind} />
        </div>
        <Tick value={lead.value} className="sheet-value num" />
        <p>{lead.label}</p>
        {featured && project.results.length > 1 && (
          <ul className="sheet-more">
            {project.results.slice(1).map((r) => (
              <li key={r.value + r.label}>
                <span className="num">{r.value}</span>
                <KindPip kind={r.kind} />
                <span className="sheet-more-label">{r.label}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
      <div className="sheet-foot">
        <span className={`access access--${project.access}`}>
          {project.access === "public" ? "Public code" : "Code on request"}
          {project.tests ? ` · ${project.tests}` : ""}
        </span>
        <span className="kinds">
          <span className="sr-only">Evidence kinds in this project:</span>
          {kinds.map((k) => <KindPip key={k} kind={k} />)}
        </span>
      </div>
    </article>
  );
}
