import React from "react";
import { Link } from "react-router-dom";
import { certifications } from "./portfolio-credentials";

const roles = [
  {
    company: "Flurn",
    image: "/images/flurn.jpeg",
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
    image: "/images/hugsy.jpg",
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
      {roles.map(({ company, image, id, location, summary, contributions }) => (
        <article className="portfolio-role" id={id} key={id}>
          <header className="portfolio-role-heading">
            <img src={image} width="48" height="48" alt="" />
            <div>
              <h2>{company}</h2>
              <p className="portfolio-meta">Product Management Intern · {location} · <time>2026</time></p>
            </div>
          </header>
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
          {certifications.map(({ provider, logo, title, href }) => (
            <li key={href}>
              <img src={logo} width="40" height="40" alt="" />
              <div>
                <a href={href} target="_blank" rel="noreferrer">{title}</a>
                <span className="portfolio-meta">{provider}</span>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
