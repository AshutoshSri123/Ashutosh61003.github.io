import React from "react";
import { Plus } from "lucide-react";
import { projectGroups, projects } from "./portfolio-projects";

const projectsByTitle = new Map(projects.map((project) => [project.title, project]));

function Project({ project }) {
  const { title, category, timeline, description, role, problem, approach, links } = project;
  return (
    <details className="portfolio-detail">
      <summary>
        <span>
          <strong>{title}</strong>
          <span className="portfolio-meta">{category} · {timeline}</span>
          <span className="portfolio-project-description">{description}</span>
        </span>
        <Plus size={18} strokeWidth={1.5} aria-hidden="true" />
      </summary>
      <div className="portfolio-detail-body">
        <p>{problem}</p>
        <p><strong>My role</strong> · {role}</p>
        <ul>
          {approach.map((step) => <li key={step}>{step}</li>)}
        </ul>
        {links?.length > 0 && (
          <ul className="portfolio-inline-links">
            {links.map(({ label, href }) => (
              <li key={href}><a href={href} target="_blank" rel="noreferrer">{label}</a></li>
            ))}
          </ul>
        )}
      </div>
    </details>
  );
}

export default function Projects() {
  return (
    <div className="portfolio-stack projects-page">
      {projectGroups.map(({ id, label, titles }) => (
        <section key={id} id={id}>
          <h2>{label}</h2>
          <div className="portfolio-rows">
            {titles.map((title) => <Project key={title} project={projectsByTitle.get(title)} />)}
          </div>
        </section>
      ))}
    </div>
  );
}
