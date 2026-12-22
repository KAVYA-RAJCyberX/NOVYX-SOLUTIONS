import { ArrowUpRight, Mail, MapPin } from "lucide-react";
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
          <div className="novyx-cta-band__glow" aria-hidden="true" />
          <div className="container novyx-cta-band__inner">
            <span className="eyebrow eyebrow--dark">Ready when you are</span>
            <h2 className="novyx-cta-band__title">
              The future doesn&apos;t wait.
              <br />
              Neither should your ideas.
            </h2>
            <p className="novyx-cta-band__copy">
              Partner with NOVYX Solutions to design, engineer, and ship
              intelligent software built for what comes next.
            </p>
            <div className="novyx-cta-band__actions">
              <a
                href="/contact"
                className="btn btn--primary"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate("/contact");
                }}
              >
                Let&apos;s build something extraordinary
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
          <NovyxLogo size={36} reversed withWordmark withTagline />
          <p className="novyx-footer__desc">
            NOVYX Solutions builds AI-powered systems, computer vision
            platforms, custom software, and business automation.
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
                  {service.title}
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
        </div>
      </div>
    </footer>
  );
}
