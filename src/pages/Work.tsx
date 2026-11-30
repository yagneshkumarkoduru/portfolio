import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { evidenceKinds, projects, type EvidenceKind } from "../data/content";
import { ProjectCard } from "../components/ProjectCard";
import { KindGlyph } from "../components/Evidence";
import { domains, kindOrder, projectKinds } from "../lib/derived";
import { useDocumentTitle } from "../lib/useDocumentTitle";

export default function Work() {
  useDocumentTitle("Work");
  const [params, setParams] = useSearchParams();
  const domainParam = params.get("domain");
  const kindParam = params.get("evidence");
  const domain = domains.find((d) => d === domainParam) ?? null;
  const kind = kindOrder.find((k) => k === kindParam) ?? null;

  const set = (key: "domain" | "evidence", value: string | null) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value); else next.delete(key);
    setParams(next, { replace: true, preventScrollReset: true });
  };

  const matchesDomain = (d: string | null) => (p: (typeof projects)[number]) => !d || p.domain === d;
  const matchesKind = (k: EvidenceKind | null) => (p: (typeof projects)[number]) => !k || projectKinds(p).includes(k);

  const shown = useMemo(() => projects.filter(matchesDomain(domain)).filter(matchesKind(kind)), [domain, kind]);
  const filtered = Boolean(domain || kind);

  return (
    <>
      <header className="page-head">
        <div className="wrap grid">
          <span className="label">Index · {projects.length} projects</span>
          <h1 className="display">Work</h1>
          <p className="page-intro">
            Each project is a datasheet: the problem, the method, every result with its evidence label, what did not work, and what it does not show yet.
          </p>
        </div>
      </header>

      <div className="wrap">
        <div className="filters">
          <div className="filter-group" role="group" aria-labelledby="f-domain">
            <span className="label" id="f-domain">Domain</span>
            <div className="chips">
              <button type="button" className="chip" aria-pressed={!domain} onClick={() => set("domain", null)}>
                All domains <span className="count">{projects.filter(matchesKind(kind)).length}</span>
              </button>
              {domains.map((d) => (
                <button key={d} type="button" className="chip" aria-pressed={domain === d} onClick={() => set("domain", domain === d ? null : d)}>
                  {d} <span className="count">{projects.filter(matchesKind(kind)).filter(matchesDomain(d)).length}</span>
                </button>
              ))}
            </div>
          </div>
          <div className="filter-group" role="group" aria-labelledby="f-kind">
            <span className="label" id="f-kind">Evidence</span>
            <div className="chips">
              <button type="button" className="chip" aria-pressed={!kind} onClick={() => set("evidence", null)}>
                Any evidence <span className="count">{projects.filter(matchesDomain(domain)).length}</span>
              </button>
              {kindOrder.map((k) => (
                <button key={k} type="button" className={`chip ev--${k}`} aria-pressed={kind === k} onClick={() => set("evidence", kind === k ? null : k)}>
                  <KindGlyph kind={k} className="kind-pip" />
                  {evidenceKinds[k].label} <span className="count">{projects.filter(matchesDomain(domain)).filter(matchesKind(k)).length}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="filters-status">
          <p aria-live="polite" aria-atomic="true">
            Showing {shown.length} of {projects.length} projects
            {domain ? ` in ${domain}` : ""}
            {kind ? ` with ${evidenceKinds[kind].label.toLowerCase()} results` : ""}
          </p>
          {filtered && <button type="button" className="btn-clear" onClick={() => setParams({}, { replace: true, preventScrollReset: true })}>Clear filters</button>}
        </div>

        <div style={{ paddingBottom: "clamp(64px, 9vw, 128px)" }}>
          {shown.length ? (
            <div className="cards">
              {shown.map((p) => <ProjectCard key={p.id} project={p} headingLevel={2} />)}
            </div>
          ) : (
            <div className="empty">
              <h2>No projects match both filters</h2>
              <p>
                No {domain} project has {kind ? evidenceKinds[kind].label.toLowerCase() : ""} results. Try another evidence kind, or clear the filters to see all {projects.length}.
              </p>
              <button type="button" className="btn btn--ghost" onClick={() => setParams({}, { replace: true, preventScrollReset: true })}>Clear filters</button>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
