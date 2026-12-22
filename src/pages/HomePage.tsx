import { lazy, Suspense, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowDown, ArrowUpRight, ChevronDown } from "lucide-react";
import {
  INDUSTRIES,
  METHODOLOGY_STEPS,
  PROJECTS,
  SERVICES,
  TECH_CATEGORIES,
  type RoutePath,
} from "../data/novyx";
import { NovyxLogo } from "../components/NovyxLogo";
import { ServiceVisual } from "../components/ServiceVisual";
import "./HomePage.css";

const HeroArrowScene = lazy(() => import("../components/three/HeroArrowScene"));
const TechNetworkScene = lazy(
  () => import("../components/three/TechNetworkScene")
);

interface HomePageProps {
  onNavigate: (path: RoutePath) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const pageRef = useRef<HTMLDivElement>(null);
  const heroScrollRef = useRef(0);
  const techScrollRef = useRef(0);
  const projectsSectionRef = useRef<HTMLElement>(null);
  const projectsTrackRef = useRef<HTMLDivElement>(null);

  const [activeServiceIdx, setActiveServiceIdx] = useState(0);
  const [expandedMobileService, setExpandedMobileService] = useState<
    string | null
  >(SERVICES[0].id);
  const [activeIndustryId, setActiveIndustryId] = useState(INDUSTRIES[0].id);
  const [enable3D] = useState(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    return !reduced && window.innerWidth >= 768;
  });

  const activeService = SERVICES[activeServiceIdx] ?? SERVICES[0];
  const activeIndustry =
    INDUSTRIES.find((i) => i.id === activeIndustryId) ?? INDUSTRIES[0];

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // Scene 01: Opening masterclass entrance
        const introTl = gsap.timeline({
          defaults: { ease: "power3.out" },
        });

        introTl
          .fromTo(
            ".hero-scanline",
            { scaleX: 0, opacity: 1 },
            { scaleX: 1, duration: 0.7, ease: "power2.inOut" }
          )
          .to(".hero-scanline", { opacity: 0, duration: 0.4 })
          .from(
            ".hero-mask-line",
            { yPercent: 110, duration: 0.85, stagger: 0.1 },
            "-=0.45"
          )
          .from(
            ".hero-fade-in",
            { y: 20, autoAlpha: 0, duration: 0.65, stagger: 0.08 },
            "-=0.5"
          );

        // Scene 01: Scroll-linked typography split & 3D depth
        ScrollTrigger.create({
          trigger: ".scene-hero",
          start: "top top",
          end: "bottom top",
          scrub: true,
          onUpdate: (self) => {
            heroScrollRef.current = self.progress;
          },
        });

        gsap.to(".hero-headline", {
          y: -70,
          opacity: 0.25,
          ease: "none",
          scrollTrigger: {
            trigger: ".scene-hero",
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });

        // Scene 02: Editorial story line reveal + translucent arrow pass
        gsap.from(".story-line", {
          y: 36,
          autoAlpha: 0,
          duration: 0.75,
          stagger: 0.12,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".scene-story",
            start: "top 72%",
            once: true,
          },
        });

        gsap.fromTo(
          ".story-bg-arrow",
          { xPercent: -18, opacity: 0.03 },
          {
            xPercent: 14,
            opacity: 0.08,
            ease: "none",
            scrollTrigger: {
              trigger: ".scene-story",
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );

        // Scene 04: Tech Network scroll progress
        ScrollTrigger.create({
          trigger: ".scene-tech",
          start: "top bottom",
          end: "bottom top",
          scrub: true,
          onUpdate: (self) => {
            techScrollRef.current = self.progress;
          },
        });

        gsap.from(".tech-pill", {
          scale: 0.9,
          autoAlpha: 0,
          duration: 0.55,
          stagger: 0.06,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".scene-tech",
            start: "top 72%",
            once: true,
          },
        });

        // Scene 06: Asymmetric industry mosaic parallax
        gsap.utils.toArray<HTMLElement>(".industry-tile").forEach((tile) => {
          const speed = Number(tile.dataset.speed ?? "1");
          gsap.to(tile, {
            y: (1 - speed) * 60,
            ease: "none",
            scrollTrigger: {
              trigger: ".scene-industries",
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          });
        });

        // Scene 07: Vertical methodology timeline fill
        gsap.fromTo(
          ".method-line__fill",
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: ".method-timeline",
              start: "top 72%",
              end: "bottom 65%",
              scrub: 0.6,
            },
          }
        );

        gsap.from(".method-step", {
          x: 24,
          autoAlpha: 0,
          duration: 0.6,
          stagger: 0.14,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".method-timeline",
            start: "top 75%",
            once: true,
          },
        });
      });

      // Scene 05: Horizontal editorial portfolio on desktop
      mm.add(
        "(min-width: 960px) and (prefers-reduced-motion: no-preference)",
        () => {
          const section = projectsSectionRef.current;
          const track = projectsTrackRef.current;
          if (!section || !track) return;

          const getDistance = () =>
            Math.max(0, track.scrollWidth - window.innerWidth + 120);

          gsap.to(track, {
            x: () => -getDistance(),
            ease: "none",
            scrollTrigger: {
              trigger: section,
              pin: true,
              scrub: 0.85,
              start: "top top",
              end: () => `+=${getDistance() + 260}`,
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
    <div ref={pageRef} className="beyond-page">
      {/* SCENE 01 — OPENING EXPERIENCE (DEEP BLACK) */}
      <section className="scene-hero">
        <div className="hero-scanline" aria-hidden="true" />
        <div className="hero-ambient" aria-hidden="true" />

        <div className="container hero-stage">
          <div className="hero-copy">
            <span className="eyebrow eyebrow--dark hero-fade-in">
              INNOVATION / INTELLIGENCE / ENGINEERING
            </span>

            <h1 className="hero-headline">
              <span className="hero-mask">
                <span className="hero-mask-line">WE DON&apos;T FOLLOW</span>
              </span>
              <span className="hero-mask">
                <span className="hero-mask-line">THE FUTURE.</span>
              </span>
              <span className="hero-mask">
                <span className="hero-mask-line hero-mask-line--accent">
                  WE BUILD WHAT&apos;S NEXT.
                </span>
              </span>
            </h1>

            <p className="hero-sub hero-fade-in">
              Intelligent technology. Extraordinary possibilities.
            </p>

            <div className="hero-actions hero-fade-in">
              <a
                href="/services"
                className="btn btn--primary"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate("/services");
                }}
              >
                Explore NOVYX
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

          <div className="hero-3d-wrap" aria-hidden="true">
            {enable3D ? (
              <Suspense
                fallback={
                  <div className="hero-3d-fallback">
                    <NovyxLogo size={150} withWordmark={false} />
                  </div>
                }
              >
                <HeroArrowScene scrollProgressRef={heroScrollRef} />
              </Suspense>
            ) : (
              <div className="hero-3d-fallback">
                <NovyxLogo size={150} withWordmark={false} />
              </div>
            )}
          </div>
        </div>

        <div className="container hero-scroll-cue hero-fade-in">
          <span>SCROLL TO DISCOVER</span>
          <ArrowDown size={15} />
        </div>
      </section>

      {/* SCENE 02 — EDITORIAL COMPANY STORY (WARM OFF-WHITE) */}
      <section className="scene-story">
        <div className="story-bg-arrow" aria-hidden="true">
          <NovyxLogo size={540} withWordmark={false} />
        </div>
        <div className="container story-inner">
          <span className="eyebrow eyebrow--light story-line">
            KNOW WHAT&apos;S NEXT.
          </span>
          <h2 className="story-headline story-line">
            THE <span className="story-highlight">WORLD</span> IS CHANGING.
            <br />
            YOUR <span className="story-highlight">TECHNOLOGY</span> SHOULD TOO.
          </h2>
          <div className="story-column story-line">
            <p>
              NOVYX Solutions brings together artificial intelligence, software
              engineering, and intelligent automation to create technology that
              solves real-world challenges.
            </p>
            <a
              href="/about"
              className="btn btn--ghost-light"
              onClick={(e) => {
                e.preventDefault();
                onNavigate("/about");
              }}
            >
              Our story &amp; vision
              <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
      </section>

      {/* SCENE 03 — INTERACTIVE SERVICE DIRECTORY (DEEP BLACK) */}
      <section
        className="scene-services"
        style={{ "--active-tint": activeService.tint } as React.CSSProperties}
      >
        <div className="container">
          <div className="directory-header">
            <span className="eyebrow eyebrow--dark">WHAT WE DO / 01—06</span>
            <h2 className="directory-title">TECHNOLOGY WITHOUT LIMITS.</h2>
          </div>

          {/* Desktop Interactive Directory */}
          <div className="directory-desktop">
            <div className="directory-list" role="list">
              {SERVICES.map((svc, idx) => {
                const isActive = idx === activeServiceIdx;
                return (
                  <button
                    key={svc.id}
                    type="button"
                    role="listitem"
                    className={`directory-row ${isActive ? "is-active" : ""}`}
                    onMouseEnter={() => setActiveServiceIdx(idx)}
                    onFocus={() => setActiveServiceIdx(idx)}
                    onClick={() => onNavigate("/services")}
                  >
                    <span className="directory-row__num">{svc.code}</span>
                    <span className="directory-row__main">
                      <span className="directory-row__title">
                        {svc.shortTitle}
                      </span>
                      <span className="directory-row__tags">{svc.tags}</span>
                    </span>
                    <ArrowUpRight size={20} className="directory-row__arrow" />
                  </button>
                );
              })}
            </div>

            <div className="directory-stage">
              <span className="directory-stage__bgnum" aria-hidden="true">
                {activeService.code}
              </span>
              <div className="directory-stage__visual">
                <ServiceVisual kind={activeService.visual} />
              </div>
              <div className="directory-stage__copy">
                <h3>{activeService.title}</h3>
                <p>{activeService.summary}</p>
                <ul>
                  {activeService.capabilities.map((cap) => (
                    <li key={cap}>{cap}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Mobile Tap-to-Expand Directory */}
          <div className="directory-mobile">
            {SERVICES.map((svc) => {
              const open = expandedMobileService === svc.id;
              return (
                <div
                  key={svc.id}
                  className={`directory-acc ${open ? "is-open" : ""}`}
                >
                  <button
                    type="button"
                    className="directory-acc__trigger"
                    aria-expanded={open}
                    onClick={() =>
                      setExpandedMobileService(open ? null : svc.id)
                    }
                  >
                    <span className="directory-row__num">{svc.code}</span>
                    <span className="directory-row__title">
                      {svc.shortTitle}
                    </span>
                    <ChevronDown size={18} className="directory-acc__chev" />
                  </button>
                  {open && (
                    <div className="directory-acc__panel">
                      <p>{svc.summary}</p>
                      <div className="directory-acc__vis">
                        <ServiceVisual kind={svc.visual} />
                      </div>
                      <ul>
                        {svc.capabilities.map((cap) => (
                          <li key={cap}>{cap}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SCENE 04 — 3D TECHNOLOGY PLAYGROUND */}
      <section className="scene-tech">
        <div className="container tech-layout">
          <div className="tech-copy">
            <span className="eyebrow eyebrow--dark">
              TECHNOLOGY PLAYGROUND
            </span>
            <h2 className="tech-title">
              BEYOND CODE.
              <br />
              INTO INTELLIGENCE.
            </h2>
            <p className="tech-subtitle">
              An interconnected engineering stack uniting perception,
              prediction, cloud infrastructure, and human-centered interfaces.
            </p>
            <div className="tech-pills">
              {TECH_CATEGORIES.map((cat) => (
                <span key={cat} className="tech-pill">
                  {cat}
                </span>
              ))}
            </div>
          </div>

          <div className="tech-canvas-wrap">
            {enable3D ? (
              <Suspense
                fallback={
                  <div className="tech-2d-fallback">
                    <ServiceVisual kind="neural" />
                  </div>
                }
              >
                <TechNetworkScene scrollProgressRef={techScrollRef} />
              </Suspense>
            ) : (
              <div className="tech-2d-fallback">
                <ServiceVisual kind="neural" />
              </div>
            )}
          </div>
        </div>
      </section>

      {/* SCENE 05 — SELECTED WORK: EDITORIAL PORTFOLIO (WARM OFF-WHITE) */}
      <section ref={projectsSectionRef} className="scene-projects">
        <div className="container projects-intro">
          <span className="eyebrow eyebrow--light">SELECTED WORK</span>
          <h2 className="projects-headline">IDEAS BECOME REALITY.</h2>
        </div>

        <div ref={projectsTrackRef} className="projects-track">
          {PROJECTS.map((project) => (
            <article key={project.id} className="editorial-project">
              <div className="editorial-project__top">
                <span className="editorial-project__tag">{project.tag}</span>
                <span className="editorial-project__status">
                  {project.status}
                </span>
              </div>

              <div className="editorial-project__body">
                <span className="editorial-project__num" aria-hidden="true">
                  {project.number}
                </span>
                <h3>{project.title}</h3>
                <p className="editorial-project__sub">{project.subtitle}</p>
                <p className="editorial-project__desc">{project.summary}</p>
                <ul>
                  {project.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              </div>

              <div className="editorial-project__foot">
                <div className="editorial-project__stack">
                  {project.stack.map((s) => (
                    <span key={s}>{s}</span>
                  ))}
                </div>
                <a
                  href="/projects"
                  className="editorial-project__link"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate("/projects");
                  }}
                >
                  Explore project
                  <ArrowUpRight size={16} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* SCENE 06 — INDUSTRIES MOSAIC (DEEP BLACK) */}
      <section className="scene-industries">
        <div className="container">
          <div className="industries-header">
            <span className="eyebrow eyebrow--dark">INDUSTRIES</span>
            <h2 className="industries-headline">BUILT FOR REAL-WORLD IMPACT.</h2>
          </div>

          <div className="industries-grid">
            <div className="industries-mosaic">
              {INDUSTRIES.map((ind) => {
                const selected = ind.id === activeIndustry.id;
                return (
                  <button
                    key={ind.id}
                    type="button"
                    data-speed={ind.speed}
                    className={`industry-tile ${selected ? "is-selected" : ""}`}
                    onClick={() => setActiveIndustryId(ind.id)}
                  >
                    <span className="industry-tile__code">{ind.code}</span>
                    <span className="industry-tile__title">{ind.title}</span>
                    <ArrowUpRight size={16} className="industry-tile__icon" />
                  </button>
                );
              })}
            </div>

            <aside className="industry-detail" aria-live="polite">
              <span className="industry-detail__code">
                {activeIndustry.code} // SECTOR BRIEF
              </span>
              <h3>{activeIndustry.title}</h3>
              <div className="industry-detail__block">
                <h4>Challenge</h4>
                <p>{activeIndustry.challenge}</p>
              </div>
              <div className="industry-detail__block">
                <h4>NOVYX Solution</h4>
                <p>{activeIndustry.solution}</p>
              </div>
              <div className="industry-detail__caps">
                {activeIndustry.capabilities.map((cap) => (
                  <span key={cap}>{cap}</span>
                ))}
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* SCENE 07 — THE NOVYX METHODOLOGY (WARM OFF-WHITE) */}
      <section className="scene-method">
        <div className="container method-layout">
          <div className="method-intro">
            <span className="eyebrow eyebrow--light">THE NOVYX METHODOLOGY</span>
            <h2 className="method-headline">
              FROM THE FIRST IDEA TO WHAT&apos;S NEXT.
            </h2>
            <p>
              A disciplined four-stage lifecycle engineered for clarity,
              velocity, and long-term maintainability.
            </p>
          </div>

          <div className="method-timeline">
            <div className="method-line" aria-hidden="true">
              <div className="method-line__fill" />
            </div>

            {METHODOLOGY_STEPS.map((item) => (
              <div key={item.step} className="method-step">
                <span className="method-step__num">{item.step}</span>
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
