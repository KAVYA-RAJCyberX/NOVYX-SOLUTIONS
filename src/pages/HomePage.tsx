import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import {
  ArrowRight,
  ArrowUpRight,
  Brain,
  Code2,
  Cpu,
  Layers,
  Smartphone,
  Video,
  Workflow,
} from "lucide-react";
import {
  APPROACH_STEPS,
  PROJECTS,
  SERVICES,
  TECH_NODES,
  type RoutePath,
  type ServiceItem,
} from "../data/novyx";
import { NovyxLogo } from "../components/NovyxLogo";
import "./HomePage.css";

interface HomePageProps {
  onNavigate: (path: RoutePath) => void;
}

function renderServiceIcon(icon: ServiceItem["icon"]) {
  switch (icon) {
    case "brain":
      return <Brain size={22} />;
    case "video":
      return <Video size={22} />;
    case "code":
      return <Code2 size={22} />;
    case "smartphone":
      return <Smartphone size={22} />;
    case "workflow":
      return <Workflow size={22} />;
    case "layers":
      return <Layers size={22} />;
  }
}

export function HomePage({ onNavigate }: HomePageProps) {
  const pageRef = useRef<HTMLDivElement>(null);
  const projectsTrackRef = useRef<HTMLDivElement>(null);
  const projectsSectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // Section 01: Hero logo & staggered text entrance
        const heroTl = gsap.timeline({
          defaults: { duration: 0.75, ease: "power3.out" },
        });

        heroTl
          .from(".hero-logo-wrap .novyx-mark-part", {
            scale: 0.84,
            y: 18,
            autoAlpha: 0,
            stagger: 0.12,
            transformOrigin: "center center",
          })
          .from(".hero-eyebrow", { y: 18, autoAlpha: 0 }, "-=0.45")
          .from(".hero-line", { y: 36, autoAlpha: 0, stagger: 0.1 }, "-=0.45")
          .from(".hero-sub", { y: 20, autoAlpha: 0 }, "-=0.45")
          .from(".hero-actions", { y: 18, autoAlpha: 0 }, "-=0.45");

        // Subtle floating geometric accents
        gsap.to(".hero-orb--one", {
          y: -18,
          x: 12,
          duration: 5.5,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });

        gsap.to(".hero-orb--two", {
          y: 16,
          x: -14,
          duration: 6.5,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });

        // Section 02: Line-by-line intro reveal
        gsap.from(".intro-reveal", {
          y: 30,
          autoAlpha: 0,
          duration: 0.7,
          stagger: 0.12,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".intro-section",
            start: "top 75%",
            once: true,
          },
        });

        // Section 03: Staggered service cards
        gsap.from(".service-card", {
          y: 40,
          autoAlpha: 0,
          duration: 0.65,
          stagger: 0.09,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".services-grid",
            start: "top 78%",
            once: true,
          },
        });

        // Section 04: Tech showcase nodes
        gsap.from(".tech-node-card", {
          y: 28,
          autoAlpha: 0,
          duration: 0.6,
          stagger: 0.08,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".tech-grid",
            start: "top 78%",
            once: true,
          },
        });

        // Section 06: Approach timeline progress
        gsap.fromTo(
          ".approach-line__fill",
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: ".approach-timeline",
              start: "top 70%",
              end: "bottom 65%",
              scrub: 0.6,
            },
          }
        );

        gsap.from(".approach-step", {
          x: 24,
          autoAlpha: 0,
          duration: 0.6,
          stagger: 0.14,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".approach-timeline",
            start: "top 75%",
            once: true,
          },
        });
      });

      // Section 05: Horizontal scroll for Featured Projects on desktop only
      mm.add(
        "(min-width: 960px) and (prefers-reduced-motion: no-preference)",
        () => {
          const track = projectsTrackRef.current;
          const section = projectsSectionRef.current;
          if (!track || !section) return;

          const getDistance = () =>
            Math.max(0, track.scrollWidth - window.innerWidth + 120);

          gsap.to(track, {
            x: () => -getDistance(),
            ease: "none",
            scrollTrigger: {
              trigger: section,
              pin: true,
              scrub: 0.8,
              start: "top top",
              end: () => `+=${getDistance() + 240}`,
              invalidateOnRefresh: true,
            },
          });
        }
      );

      ScrollTrigger.refresh();
    },
    { scope: pageRef }
  );

  return (
    <div ref={pageRef} className="home-page">
      {/* SECTION 01: CINEMATIC HERO */}
      <section className="hero-section">
        <div className="hero-bg" aria-hidden="true">
          <div className="hero-orb hero-orb--one" />
          <div className="hero-orb hero-orb--two" />
          <div className="hero-plane hero-plane--one" />
          <div className="hero-plane hero-plane--two" />
          <div className="hero-grid-lines" />
        </div>

        <div className="container hero-grid">
          <div className="hero-inner">
            <span className="eyebrow eyebrow--dark hero-eyebrow">
              <span className="hero-dot" aria-hidden="true" />
              NOVYX SOLUTIONS // AI &amp; ENGINEERING
            </span>

            <h1 className="hero-title">
              <span className="hero-line">KNOW WHAT&apos;S</span>
              <span className="hero-line hero-line--accent">NEXT.</span>
            </h1>

            <p className="hero-sub">
              We engineer intelligent software, computer vision systems, and
              autonomous business infrastructure for organizations building the
              next decade.
            </p>

            <div className="hero-actions">
              <a
                href="/solutions"
                className="btn btn--primary"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate("/solutions");
                }}
              >
                Explore our solutions
                <ArrowUpRight size={17} />
              </a>
              <a
                href="/contact"
                className="btn btn--ghost-dark"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate("/contact");
                }}
              >
                Start a project
              </a>
            </div>
          </div>

          <div className="hero-emblem-col">
            <div className="hero-logo-wrap">
              <NovyxLogo size={140} withWordmark={false} />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 02: COMPANY INTRODUCTION (WHITE EDITORIAL) */}
      <section className="intro-section section--light">
        <div className="container intro-inner">
          <span className="eyebrow eyebrow--light intro-reveal">
            About NOVYX Solutions
          </span>
          <h2 className="intro-heading intro-reveal">
            We turn ambitious ideas into intelligent solutions.
          </h2>
          <p className="intro-copy intro-reveal">
            NOVYX Solutions is a technology solutions company focused on custom
            software engineering, applied artificial intelligence, intelligent
            video analytics, and business process automation. We build systems
            that are clean, dependable, and engineered for real-world scale.
          </p>
          <div className="intro-actions intro-reveal">
            <a
              href="/about"
              className="btn btn--ghost-light"
              onClick={(e) => {
                e.preventDefault();
                onNavigate("/about");
              }}
            >
              Our vision &amp; capabilities
              <ArrowRight size={16} />
            </a>
          </div>
        </div>
      </section>

      {/* SECTION 03: OUR SERVICES (DARK NAVY) */}
      <section className="services-section section--dark">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow eyebrow--dark">Our Services</span>
            <h2 className="section-title">
              Six core capabilities. One cohesive engineering standard.
            </h2>
            <p className="section-subtitle">
              From applied AI and computer vision to full-stack platforms and
              systems integration.
            </p>
          </div>

          <div className="services-grid">
            {SERVICES.map((service) => (
              <article key={service.id} className="service-card">
                <div className="service-card__top">
                  <span className="service-card__icon">
                    {renderServiceIcon(service.icon)}
                  </span>
                  <span className="service-card__code">{service.code}</span>
                </div>
                <h3 className="service-card__title">{service.title}</h3>
                <p className="service-card__summary">{service.summary}</p>
                <ul className="service-card__list">
                  {service.capabilities.map((cap) => (
                    <li key={cap}>{cap}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 04: TECHNOLOGY SHOWCASE (WHITE EDITORIAL) */}
      <section className="tech-section section--light">
        <div className="container">
          <div className="section-header section-header--light">
            <span className="eyebrow eyebrow--light">
              <Cpu size={14} />
              Technology Showcase
            </span>
            <h2 className="section-title section-title--light">
              Technology that thinks beyond boundaries.
            </h2>
            <p className="section-subtitle section-subtitle--light">
              Connected intelligence across AI, computer vision, machine
              learning, cloud infrastructure, APIs, and modern software craft.
            </p>
          </div>

          <div className="tech-architecture">
            <div className="tech-hub" aria-hidden="true">
              <NovyxLogo size={44} withWordmark={false} />
              <span>NOVYX Core Architecture</span>
            </div>

            <div className="tech-grid">
              {TECH_NODES.map((node) => (
                <div key={node.id} className="tech-node-card">
                  <span className="tech-node-card__cat">{node.category}</span>
                  <h3>{node.label}</h3>
                  <p>{node.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 05: FEATURED PROJECTS (DARK HORIZONTAL SCROLL) */}
      <section ref={projectsSectionRef} className="projects-section section--dark">
        <div className="container projects-header">
          <span className="eyebrow eyebrow--dark">Featured Work</span>
          <h2 className="section-title">
            Engineered systems &amp; active R&amp;D.
          </h2>
          <p className="section-subtitle">
            Real initiatives in development alongside proven architecture
            blueprints—built without inflated claims.
          </p>
        </div>

        <div ref={projectsTrackRef} className="projects-track">
          {PROJECTS.map((project) => (
            <article key={project.id} className="project-card">
              <div className="project-card__meta">
                <span className="project-card__tag">{project.tag}</span>
                <span className="project-card__status">{project.status}</span>
              </div>
              <h3 className="project-card__title">{project.title}</h3>
              <p className="project-card__summary">{project.summary}</p>
              <ul className="project-card__highlights">
                {project.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <div className="project-card__stack">
                {project.stack.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* SECTION 06: OUR APPROACH (WHITE EDITORIAL) */}
      <section className="approach-section section--light">
        <div className="container approach-layout">
          <div className="approach-intro">
            <span className="eyebrow eyebrow--light">Our Approach</span>
            <h2 className="section-title section-title--light">
              Structured from discovery to delivery.
            </h2>
            <p className="section-subtitle section-subtitle--light">
              Every engagement follows a clear, transparent four-stage
              engineering lifecycle.
            </p>
          </div>

          <div className="approach-timeline">
            <div className="approach-line" aria-hidden="true">
              <div className="approach-line__fill" />
            </div>

            {APPROACH_STEPS.map((item) => (
              <div key={item.step} className="approach-step">
                <span className="approach-step__num">{item.step}</span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
