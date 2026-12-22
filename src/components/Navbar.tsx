import { useState } from "react";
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

  const handleNav = (path: RoutePath) => {
    setMenuOpen(false);
    onNavigate(path);
  };

  return (
    <header className="novyx-nav-wrap">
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
          <NovyxLogo size={32} reversed withWordmark />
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
            <ArrowUpRight size={16} />
          </a>

          <button
            type="button"
            className="novyx-nav__toggle"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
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
