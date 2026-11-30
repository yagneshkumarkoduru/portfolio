import { Link } from "react-router-dom";
import { profile, projects, timeline } from "../data/content";
import { SignalScope } from "../components/SignalScope";
import { Principles } from "../components/Principles";
import { ProjectCard } from "../components/ProjectCard";
import { EvidenceLegend } from "../components/EvidenceLegend";
import { allResults, negativeCount } from "../lib/derived";
import { useDocumentTitle } from "../lib/useDocumentTitle";

export default function Home() {
  useDocumentTitle();
  const featured = projects.filter((p) => p.featured);
  // The intro's first sentence is the headline; the rest of it is the method below.
  const [lead, ...rest] = profile.intro.split(/(?<=\.)\s+/);
  const [leadA, leadB] = lead.replace(/\.$/, "").split(/,\s*then\s+/);

  return (
    <>
      <section className="hero wrap" aria-labelledby="hero-title">
        <div className="hero-meta label rise" style={{ ["--d" as string]: 0 }}>
          <span>Datasheet <b>YKK-01</b></span>
          <span>Projects <b>{projects.length}</b></span>
          <span>Labelled results <b>{allResults.length}</b></span>
          <span>Negative results kept <b>{negativeCount}</b></span>
          <span>Based in <b>{profile.location}</b></span>
        </div>

        <h1 id="hero-title" className="hero-name display rise" style={{ ["--d" as string]: 1 }}>
          <span className="line">Yagnesh Kumar</span>
          <span className="line"><em>Koduru</em></span>
        </h1>

        <div className="hero-body grid">
          <div className="hero-copy">
            <p className="hero-line rise" style={{ ["--d" as string]: 2 }}>
              {leadB ? <>{leadA}, then <em>{leadB}.</em></> : lead}
            </p>
            <div className="hero-role rise" style={{ ["--d" as string]: 3 }}>
              <span className="label">Role</span>
              <p>{profile.role}.</p>
            </div>
            <div className="hero-actions rise" style={{ ["--d" as string]: 4 }}>
              <Link className="btn" to="/work">See the work <span className="arrow" aria-hidden="true">→</span></Link>
              <Link className="btn btn--ghost" to="/contact">Get in touch</Link>
            </div>
          </div>
          <div className="hero-figure rise" style={{ ["--d" as string]: 3 }}>
            <SignalScope />
          </div>
        </div>
      </section>

      <section className="section wrap" aria-labelledby="method-title">
        <div className="section-head">
          <span className="label">§1 Method</span>
          <h2 id="method-title">How I work</h2>
          <p>{rest.join(" ")}</p>
        </div>
        <Principles />
      </section>

      <section className="section wrap" aria-labelledby="featured-title">
        <div className="section-head">
          <span className="label">§2 Selected work</span>
          <h2 id="featured-title">Three datasheets to start with</h2>
          <Link className="text-link head-link" to="/work">All {projects.length} projects <span aria-hidden="true">→</span></Link>
        </div>
        <div className="featured">
          {featured.map((p) => <ProjectCard key={p.id} project={p} featured />)}
        </div>
      </section>

      <section className="section wrap" aria-labelledby="legend-title">
        <div className="section-head">
          <span className="label">§3 Reading the numbers</span>
          <h2 id="legend-title">Every figure carries a label</h2>
          <p>Four kinds of evidence, never mixed. A simulated gain is not presented as a measurement.</p>
        </div>
        <EvidenceLegend />
      </section>

      <section className="section wrap" aria-labelledby="timeline-title">
        <div className="section-head">
          <span className="label">§4 Record</span>
          <h2 id="timeline-title">From school builds to research</h2>
          <Link className="text-link head-link" to="/about">Full background <span aria-hidden="true">→</span></Link>
        </div>
        <ol className="timeline-strip">
          {timeline.map((t) => (
            <li key={t.period} data-reveal>
              <span className="label">{t.period}</span>
              <h3>{t.title}</h3>
            </li>
          ))}
        </ol>
      </section>

      <section className="cta" aria-labelledby="cta-title">
        <div className="wrap grid">
          <h2 id="cta-title" className="display">Questions about a result? <em>Ask for the evidence.</em></h2>
          <div className="cta-side">
            <p>Email is best for research questions, collaboration and requests for on-request code. WhatsApp works for a quick hello.</p>
            <div className="hero-actions">
              <a className="btn" href={profile.links.email}>Email me <span className="arrow" aria-hidden="true">→</span></a>
              <a className="btn btn--ghost" href={profile.links.whatsapp} target="_blank" rel="noopener noreferrer">
                Message on WhatsApp<span className="sr-only"> (opens in a new tab)</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
