import React, { useEffect } from "react";
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
  useLocation,
} from "react-router-dom";
import Contact from "./pages/Contact";
import Landing from "./pages/Landing";
import Projects from "./pages/Projects";
import Timeline from "./pages/Timeline";
import Work from "./pages/Work";
import useSiteTheme from "./pages/useSiteTheme";
import "./pages/ContentPage.css";

function ContentPage({ title, children }) {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = `${title} · Ashutosh Srivastava`;
    return () => { document.title = previousTitle; };
  }, [title]);

  return (
    <section className="portfolio-column" aria-labelledby="page-title">
      <header className="portfolio-heading"><h1 id="page-title">{title}</h1></header>
      {children}
    </section>
  );
}

const movedPages = {
  "/photography": "/timeline",
  "/portfolio/work": "/work",
  "/portfolio/project": "/projects",
  "/portfolio/projects": "/projects",
  "/portfolio/certifications": "/work#certifications",
  "/portfolio/contact": "/contact",
};

function RetiredPage() {
  const { pathname, hash } = useLocation();
  const destination = movedPages[pathname.replace(/\/+$/, "")] || "/";
  return <Navigate replace to={hash && destination !== "/" && !destination.includes("#") ? destination + hash : destination} />;
}

function SiteRoutes() {
  const [dark, toggleTheme] = useSiteTheme();
  return (
    <Routes>
      <Route element={<Landing dark={dark} toggleTheme={toggleTheme} />}>
        <Route index element={null} />
        <Route path="work" element={<ContentPage key="work" title="Experience"><Work /></ContentPage>} />
        <Route path="projects" element={<ContentPage key="projects" title="Projects"><Projects /></ContentPage>} />
        <Route path="timeline" element={<Timeline />} />
        <Route path="contact" element={<ContentPage key="contact" title="Contact"><Contact /></ContentPage>} />
      </Route>
      <Route path="*" element={<RetiredPage />} />
    </Routes>
  );
}

export default function App() {
  return <BrowserRouter><SiteRoutes /></BrowserRouter>;
}
