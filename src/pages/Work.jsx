import React from "react";
import { Link } from "react-router-dom";
import { certifications } from "./portfolio-credentials";

const roles = [
  {
    company: "Flurn",
    id: "flurn-work",
    location: "Bangalore",
    summary: "Led product work across five EdTech products, including Content Studio CMS, AI Quiz Validator, TeachAI Assistant, TeacherHub, and ProgramFlow Manager.",
    contributions: [
      "Coordinated three major releases across product, design, and engineering.",
      "Automated content workflows, teacher onboarding, and scheduling for operations supporting 50+ teachers and 1,000+ learners, reducing manual effort by 40%.",
      "Conducted 20+ teacher and student interviews to inform AI features such as question generation and teacher analytics.",
      "Defined success metrics for engagement, retention, NPS, and operational efficiency.",
    ],
  },
  {
    company: "Hugsy",
    id: "hugsy-work",
    location: "Remote",
    summary: "Worked on onboarding, engagement, and launch for an early-stage couples app across mobile and web.",
    contributions: [
      "Wrote product requirements, made wireframes, and coordinated updates with design and engineering.",
      "Reviewed 10+ couples and social apps, then designed experiments for onboarding, prompts, and referrals.",
      "Led launch content across X, Reddit, and Instagram, supporting 1,000+ initial visits and 5,000–10,000 campaign views.",
    ],
  },
];

export default function Work() {
  return (
    <div className="portfolio-stack work-page">
      {roles.map(({ company, id, location, summary, contributions }) => (
        <article className="portfolio-role" id={id} key={id}>
          <h2>{company}</h2>
          <p className="portfolio-meta">Product Management Intern · {location} · <time>2026</time></p>
          <p>{summary}</p>
          <ul>
            {contributions.map((contribution) => <li key={contribution}>{contribution}</li>)}
          </ul>
          {company === "Flurn" && <Link to="/projects#flurn-projects">Flurn case studies</Link>}
        </article>
      ))}
      <section id="certifications" aria-labelledby="certifications-title">
        <h2 id="certifications-title">Certifications</h2>
        <ul className="portfolio-credentials portfolio-rows">
          {certifications.map(({ provider, title, href }) => (
            <li key={href}>
              <a href={href} target="_blank" rel="noreferrer">{title}</a>
              <span className="portfolio-meta">{provider}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
