import { ArrowUpRight, Globe, Mail, MapPin, Terminal } from "lucide-react";
import { NAV_ITEMS, SERVICES, type RoutePath } from "../data/novyx";
import { NovyxLogo } from "./NovyxLogo";
import "./Footer.css";

const CURRENT_YEAR = new Date().getFullYear();

interface FooterProps {
  onNavigate: (path: RoutePath) => void;
  showCta?: boolean;
}

export function Footer({ onNavigate, showCta = true }: FooterProps) {
  return (
    <footer className="novyx-footer">
      {showCta && (
        <section className="novyx-cta-band">
          <div className="novyx-cta-band__symbol" aria-hidden="true">
            <NovyxLogo size={320} withWordmark={false} />
          </div>
          <div className="novyx-cta-band__glow" aria-hidden="true" />

          <div className="container novyx-cta-band__inner">
            <span className="eyebrow eyebrow--dark">KNOW WHAT&apos;S NEXT.</span>
            <h2 className="novyx-cta-band__title">
              THE NEXT BIG THING STARTS WITH AN IDEA.{" "}
              <span className="novyx-cta-band__accent">LET&apos;S BUILD IT.</span>
            </h2>
            <div className="novyx-cta-band__actions">
              <a
                href="/contact"
                className="btn btn--primary"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate("/contact");
                }}
              >
                Start a project
                <ArrowUpRight size={17} />
              </a>
              <a
                href="/projects"
                className="btn btn--ghost-dark"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate("/projects");
                }}
              >
                Explore our work
              </a>
            </div>
          </div>
        </section>
      )}

      <div className="container novyx-footer__grid">
        <div className="novyx-footer__brand">
          <NovyxLogo size={34} reversed withWordmark withTagline />
          <p className="novyx-footer__desc">
            NOVYX Solutions engineers applied AI, computer vision, custom
            software, and intelligent automation for organizations building what
            comes next.
          </p>
          <div className="novyx-footer__meta">
            <span>
              <Mail size={15} />
              contact@novyxsolutions.com
            </span>
            <span>
              <MapPin size={15} />
              Remote-first • Global Delivery
            </span>
          </div>
          <div className="novyx-footer__socials">
            <a
              href="https://github.com/KAVYA-RAJCyberX/NOVYX-SOLUTIONS"
              target="_blank"
              rel="noreferrer"
              aria-label="NOVYX Solutions GitHub"
            >
              <Terminal size={17} />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              aria-label="NOVYX Solutions LinkedIn"
            >
              <Globe size={17} />
            </a>
          </div>
        </div>

        <div className="novyx-footer__col">
          <h3>Navigation</h3>
          <ul>
            <li>
              <a
                href="/"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate("/");
                }}
              >
                Home
              </a>
            </li>
            {NAV_ITEMS.map((item) => (
              <li key={item.path}>
                <a
                  href={item.path}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(item.path);
                  }}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="novyx-footer__col">
          <h3>Services</h3>
          <ul>
            {SERVICES.map((service) => (
              <li key={service.id}>
                <a
                  href="/services"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate("/services");
                  }}
                >
                  {service.shortTitle}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="container novyx-footer__bottom">
        <p>© {CURRENT_YEAR} NOVYX Solutions. All rights reserved.</p>
        <div className="novyx-footer__legal">
          <a
            href="/privacy"
            onClick={(e) => {
              e.preventDefault();
              onNavigate("/privacy");
            }}
          >
            Privacy Policy
          </a>
          <a
            href="/terms"
            onClick={(e) => {
              e.preventDefault();
              onNavigate("/terms");
            }}
          >
            Terms of Use
          </a>
        </div>
      </div>
    </footer>
  );
}
