import { Link } from "react-router-dom";
import { useDocumentTitle } from "../lib/useDocumentTitle";

export default function NotFound() {
  useDocumentTitle("Page not found");
  return (
    <section className="notfound wrap" aria-labelledby="nf-title">
      <span className="label">Error 404 · No signal</span>
      <h1 id="nf-title" className="display" style={{ marginTop: 16 }}>Nothing on this channel.</h1>
      <div className="flat" aria-hidden="true" />
      <p>This page does not exist or has moved. Check the address, or start from the work index.</p>
      <div className="hero-actions">
        <Link className="btn" to="/work">See all work <span className="arrow" aria-hidden="true">→</span></Link>
        <Link className="btn btn--ghost" to="/">Go to home page</Link>
      </div>
    </section>
  );
}
