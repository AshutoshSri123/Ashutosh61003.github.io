import React from "react";
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
  useLocation,
} from "react-router-dom";
import Landing from "./pages/Landing";
import useSiteTheme from "./pages/useSiteTheme";
const Portfolio = React.lazy(() => import("./pages/Portfolio"));
function Layout() {
  const { pathname } = useLocation();
  const [dark, toggleTheme] = useSiteTheme();
  const portfolio = /^\/portfolio(?:\/|$)/.test(pathname);
  React.useLayoutEffect(() => {
    document.documentElement.classList.toggle("landing-mode", !portfolio);
    document.documentElement.classList.toggle("portfolio-mode", portfolio);
    return () =>
      document.documentElement.classList.remove(
        "landing-mode",
        "portfolio-mode",
      );
  }, [portfolio]);
  return (
    <Routes>
      {["/", "/work", "/projects", "/identity", "/thoughts", "/blogs", "/timeline", "/contact", "/dreams", "/login", "/privacy"].map((path) => (
        <Route key={path} path={path} element={<Landing dark={dark} toggleTheme={toggleTheme} />} />
      ))}
      <Route path="/photography" element={<Navigate to="/timeline" replace />} />
      <Route
        path="/portfolio/*"
        element={
          <React.Suspense fallback={null}>
            <Portfolio dark={dark} toggleTheme={toggleTheme} />
          </React.Suspense>
        }
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
export default function App() {
  return (
    <BrowserRouter>
      <Layout />
    </BrowserRouter>
  );
}
