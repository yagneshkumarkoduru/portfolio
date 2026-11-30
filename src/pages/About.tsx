import { Link } from "react-router-dom";
import { profile, timeline, toolkit } from "../data/content";
import { Principles } from "../components/Principles";
import { useDocumentTitle } from "../lib/useDocumentTitle";

export default function About() {
  useDocumentTitle("About");
  return (
    <>
      <header className="page-head">
        <div className="wrap grid">
          <span className="label">Background</span>
          <h1 className="display">About</h1>
          <p className="page-intro">{profile.role}.</p>
        </div>
      </header>

      <section className="section wrap" aria-label="Introduction">
        <div className="grid about-intro">
          <figure className="plate" data-reveal>
            <div className="plate-frame">
              <img src="/yagnesh-koduru.webp" width={480} height={640} alt="Portrait of Yagnesh Kumar Koduru, wearing glasses and an orange checked shirt." loading="eager" decoding="async" />
            </div>
            <figcaption className="label">
              <span>Plate 1</span>
              <span>{profile.name}</span>
            </figcaption>
          </figure>
          <div className="about-text">
            <p className="lede">{profile.intro}</p>
            <dl className="facts">
              <div><dt className="label">Based in</dt><dd>{profile.location}</dd></div>
              <div><dt className="label">Works on</dt><dd>Embedded systems, neuromorphic hardware, safety-critical control</dd></div>
              <div><dt className="label">Code</dt><dd><a href={profile.links.github} target="_blank" rel="noopener noreferrer">github.com/yagneshkumarkoduru<span className="sr-only"> (opens in a new tab)</span></a></dd></div>
            </dl>
            <div className="hero-actions">
              <Link className="btn" to="/work">See the work <span className="arrow" aria-hidden="true">→</span></Link>
              <Link className="btn btn--ghost" to="/contact">Get in touch</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section wrap" aria-labelledby="focus-title">
        <div className="section-head">
          <span className="label">§1 Focus</span>
          <h2 id="focus-title">Current focus areas</h2>
        </div>
        <ol className="focus-list">
          {profile.focus.map((f, i) => (
            <li key={f} data-reveal><span className="num" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>{f}</li>
          ))}
        </ol>
      </section>

      <section className="section wrap" aria-labelledby="timeline-title">
        <div className="section-head">
          <span className="label">§2 Timeline</span>
          <h2 id="timeline-title">How I got here</h2>
        </div>
        <ol className="timeline">
          {timeline.map((t) => (
            <li key={t.period} data-reveal>
              <span className="t-period">{t.period}</span>
              <h3>{t.title}</h3>
              <p>{t.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="section wrap" aria-labelledby="toolkit-title">
        <div className="section-head">
          <span className="label">§3 Toolkit</span>
          <h2 id="toolkit-title">Tools I use</h2>
        </div>
        <div className="toolkit">
          {Object.entries(toolkit).map(([group, items]) => (
            <div key={group} data-reveal>
              <h3 className="label">{group}</h3>
              <ul>{items.map((t) => <li key={t}>{t}</li>)}</ul>
            </div>
          ))}
        </div>
      </section>

      <section className="section wrap" aria-labelledby="principles-title">
        <div className="section-head">
          <span className="label">§4 Principles</span>
          <h2 id="principles-title">Rules for every claim</h2>
        </div>
        <Principles />
      </section>
    </>
  );
}
