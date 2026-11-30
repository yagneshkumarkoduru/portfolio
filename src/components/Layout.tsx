import { Suspense, useEffect, useRef } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { profile } from "../data/content";
import { useTheme } from "../lib/theme";

const nav = [
  { to: "/work", label: "Work", idx: "01" },
  { to: "/about", label: "About", idx: "02" },
  { to: "/contact", label: "Contact", idx: "03" },
];

function BrandMark() {
  return (
    <svg viewBox="0 0 18 18" aria-hidden="true" focusable="false">
      <path d="M1 12 H5 L7 12 L8.5 2 L10 16 L11.5 12 H17" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round" />
    </svg>
  );
}

function ThemeToggle() {
  const { theme, toggle } = useTheme();
  const next = theme === "dark" ? "light" : "dark";
  return (
    <button type="button" className="theme-toggle" onClick={toggle} aria-label={`Switch to ${next} theme`} title={`Switch to ${next} theme`}>
      <svg className="moon" viewBox="0 0 20 20" aria-hidden="true" focusable="false">
        <path d="M16.5 12.6A7 7 0 0 1 7.4 3.5a7 7 0 1 0 9.1 9.1Z" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      </svg>
      <svg className="sun" viewBox="0 0 20 20" aria-hidden="true" focusable="false">
        <circle cx="10" cy="10" r="3.6" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <path d="M10 1.8v2.4M10 15.8v2.4M1.8 10h2.4M15.8 10h2.4M4.2 4.2l1.7 1.7M14.1 14.1l1.7 1.7M4.2 15.8l1.7-1.7M14.1 5.9l1.7-1.7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    </button>
  );
}

export function Layout() {
  const { pathname } = useLocation();
  const mainRef = useRef<HTMLElement>(null);
  const first = useRef(true);

  // New route: start at the top and move focus to the content for keyboard and screen-reader users.
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
    mainRef.current?.focus({ preventScroll: true });
  }, [pathname]);

  const year = new Date().getFullYear();

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header">
        <div className="wrap">
          <Link className="brand" to="/" aria-label={`${profile.name}, home`}>
            <span className="brand-mark"><BrandMark /></span>
            <span className="brand-name-full">{profile.name}</span>
            <span className="brand-name-short" aria-hidden="true">YKK</span>
          </Link>
          <nav className="nav" aria-label="Primary">
            <ul>
              {nav.map((n) => (
                <li key={n.to}>
                  <NavLink to={n.to}>
                    <span className="idx" aria-hidden="true">{n.idx}</span>
                    {n.label}
                  </NavLink>
                </li>
              ))}
            </ul>
            <ThemeToggle />
          </nav>
        </div>
      </header>

      <main id="main" ref={mainRef} tabIndex={-1}>
        <div className="route" key={pathname}>
          <Suspense fallback={<div className="route-fallback" aria-busy="true" />}>
            <Outlet />
          </Suspense>
        </div>
      </main>

      <footer className="site-footer">
        <div className="wrap grid footer-grid">
          <div className="footer-id">
            <Link className="brand" to="/">
              <span className="brand-mark"><BrandMark /></span>
              <span>{profile.name}</span>
            </Link>
            <p>{profile.role}. Every number on this site is labelled with how it was produced.</p>
          </div>
          <div className="footer-col footer-col--a">
            <span className="label">Site</span>
            <ul>
              <li><Link to="/">Home</Link></li>
              {nav.map((n) => <li key={n.to}><Link to={n.to}>{n.label}</Link></li>)}
            </ul>
          </div>
          <div className="footer-col footer-col--b">
            <span className="label">Elsewhere</span>
            <ul>
              <li><a href={profile.links.github} rel="noopener noreferrer" target="_blank">GitHub<span className="sr-only"> (opens in a new tab)</span></a></li>
              <li><a href={profile.links.linkedin} rel="noopener noreferrer" target="_blank">LinkedIn<span className="sr-only"> (opens in a new tab)</span></a></li>
              <li><a href={profile.links.email}>Email</a></li>
            </ul>
          </div>
          <div className="footer-base label">
            <span>© {year} {profile.name}</span>
            <span>Measured · Simulation · Model · Synthetic</span>
          </div>
        </div>
      </footer>
    </>
  );
}
