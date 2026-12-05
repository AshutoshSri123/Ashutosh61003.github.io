import React, { useLayoutEffect } from "react";
import { BookOpen, Briefcase, Layers, Mail, Moon, Sun, User } from "lucide-react";
import { Link, Navigate, useLocation } from "react-router-dom";
import Contact from "./Contact";
import Home from "./Home";
import Projects from "./Projects";
import Work from "./Work";
import { certifications } from "./portfolio-credentials";
import useSiteTheme from "./useSiteTheme";
import "./Portfolio.css";

function Certifications() {
  return (
    <ul className="portfolio-credentials">
      {certifications.map(({ provider, title, href }) => (
        <li key={href}>
          <a href={href} target="_blank" rel="noreferrer">{title}</a>
          <span className="portfolio-meta">{provider}</span>
        </li>
      ))}
    </ul>
  );
}

const pages = [
  { path: "", label: "Overview", title: "Ashutosh Srivastava", icon: User, content: Home },
  { path: "/work", label: "Work", title: "Experience", icon: Briefcase, content: Work },
  { path: "/projects", label: "Projects", title: "Projects", icon: Layers, content: Projects },
  { path: "/certifications", label: "Certifications", title: "Certifications", icon: BookOpen, content: Certifications },
  { path: "/contact", label: "Contact", title: "Contact", icon: Mail, content: Contact },
];

export default function Portfolio() {
  const { pathname, hash } = useLocation();
  const [dark, toggleTheme] = useSiteTheme();
  const path = pathname.replace(/\/+$/, "");
  const activePage = pages.find((page) => `/portfolio${page.path}` === path);
  const title = activePage?.title;

  useLayoutEffect(() => {
    if (!title) return;
    const previousTitle = document.title;
    document.title = path === "/portfolio" ? `${title} · Portfolio` : `${title} · Ashutosh Srivastava`;
    return () => { document.title = previousTitle; };
  }, [path, title]);

  useLayoutEffect(() => {
    if (!activePage) return;
    const target = hash && document.getElementById(hash.slice(1));
    if (target) target.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [activePage, hash]);

  if (!activePage) {
    return <Navigate to={path === "/portfolio/project" ? `/portfolio/projects${hash}` : "/portfolio"} replace />;
  }

  const { content: Content } = activePage;
  return (
    <div className="portfolio-page">
      <button
        className="portfolio-theme"
        type="button"
        onClick={toggleTheme}
        aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
        aria-pressed={dark}
      >
        <span className="theme-symbols" aria-hidden="true">
          <Sun className="theme-sun" size={17} strokeWidth={1.5} />
          <Moon className="theme-moon" size={17} strokeWidth={1.5} />
        </span>
      </button>
      <main key={activePage.path} className="portfolio-column" aria-labelledby="portfolio-title">
        <header className="portfolio-heading">
          <h1 id="portfolio-title">{title}</h1>
          {activePage.path === "" && <p>Product management</p>}
        </header>
        <Content />
      </main>
      <nav className="portfolio-navigation" aria-label="Portfolio navigation">
        {pages.map(({ path: destination, label, icon: Icon }) => (
          <Link key={label} to={`/portfolio${destination}`} aria-current={activePage.path === destination ? "page" : undefined}>
            <Icon size={21} strokeWidth={1.6} aria-hidden="true" />
            <span>{label}</span>
          </Link>
        ))}
      </nav>
    </div>
  );
}
