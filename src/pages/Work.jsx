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
        summary: "I work on growth and learning products for Flurn’s private music classes, partnering with a five-person sales team and a three-person engineering team.",
        contributions: [
          "Ran 10+ landing-page A/B tests and analyzed the funnel from enquiry to payment. I kept the three-step lead form, and upfront online payments doubled in October to early December 2026 versus the July to September average. WhatsApp follow-ups for stalled leads and pending payments grew from 0% to about 10% of monthly revenue.",
          "Managed Google Ads across 4+ cities and 12+ campaigns. I built Orbit, an AI agent that analyzes keywords and search terms to improve lead quality and conversion. The segment stayed profitable from August through November after four months of losses and reached 1.4× return on ad spend.",
          "Analyzed customer acquisition costs and batch tenure at 3, 6, 9, and 12 months. The analysis informed a revenue-sharing model that lets Flurn recover acquisition costs earlier and increases the instructor’s share over time. Overall collections rose 18–20% after rollout.",
          "Defined the vision and product requirements for the Flurn Music App, which uses games, streaks, gems, leaderboards, and friend challenges to encourage practice. The app progressed from an alpha with 10+ testers to a beta with 30+ testers.",
        ],
      },
      {
        id: "flurn-work",
        role: "Product Management Intern",
        period: "Apr – Jul 2026 · 4 months",
        location: "Bangalore",
        summary: "I interviewed instructors, students, and parents and built two portals to improve instructor onboarding and give prospective students a chance to try lessons.",
        contributions: [
          "Built a one-hour, self-paced Instructor Onboarding Portal with automated WhatsApp invites and instant AI feedback. After rollout, batches launched about 20 hours earlier on average, first-month instructor drop-off fell from about 50% to 32%, and average student ratings rose from 3.6 to 4.3 out of 5.",
          "Built a phone-verified Student Learning Portal and turned five course books into interactive lessons. Payments came in 12 hours earlier on average, and student lifetime value rose 8–12% alongside broader teaching and learning improvements.",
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
        role: "Founding Product Intern",
        period: "Feb – Mar 2026",
        location: "Remote",
        summary: "Worked on onboarding, engagement, and launch for an early-stage couples app across mobile and web.",
        contributions: [
          "Reviewed 10+ competing apps to identify onboarding gaps, prioritize the roadmap, and define product requirements and user flows.",
          "Ran activation and referral experiments that helped drive 1,000+ initial visits. Created launch content that earned 5,000+ views across X, Reddit, and Instagram.",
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
