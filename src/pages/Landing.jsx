import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link, useLocation, Outlet } from "react-router-dom";
import { Moon, Sun, Home, Briefcase, Layers, Mail, ArrowUpRight } from "lucide-react";
import "./Landing.css";

// Unsupported or disabled vibration must never interrupt navigation.
function haptic(pattern = 8) {
  try {
    navigator.vibrate?.(pattern);
  } catch {
    /* Device feedback is optional. */
  }
}

const pages = [
  { label: "Home", to: "/", icon: Home },
  { label: "Work", to: "/work", icon: Briefcase },
  { label: "Projects", to: "/projects", icon: Layers },
  { label: "Contact", to: "/contact", icon: Mail },
];
const resumeUrl = "/files/AshutoshSrivastavaResume.pdf";

function LocalDateTime() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(timer);
  }, []);
  const day = now.getDate();
  const suffix = day % 100 >= 11 && day % 100 <= 13 ? "th" : ({ 1: "st", 2: "nd", 3: "rd" }[day % 10] || "th");
  return (
    <div className="landing-datetime" aria-live="off">
      <time className="landing-clock" dateTime={now.toISOString()} aria-label="Your local time">{now.toLocaleTimeString("en-GB", { hour12: false })}</time>
      <time className="landing-date" dateTime={`${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`}>
        {day}{suffix} {now.toLocaleDateString("en-GB", { month: "long" })} {now.getFullYear()}
      </time>
    </div>
  );
}

export default function Landing({ dark, toggleTheme }) {
  const { pathname: rawPathname, hash } = useLocation();
  const pathname = rawPathname.replace(/\/+$/, "") || "/";
  const isHome = pathname === "/";
  const reading = !isHome;
  useLayoutEffect(() => {
    const mode = reading ? "reading-mode" : "landing-mode";
    document.documentElement.classList.add(mode);
    return () => document.documentElement.classList.remove(mode);
  }, [reading]);
  useLayoutEffect(() => {
    const frame = requestAnimationFrame(() => {
      const target = hash && document.getElementById(hash.slice(1));
      if (target) target.scrollIntoView();
      else window.scrollTo(0, 0);
    });
    return () => cancelAnimationFrame(frame);
  }, [pathname, hash]);
  const pageRef = useRef(null);
  useLayoutEffect(() => {
    // Restart CSS entrances without remounting the page or resetting its state.
    const entranceElements = [...(pageRef.current?.querySelectorAll("*") || [])]
      .filter((element) => /landing-(text|chrome)-enter/.test(getComputedStyle(element).animationName));
    entranceElements.forEach((element) => { element.style.animation = "none"; });
    if (entranceElements.length) {
      void pageRef.current.offsetHeight;
      entranceElements.forEach((element) => { element.style.removeProperty("animation"); });
    }
  }, [dark]);
  return (
    <main ref={pageRef} className={reading ? "landing-page reading-page" : "landing-page"} aria-label="Ashutosh Srivastava">
      <LocalDateTime />
      <button
        className="landing-theme"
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
      {isHome && <div className="landing-content">
        <header className="landing-profile">
          <div
            className="landing-portrait"
            role="img"
            aria-label="Portrait of Ashutosh Srivastava"
          >
            <img
              className="landing-portrait-light"
              src="/images/ashutosh-diptych-light.webp"
              width="180"
              height="180"
              alt=""
              fetchPriority="high"
            />
            <img
              className="landing-portrait-dark"
              src="/images/ashutosh-diptych-dark.webp"
              width="180"
              height="180"
              alt=""
              fetchPriority="high"
            />
          </div>
          <div className="landing-profile-copy">
            <h1>Ashutosh Srivastava</h1>
            <p className="landing-subtitle">Product engineer</p>
          </div>
        </header>
        <div className="landing-intro">
          <p>I’m a VIT-AP graduate who likes figuring out where people get stuck and building something to make that part easier.</p>
          <p>I’m a product engineer at <Link to="/work">Flurn</Link>, where I’ve built tools for teachers and content teams. At <Link to="/work">Hugsy</Link>, I worked on onboarding and growth for a couples app.</p>
          <p>I keep a record of my <Link to="/projects">projects</Link> and <Link to="/work#certifications">certifications</Link>. My <a href={resumeUrl} target="_blank" rel="noreferrer">Resume</a> has more about my work.</p>
          <p>If you’re working on something you’d like to talk through, I’d love to hear about it. Feel free to <Link to="/contact">get in touch</Link>.</p>
        </div>
      </div>}
      <Outlet />
      <div className="site-dock">
        <nav className="site-navigation" aria-label="Main navigation">
          {pages.map(({ label, to, icon: Icon }) => (
            <Link key={label} to={to} aria-current={pathname === to ? "page" : undefined} onClick={() => haptic()}>
              <Icon size={23} strokeWidth={1.6} aria-hidden="true" />
              <span>{label}</span>
            </Link>
          ))}
        </nav>
        <a className="site-resume" href={resumeUrl} target="_blank" rel="noreferrer" aria-label="Resume (opens in a new tab)" onClick={() => haptic()}>
          <ArrowUpRight size={23} strokeWidth={1.6} aria-hidden="true" />
          <span>Resume</span>
        </a>
      </div>
    </main>
  );
}
