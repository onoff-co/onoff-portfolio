import { useEffect, useRef } from "react";
import { Route, Routes, useLocation, useNavigate } from "react-router-dom";
import { SiteLayout } from "./components/SiteLayout";
import { HomePage } from "./pages/HomePage";
import { WorkPage } from "./pages/WorkPage";
import { ProjectPage, ProjectTemplatePage } from "./pages/ProjectPage";
import { projectTemplatePath } from "./data/projects";
import { DevNotesPage } from "./pages/DevNotesPage";
import { NotFoundPage } from "./pages/NotFoundPage";
import { prototypeDestination } from "./scripts/navigation";

function RoutePosition() {
  const { pathname, hash, search } = useLocation();
  const navigate = useNavigate();
  const initial = useRef(true);

  useEffect(() => {
    const legacyPath = prototypeDestination(pathname, hash);
    if (legacyPath) {
      navigate(legacyPath + search, { replace: true });
      return;
    }
    const isFirst = initial.current;
    const frame = requestAnimationFrame(() => {
      initial.current = false;
      const target = hash
        ? document.getElementById(hash.slice(1))
        : document.querySelector<HTMLElement>("main");
      if (hash && target) target.scrollIntoView();
      else window.scrollTo(0, 0);
      if (hash || !isFirst) target?.focus({ preventScroll: true });
    });
    return () => cancelAnimationFrame(frame);
  }, [pathname, hash, search, navigate]);

  return null;
}

export function App() {
  return (
    <>
      <RoutePosition />
      <Routes>
        <Route element={<SiteLayout />}>
          <Route index element={<HomePage />} />
          <Route path="work" element={<WorkPage />} />
          <Route path="work/:slug" element={<ProjectPage />} />
          <Route path="dev-notes" element={<DevNotesPage />} />
          <Route path={projectTemplatePath} element={<ProjectTemplatePage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </>
  );
}
