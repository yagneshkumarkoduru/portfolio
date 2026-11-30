import { Link, useParams } from "react-router-dom";
import { profile, projects } from "../data/content";
import { EvidenceBadge } from "../components/Evidence";
import { projectIndex, projectKinds } from "../lib/derived";
import { useDocumentTitle } from "../lib/useDocumentTitle";
import NotFound from "./NotFound";

export default function Project() {
  const { id } = useParams();
  const i = projects.findIndex((p) => p.id === id);
  const project = projects[i];
  useDocumentTitle(project ? `${project.title}: ${project.name}` : "Page not found");
  if (!project) return <NotFound />;

  const prev = projects[(i - 1 + projects.length) % projects.length];
  const next = projects[(i + 1) % projects.length];

  const sections = [
    { id: "problem", title: "Problem" },
    { id: "approach", title: "Approach" },
    { id: "results", title: "Results" },
    ...(project.negative ? [{ id: "negative", title: "What did not work" }] : []),
    { id: "boundary", title: "What this does not show yet" },
    { id: "stack", title: "Stack and code" },
  ];
  const num = (sid: string) => String(sections.findIndex((s) => s.id === sid) + 1).padStart(2, "0");

  const repoName = project.repo?.replace(/^https:\/\/github\.com\//, "");

  return (
    <article>
      <header className="project-head">
        <div className="wrap">
          <nav aria-label="Breadcrumb" className="crumbs label">
            <Link to="/work">Work</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{projectIndex(project)} {project.title}</span>
          </nav>
          <div className="grid" style={{ marginTop: "clamp(16px, 3vw, 40px)" }}>
            <div className="project-title-block">
              <h1 className="display rise" style={{ ["--d" as string]: 0 }}>{project.title}</h1>
              <p className="sub rise" style={{ ["--d" as string]: 1 }}>{project.name}</p>
              <p className="one rise" style={{ ["--d" as string]: 2 }}>{project.oneLine}</p>
            </div>
            <dl className="spec rise" style={{ ["--d" as string]: 2 }}>
              <div><dt>Domain</dt><dd>{project.domain}</dd></div>
              <div><dt>Year</dt><dd className="mono">{project.year}</dd></div>
              <div><dt>Evidence</dt><dd>{projectKinds(project).map((k) => <EvidenceBadge key={k} kind={k} />)}</dd></div>
              {project.tests && <div><dt>Tests</dt><dd className="mono">{project.tests}</dd></div>}
              <div>
                <dt>Code</dt>
                <dd>
                  {project.repo ? (
                    <a href={project.repo} target="_blank" rel="noopener noreferrer" className="mono">
                      {repoName} ↗<span className="sr-only"> (GitHub, opens in a new tab)</span>
                    </a>
                  ) : (
                    <span>Available on request</span>
                  )}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </header>

      <div className="project-body wrap">
        <div className="grid">
          <aside className="toc" aria-label="On this page">
            <nav aria-labelledby="toc-title">
              <span className="label" id="toc-title">On this page</span>
              <ol>
                {sections.map((s, n) => (
                  <li key={s.id}>
                    <a href={`#${s.id}`} className={s.id === "negative" ? "is-neg" : undefined}>
                      <span>{String(n + 1).padStart(2, "0")}</span>{s.title}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          </aside>

          <div className="project-sections">
            <section className="psec" id="problem" aria-labelledby="h-problem" data-reveal>
              <div className="psec-head"><span className="num">{num("problem")}</span><h2 id="h-problem">Problem</h2></div>
              <div className="psec-body"><p>{project.problem}</p></div>
            </section>

            <section className="psec" id="approach" aria-labelledby="h-approach" data-reveal>
              <div className="psec-head"><span className="num">{num("approach")}</span><h2 id="h-approach">Approach</h2></div>
              <div className="psec-body">
                <ol className="steps">{project.approach.map((a) => <li key={a}>{a}</li>)}</ol>
              </div>
            </section>

            <section className="psec" id="results" aria-labelledby="h-results">
              <div className="psec-head"><span className="num">{num("results")}</span><h2 id="h-results">Results</h2></div>
              <div className="psec-body psec-body--wide">
                <table className="results" role="table">
                  <caption className="sr-only">Results for {project.title}, each with its evidence kind and source file</caption>
                  <thead>
                    <tr role="row"><th scope="col" role="columnheader">Value</th><th scope="col" role="columnheader">Result</th><th scope="col" role="columnheader">Evidence</th><th scope="col" role="columnheader">Source</th></tr>
                  </thead>
                  <tbody>
                    {project.results.map((r) => (
                      <tr key={r.value + r.label} role="row">
                        <td className="r-value" role="cell">{r.value}</td>
                        <td className="r-label" role="cell">{r.label}</td>
                        <td className="r-kind" role="cell"><EvidenceBadge kind={r.kind} /></td>
                        <td className="r-source" role="cell">{r.source}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {project.negative && (
              <section className="psec" id="negative" aria-labelledby="h-negative" data-reveal>
                <div className="psec-head"><span className="num">{num("negative")}</span><h2 id="h-negative">What did not work</h2></div>
                <div className="psec-body psec-body--wide">
                  <div className="negative">
                    <span className="label negative-label">Negative result · kept on the record</span>
                    <p>{project.negative}</p>
                  </div>
                </div>
              </section>
            )}

            <section className="psec" id="boundary" aria-labelledby="h-boundary" data-reveal>
              <div className="psec-head"><span className="num">{num("boundary")}</span><h2 id="h-boundary">What this does not show yet</h2></div>
              <div className="psec-body">
                <ul className="boundary">{project.boundary.map((b) => <li key={b}>{b}</li>)}</ul>
              </div>
            </section>

            <section className="psec" id="stack" aria-labelledby="h-stack" data-reveal>
              <div className="psec-head"><span className="num">{num("stack")}</span><h2 id="h-stack">Stack and code</h2></div>
              <div className="psec-body psec-body--wide">
                <ul className="stack" aria-label="Tools and languages">{project.stack.map((s) => <li key={s}>{s}</li>)}</ul>
                <div className="repo-row">
                  {project.repo ? (
                    <a className="btn" href={project.repo} target="_blank" rel="noopener noreferrer">
                      View the repository on GitHub <span className="arrow" aria-hidden="true">↗</span><span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  ) : (
                    <>
                      <span className="on-request">Code available on request</span>
                      <a className="btn btn--ghost" href={`${profile.links.email}?subject=${encodeURIComponent(`Code request: ${project.title}`)}`}>Ask for the code by email <span className="arrow" aria-hidden="true">→</span></a>
                    </>
                  )}
                  {project.tests && <span className="label">{project.tests} in the repository</span>}
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>

      <nav className="pager" aria-label="More projects">
        <div className="wrap grid">
          <Link to={`/work/${prev.id}`} rel="prev">
            <span className="label">← Previous project · {projectIndex(prev)}</span>
            <strong>{prev.title}</strong>
            <span className="pname">{prev.name}</span>
          </Link>
          <Link to={`/work/${next.id}`} rel="next">
            <span className="label">Next project · {projectIndex(next)} →</span>
            <strong>{next.title}</strong>
            <span className="pname">{next.name}</span>
          </Link>
        </div>
      </nav>
    </article>
  );
}
