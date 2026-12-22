import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { NAV_ITEMS, type RoutePath } from "../data/novyx";
import { NovyxLogo } from "./NovyxLogo";
import "./Navbar.css";

interface NavbarProps {
  currentPath: RoutePath;
  onNavigate: (path: RoutePath) => void;
}

export function Navbar({ currentPath, onNavigate }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setScrollProgress(0);
        return;
      }
      setScrollProgress(Math.min(1, Math.max(0, window.scrollY / docHeight)));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, [currentPath]);

  const handleNav = (path: RoutePath) => {
    setMenuOpen(false);
    onNavigate(path);
  };

  return (
    <header className="novyx-nav-wrap">
      <div
        className="novyx-scroll-progress"
        style={{ transform: `scaleX(${scrollProgress})` }}
        aria-hidden="true"
      />
      <div className="container novyx-nav">
        <a
          href="/"
          className="novyx-nav__brand"
          aria-label="NOVYX Solutions Home"
          onClick={(e) => {
            e.preventDefault();
            handleNav("/");
          }}
        >
          <NovyxLogo size={28} reversed withWordmark />
        </a>

        <nav className="novyx-nav__links" aria-label="Primary Navigation">
          {NAV_ITEMS.map((item) => {
            const active = currentPath === item.path;
            return (
              <a
                key={item.path}
                href={item.path}
                className={`novyx-nav__link ${active ? "is-active" : ""}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNav(item.path);
                }}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="novyx-nav__actions">
          <a
            href="/contact"
            className="btn btn--primary novyx-nav__cta"
            onClick={(e) => {
              e.preventDefault();
              handleNav("/contact");
            }}
          >
            Start a project
            <ArrowUpRight size={15} />
          </a>

          <button
            type="button"
            className="novyx-nav__toggle"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="novyx-mobile-menu" role="dialog" aria-label="Mobile Menu">
          <div className="container novyx-mobile-menu__inner">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.path}
                href={item.path}
                className={`novyx-mobile-menu__link ${
                  currentPath === item.path ? "is-active" : ""
                }`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNav(item.path);
                }}
              >
                {item.label}
              </a>
            ))}
            <a
              href="/contact"
              className="btn btn--primary"
              onClick={(e) => {
                e.preventDefault();
                handleNav("/contact");
              }}
            >
              Start a project
              <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
