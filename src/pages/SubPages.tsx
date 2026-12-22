import { useState, type FormEvent } from "react";
import { ArrowUpRight, CheckCircle2, Mail, ShieldCheck } from "lucide-react";
import {
  INDUSTRIES,
  METHODOLOGY_STEPS,
  PROJECTS,
  SERVICES,
  SOLUTIONS,
  type RoutePath,
} from "../data/novyx";
import "./SubPages.css";

interface SubPageProps {
  onNavigate: (path: RoutePath) => void;
}

interface PageHeroProps {
  eyebrow: string;
  title: string;
  subtitle: string;
}

function PageHero({ eyebrow, title, subtitle }: PageHeroProps) {
  return (
    <section className="subpage-hero">
      <div className="container subpage-hero__inner">
        <span className="eyebrow eyebrow--dark">{eyebrow}</span>
        <h1>{title}</h1>
        <p>{subtitle}</p>
      </div>
    </section>
  );
}

export function ServicesPage({ onNavigate }: SubPageProps) {
  return (
    <>
      <PageHero
        eyebrow="WHAT WE DO / 01—06"
        title="TECHNOLOGY WITHOUT LIMITS."
        subtitle="Six focused engineering practices spanning applied AI, computer vision, custom platforms, digital experiences, automation, and integration."
      />
      <section className="subpage-band subpage-band--light">
        <div className="container subpage-grid">
          {SERVICES.map((service) => (
            <article key={service.id} className="subpage-card">
              <span className="subpage-card__code">
                {service.code} // {service.tags}
              </span>
              <h2>{service.title}</h2>
              <p>{service.summary}</p>
              <ul>
                {service.capabilities.map((cap) => (
                  <li key={cap}>{cap}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        <div className="container subpage-cta-row">
          <a
            href="/contact"
            className="btn btn--primary"
            onClick={(e) => {
              e.preventDefault();
              onNavigate("/contact");
            }}
          >
            Discuss a service scope
            <ArrowUpRight size={16} />
          </a>
        </div>
      </section>
    </>
  );
}

export function SolutionsPage({ onNavigate }: SubPageProps) {
  return (
    <>
      <PageHero
        eyebrow="SOLUTIONS"
        title="Custom systems tailored to real operations."
        subtitle="Modular architectures designed to integrate cleanly with your existing infrastructure."
      />
      <section className="subpage-band subpage-band--light">
        <div className="container subpage-grid">
          {SOLUTIONS.map((sol) => (
            <article key={sol.title} className="subpage-card">
              <span className="subpage-card__code">{sol.audience}</span>
              <h2>{sol.title}</h2>
              <p>{sol.summary}</p>
              <ul>
                {sol.deliverables.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        <div className="container subpage-cta-row">
          <a
            href="/projects"
            className="btn btn--ghost-light"
            onClick={(e) => {
              e.preventDefault();
              onNavigate("/projects");
            }}
          >
            Explore featured work
          </a>
        </div>
      </section>
    </>
  );
}

export function IndustriesPage({ onNavigate }: SubPageProps) {
  return (
    <>
      <PageHero
        eyebrow="INDUSTRIES"
        title="BUILT FOR REAL-WORLD IMPACT."
        subtitle="Where intelligent software, computer vision, and automation create immediate operational leverage."
      />
      <section className="subpage-band subpage-band--light">
        <div className="container subpage-grid subpage-grid--two">
          {INDUSTRIES.map((industry) => (
            <article key={industry.id} className="subpage-card">
              <span className="subpage-card__code">{industry.code}</span>
              <h2>{industry.title}</h2>
              <p>
                <strong>Challenge:</strong> {industry.challenge}
              </p>
              <p>
                <strong>Solution:</strong> {industry.solution}
              </p>
              <div className="subpage-tags">
                {industry.capabilities.map((cap) => (
                  <span key={cap}>{cap}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
        <div className="container subpage-cta-row">
          <a
            href="/contact"
            className="btn btn--primary"
            onClick={(e) => {
              e.preventDefault();
              onNavigate("/contact");
            }}
          >
            Talk about your industry
            <ArrowUpRight size={16} />
          </a>
        </div>
      </section>
    </>
  );
}

export function ProjectsPage({ onNavigate }: SubPageProps) {
  return (
    <>
      <PageHero
        eyebrow="SELECTED WORK"
        title="IDEAS BECOME REALITY."
        subtitle="Active engineering initiatives—including SafeSphere—and reusable system blueprints presented with zero fabricated claims."
      />
      <section className="subpage-band subpage-band--light">
        <div className="container subpage-grid">
          {PROJECTS.map((project) => (
            <article key={project.id} className="subpage-card">
              <span className="subpage-card__code">
                {project.tag} • {project.status}
              </span>
              <h2>{project.title}</h2>
              <p>{project.summary}</p>
              <ul>
                {project.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
              <div className="subpage-tags">
                {project.stack.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
        <div className="container subpage-cta-row">
          <a
            href="/contact"
            className="btn btn--primary"
            onClick={(e) => {
              e.preventDefault();
              onNavigate("/contact");
            }}
          >
            Request a walkthrough
            <ArrowUpRight size={16} />
          </a>
        </div>
      </section>
    </>
  );
}

export function AboutPage({ onNavigate }: SubPageProps) {
  return (
    <>
      <PageHero
        eyebrow="ABOUT NOVYX"
        title="KNOW WHAT'S NEXT."
        subtitle="NOVYX Solutions unites applied AI, computer vision, and modern software engineering to turn ambitious ideas into dependable systems."
      />
      <section className="subpage-band subpage-band--light">
        <div className="container about-split">
          <div className="about-block">
            <h2>Our Vision</h2>
            <p>
              Technology should move organizations forward without unnecessary
              complexity. Every system we architect pairs high-craft human
              interfaces with resilient engineering underneath.
            </p>
            <p>
              Rather than inflating claims, we focus on verifiable
              capabilities, clean codebases, and measurable operational clarity.
            </p>
            <a
              href="/contact"
              className="btn btn--primary"
              onClick={(e) => {
                e.preventDefault();
                onNavigate("/contact");
              }}
            >
              Partner with NOVYX
              <ArrowUpRight size={16} />
            </a>
          </div>

          <div className="about-steps">
            {METHODOLOGY_STEPS.map((s) => (
              <div key={s.step} className="subpage-card">
                <span className="subpage-card__code">{s.step}</span>
                <h3>{s.title}</h3>
                <p>{s.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <PageHero
        eyebrow="CONTACT"
        title="LET'S BUILD WHAT'S NEXT."
        subtitle="Tell us what you are building, automating, or integrating. We respond with a clear technical perspective."
      />
      <section className="subpage-band subpage-band--light">
        <div className="container contact-layout">
          <div className="contact-info">
            <h2>Direct Channels</h2>
            <p>
              Reach out for applied AI, computer vision, custom software, or
              systems integration.
            </p>
            <div className="contact-detail">
              <Mail size={18} />
              <span>contact@novyxsolutions.com</span>
            </div>
            <div className="contact-detail">
              <ShieldCheck size={18} />
              <span>No spam, no third-party data resale.</span>
            </div>
          </div>

          <div className="contact-card">
            {submitted ? (
              <div className="contact-success">
                <CheckCircle2 size={32} />
                <h3>Enquiry received</h3>
                <p>
                  Thank you for reaching out to NOVYX Solutions. Connect your
                  preferred form backend (e.g. Cloudflare Workers, Formspree, or
                  Resend) to route submissions directly to your inbox.
                </p>
                <button
                  type="button"
                  className="btn btn--ghost-light"
                  onClick={() => setSubmitted(false)}
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit}>
                <label>
                  <span>Full Name</span>
                  <input type="text" name="name" required placeholder="Your name" />
                </label>
                <label>
                  <span>Work Email</span>
                  <input
                    type="email"
                    name="email"
                    required
                    placeholder="you@company.com"
                  />
                </label>
                <label>
                  <span>Area of Interest</span>
                  <select name="service" defaultValue="ai-ml">
                    {SERVICES.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.title}
                      </option>
                    ))}
                  </select>
                </label>
                <label>
                  <span>Project Summary</span>
                  <textarea
                    name="message"
                    rows={4}
                    required
                    placeholder="Briefly describe your goals, timeline, and current stack..."
                  />
                </label>
                <button type="submit" className="btn btn--primary">
                  Send Enquiry
                  <ArrowUpRight size={16} />
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}

export function PrivacyPage() {
  return (
    <>
      <PageHero
        eyebrow="LEGAL"
        title="Privacy Policy"
        subtitle="How NOVYX Solutions handles enquiry details and website telemetry."
      />
      <section className="subpage-band subpage-band--light">
        <div className="container legal-copy">
          <h2>Information We Collect</h2>
          <p>
            When you submit an enquiry through our contact form, we collect only
            the name, email address, and project details you voluntarily provide
            to respond to your request.
          </p>
          <h2>Use &amp; Retention</h2>
          <p>
            We do not sell, rent, or trade contact information with third
            parties. Enquiry data is retained only as long as needed to
            communicate about your project or comply with legal obligations.
          </p>
          <h2>Contact</h2>
          <p>
            For privacy questions or data removal requests, email{" "}
            <strong>contact@novyxsolutions.com</strong>.
          </p>
        </div>
      </section>
    </>
  );
}

export function TermsPage() {
  return (
    <>
      <PageHero
        eyebrow="LEGAL"
        title="Terms of Use"
        subtitle="General terms governing use of the NOVYX Solutions website."
      />
      <section className="subpage-band subpage-band--light">
        <div className="container legal-copy">
          <h2>Scope of Information</h2>
          <p>
            Content published on this site describes NOVYX Solutions&apos;
            engineering capabilities and active R&amp;D initiatives. Specific
            project deliverables, timelines, and service-level commitments are
            governed exclusively by signed client agreements.
          </p>
          <h2>Intellectual Property</h2>
          <p>
            The NOVYX name, forward-arrow mark, and original site materials are
            the property of NOVYX Solutions.
          </p>
        </div>
      </section>
    </>
  );
}
