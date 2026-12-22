import { useCallback, useEffect, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useLenis } from "./hooks/useLenis";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { HomePage } from "./pages/HomePage";
import {
  AboutPage,
  ContactPage,
  IndustriesPage,
  PrivacyPage,
  ProjectsPage,
  ServicesPage,
  SolutionsPage,
  TermsPage,
} from "./pages/SubPages";
import type { RoutePath } from "./data/novyx";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const VALID_PATHS: RoutePath[] = [
  "/",
  "/services",
  "/industries",
  "/solutions",
  "/projects",
  "/about",
  "/contact",
  "/privacy",
  "/terms",
];

function normalizePath(pathname: string): RoutePath {
  const cleaned = pathname.replace(/\/+$/, "") || "/";
  return VALID_PATHS.includes(cleaned as RoutePath)
    ? (cleaned as RoutePath)
    : "/";
}

export function App() {
  const [currentPath, setCurrentPath] = useState<RoutePath>(() =>
    normalizePath(window.location.pathname)
  );
  const lenisRef = useLenis();

  useEffect(() => {
    const onPopState = () => {
      setCurrentPath(normalizePath(window.location.pathname));
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  const navigate = useCallback(
    (path: RoutePath) => {
      if (path !== currentPath) {
        window.history.pushState({}, "", path);
        setCurrentPath(path);
      }

      if (lenisRef.current) {
        lenisRef.current.scrollTo(0, { immediate: true });
      } else {
        window.scrollTo(0, 0);
      }

      requestAnimationFrame(() => {
        ScrollTrigger.refresh();
      });
    },
    [currentPath, lenisRef]
  );

  const renderPage = () => {
    switch (currentPath) {
      case "/services":
        return <ServicesPage onNavigate={navigate} />;
      case "/solutions":
        return <SolutionsPage onNavigate={navigate} />;
      case "/industries":
        return <IndustriesPage onNavigate={navigate} />;
      case "/projects":
        return <ProjectsPage onNavigate={navigate} />;
      case "/about":
        return <AboutPage onNavigate={navigate} />;
      case "/contact":
        return <ContactPage />;
      case "/privacy":
        return <PrivacyPage />;
      case "/terms":
        return <TermsPage />;
      case "/":
      default:
        return <HomePage onNavigate={navigate} />;
    }
  };

  return (
    <div className="novyx-app">
      <Navbar currentPath={currentPath} onNavigate={navigate} />
      <main>{renderPage()}</main>
      <Footer onNavigate={navigate} showCta={currentPath !== "/contact"} />
    </div>
  );
}

export default App;
