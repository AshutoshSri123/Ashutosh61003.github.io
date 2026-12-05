import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { Link } from "react-router-dom";
import { certifications } from "./portfolio-credentials";

const companies = [
  {
    id: "flurn",
    name: "Flurn",
    image: "/images/flurn.jpeg",
    roles: [
      {
        id: "flurn-engineer",
        role: "Product Engineer",
        location: "Bangalore",
        period: "Aug 2026 – Present · Full-time",
        summary: "I joined Flurn as a Product Engineer in August 2026 after completing a four-month product management internship.",
      },
      {
        id: "flurn-work",
        role: "Product Management Intern",
        period: "Apr – Jul 2026 · 4 months",
        location: "Bangalore",
        summary: "Led product work across five EdTech products, including Content Studio CMS, AI Quiz Validator, TeachAI Assistant, TeacherHub, and ProgramFlow Manager.",
        contributions: [
          "Coordinated three major releases across product, design, and engineering.",
          "Automated content workflows, teacher onboarding, and scheduling for operations supporting 50+ teachers and 1,000+ learners, reducing manual effort by 40%.",
          "Conducted 20+ teacher and student interviews to inform AI features such as question generation and teacher analytics.",
          "Defined success metrics for engagement, retention, NPS, and operational efficiency.",
        ],
      },
    ],
  },
  {
    id: "hugsy",
    name: "Hugsy",
    image: "/images/hugsy.jpg",
    roles: [
      {
        id: "hugsy-work",
        role: "Product Management Intern",
        period: "Feb – Mar 2026",
        location: "Remote",
        summary: "Worked on onboarding, engagement, and launch for an early-stage couples app across mobile and web.",
        contributions: [
          "Wrote product requirements, made wireframes, and coordinated updates with design and engineering.",
          "Reviewed 10+ couples and social apps, then designed experiments for onboarding, prompts, and referrals.",
          "Led launch content across X, Reddit, and Instagram, supporting 1,000+ initial visits and 5,000–10,000 campaign views.",
        ],
      },
    ],
  },
];

export default function Work() {
  const [expandedRoles, setExpandedRoles] = useState({});
  return (
    <div className="portfolio-stack work-page">
      <div className="experience-list">
        {companies.map(company => (
          <section className="experience-company" id={company.id} key={company.id} aria-labelledby={`${company.id}-company`}>
            <img className="experience-logo" src={company.image} width="48" height="48" alt="" />
            <div>
              <h2 id={`${company.id}-company`}>{company.name}</h2>
              <ol className={company.roles.length > 1 ? "experience-roles experience-progression" : "experience-roles"} role="list">
                {company.roles.map(({ id, role, location, period, summary, contributions }) => (
                  <li key={id}>
                    <div className="portfolio-role" id={id}>
                      <button
                        type="button"
                        className="portfolio-role-heading"
                        aria-expanded={Boolean(expandedRoles[id])}
                        aria-controls={`${id}-details`}
                        onClick={() => setExpandedRoles(current => ({ ...current, [id]: !current[id] }))}
                      >
                        <span className="experience-heading-copy">
                          <strong>{role}</strong>
                          <span className="portfolio-meta">{location} · {period}</span>
                        </span>
                        <ChevronDown className="experience-chevron" size={18} aria-hidden="true" />
                      </button>
                      <div className="experience-reveal" id={`${id}-details`} inert={expandedRoles[id] ? undefined : ""}>
                        <div className="experience-clip">
                          <div className="experience-body">
                            <p>{summary}</p>
                            {contributions && (
                              <ul>
                                {contributions.map(contribution => <li key={contribution}>{contribution}</li>)}
                              </ul>
                            )}
                            {id === "flurn-work" && <Link to="/projects#flurn-projects">Flurn case studies</Link>}
                          </div>
                        </div>
                      </div>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </section>
        ))}
      </div>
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
