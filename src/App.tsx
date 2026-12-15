import { useCallback, useEffect, useRef, useState } from "react";
import { ContactModal } from "./components/ContactModal";
import { CursorBadge } from "./components/CursorBadge";
import { Header } from "./components/Header";
import {
  PageTransition,
  type TransitionPhase,
} from "./components/PageTransition";
import { PrintResume } from "./components/PrintResume";
import { PROJECTS } from "./data/profile";
import { AboutPage } from "./pages/AboutPage";
import { CaseStudyPage } from "./pages/CaseStudyPage";
import { HomePage } from "./pages/HomePage";
import { ResumePage } from "./pages/ResumePage";
import { WorkPage } from "./pages/WorkPage";
import {
  isSameRoute,
  parseHashRoute,
  routeToHash,
  type AppRoute,
} from "./types/route";

export function App() {
  const [route, setRoute] = useState<AppRoute>(() =>
    typeof window !== "undefined"
      ? parseHashRoute(window.location.hash)
      : { page: "home" }
  );
  const [phase, setPhase] = useState<TransitionPhase>("idle");
  const [contactOpen, setContactOpen] = useState(false);
  const timersRef = useRef<number[]>([]);
  const routeRef = useRef(route);
  routeRef.current = route;

  const clearTimers = () => {
    for (const id of timersRef.current) window.clearTimeout(id);
    timersRef.current = [];
  };

  const navigate = useCallback((next: AppRoute, pushHash = true) => {
    if (isSameRoute(routeRef.current, next)) {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const commit = () => {
      setRoute(next);
      if (pushHash) {
        const targetHash = routeToHash(next);
        if (window.location.hash !== targetHash) {
          window.history.pushState(null, "", targetHash);
        }
      }
      window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    };

    clearTimers();

    if (reduce) {
      commit();
      return;
    }

    setPhase("covering");
    timersRef.current.push(
      window.setTimeout(() => {
        commit();
        setPhase("leaving");
      }, 440)
    );
    timersRef.current.push(
      window.setTimeout(() => {
        setPhase("idle");
      }, 940)
    );
  }, []);

  // Support browser back/forward and manual hash changes
  useEffect(() => {
    const onHashOrPop = () => {
      const parsed = parseHashRoute(window.location.hash);
      if (!isSameRoute(routeRef.current, parsed)) {
        clearTimers();
        setPhase("idle");
        setRoute(parsed);
        window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
      }
    };
    window.addEventListener("hashchange", onHashOrPop);
    window.addEventListener("popstate", onHashOrPop);
    return () => {
      window.removeEventListener("hashchange", onHashOrPop);
      window.removeEventListener("popstate", onHashOrPop);
      clearTimers();
    };
  }, []);

  // Update document title per page
  useEffect(() => {
    const base = "devang.tank — Devang Tank";
    if (route.page === "home") {
      document.title = `${base} | UI/UX & Product Designer`;
    } else if (route.page === "about") {
      document.title = `About — ${base}`;
    } else if (route.page === "work") {
      document.title = `Work — ${base}`;
    } else if (route.page === "resume") {
      document.title = `Resume — ${base}`;
    } else {
      const proj = PROJECTS.find((p) => p.id === route.projectId);
      document.title = proj ? `${proj.title} — ${base}` : `Work — ${base}`;
    }
  }, [route]);

  const openContact = useCallback(() => setContactOpen(true), []);
  const closeContact = useCallback(() => setContactOpen(false), []);

  const routeKey =
    route.page === "case" ? `case-${route.projectId}` : route.page;

  const activeProject =
    route.page === "case"
      ? PROJECTS.find((p) => p.id === route.projectId) ?? null
      : null;

  return (
    <div className="min-h-screen bg-white text-ink">
      <a
        href="#main-content"
        onClick={(e) => {
          e.preventDefault();
          const main = document.getElementById("main-content");
          if (main) {
            main.setAttribute("tabindex", "-1");
            main.focus({ preventScroll: false });
          }
        }}
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-lime focus:px-5 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-ink"
      >
        Skip to content
      </a>

      <Header
        route={route}
        onNavigate={(r) => navigate(r)}
        onOpenContact={openContact}
      />

      <main id="main-content" key={routeKey}>
        {route.page === "home" ? (
          <HomePage
            onNavigate={(r) => navigate(r)}
            onOpenContact={openContact}
          />
        ) : route.page === "about" ? (
          <AboutPage
            onNavigate={(r) => navigate(r)}
            onOpenContact={openContact}
          />
        ) : route.page === "work" ? (
          <WorkPage
            onNavigate={(r) => navigate(r)}
            onOpenContact={openContact}
          />
        ) : route.page === "resume" ? (
          <ResumePage
            onNavigate={(r) => navigate(r)}
            onOpenContact={openContact}
          />
        ) : activeProject ? (
          <CaseStudyPage
            project={activeProject}
            onNavigate={(r) => navigate(r)}
            onOpenContact={openContact}
          />
        ) : (
          <WorkPage
            onNavigate={(r) => navigate(r)}
            onOpenContact={openContact}
          />
        )}
      </main>

      <ContactModal open={contactOpen} onClose={closeContact} />
      <PageTransition phase={phase} />
      <CursorBadge resetKey={routeKey} />
      <PrintResume />
    </div>
  );
}

export default App;
