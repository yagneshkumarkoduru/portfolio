import { profile, projects } from "../data/content";
import { useDocumentTitle } from "../lib/useDocumentTitle";

export default function Contact() {
  useDocumentTitle("Contact");
  const l = profile.links;
  const hidden = projects.filter((p) => p.access === "on-request").map((p) => p.title);
  const onRequestCount = hidden.length;
  const onRequest = hidden.length > 1 ? `${hidden.slice(0, -1).join(", ")} and ${hidden[hidden.length - 1]}` : hidden.join("");
  const channels = [
    { name: "Email", handle: l.emailLabel, href: l.email, external: false, go: "Write" },
    { name: "WhatsApp", handle: "+91 96033 70777", href: l.whatsapp, external: true, go: "Message" },
    { name: "LinkedIn", handle: "in/koduru-yagnesh-kumar", href: l.linkedin, external: true, go: "Connect" },
    { name: "GitHub", handle: "yagneshkumarkoduru", href: l.github, external: true, go: "Browse" },
  ];

  return (
    <>
      <header className="page-head">
        <div className="wrap grid">
          <span className="label">Correspondence</span>
          <h1 className="display">Contact</h1>
          <p className="page-intro">For research questions, collaboration, or the code behind an on-request project, email is best.</p>
        </div>
      </header>

      <section className="contact-main wrap" aria-label="Ways to reach me">
        <span className="label">Primary channel</span>
        <p style={{ marginTop: 12 }}>
          <a className="contact-email" href={l.email}>{l.emailLabel.split("@")[0]}@<wbr />{l.emailLabel.split("@")[1]}</a>
        </p>

        <ul className="channels">
          {channels.map((c, i) => (
            <li key={c.name}>
              <a href={c.href} {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                <span className="ch-idx" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                <span className="ch-name">{c.name}</span>
                <span className="ch-handle">{c.handle}</span>
                <span className="ch-go" aria-hidden="true"><span className="ch-go-word">{c.go} </span>{c.external ? "↗" : "→"}</span>
                {c.external && <span className="sr-only"> (opens in a new tab)</span>}
              </a>
            </li>
          ))}
        </ul>

        <div className="grid contact-notes">
          <div>
            <span className="label">Asking about a result</span>
            <p>Name the project and the figure. Each one has a source file in its repository, so the answer can point to it.</p>
          </div>
          <div>
            <span className="label">On-request code</span>
            <p>{onRequest} {onRequestCount === 1 ? "is" : "are"} not public. Email to ask for access.</p>
          </div>
          <div>
            <span className="label">Location</span>
            <p>Based in {profile.location}.</p>
          </div>
        </div>
      </section>
    </>
  );
}
