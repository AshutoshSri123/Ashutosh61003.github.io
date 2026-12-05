import React from "react";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="portfolio-overview">
      <p className="portfolio-introduction">
        I’m a computer science graduate from VIT-AP.
        At <Link to="/portfolio/work#flurn-work">Flurn</Link>, I built tools for teachers and content teams.
        At <Link to="/portfolio/work#hugsy-work">Hugsy</Link>, I worked on onboarding and growth for a couples app.
      </p>
      <dl className="portfolio-index">
        <div>
          <dt><Link to="/portfolio/work">Experience</Link></dt>
          <dd>Product discovery, requirements, and launches at Flurn and Hugsy.</dd>
        </div>
        <div>
          <dt><Link to="/portfolio/projects">Projects</Link></dt>
          <dd>AI, iOS apps, analytics, and product strategy case studies.</dd>
        </div>
        <div>
          <dt><Link to="/portfolio/certifications">Certifications</Link></dt>
          <dd>Credentials in AI, data, iOS development, and product management.</dd>
        </div>
      </dl>
      <ul className="portfolio-inline-links portfolio-overview-links">
        <li><a href="/files/AshutoshSrivastavaResume.pdf" target="_blank" rel="noreferrer">Résumé (PDF)</a></li>
        <li><Link to="/portfolio/contact">Contact</Link></li>
      </ul>
    </div>
  );
}
