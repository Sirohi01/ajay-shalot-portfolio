import Image from "next/image";
import { ChevronUp, GraduationCap, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import Navigation from "./navigation";
import { experience, highlights, profile, strengths, tools } from "./profile";

export default function Portfolio() {
  return (
    <>
      <a href="#main-content" className="skip-link">Skip to content</a>
      <Navigation />
      <main id="main-content" tabIndex={-1}>
        <section className="hero" id="top" aria-labelledby="hero-title">
          <div className="shell hero-grid">
            <div className="hero-copy">
              <p className="eyebrow hero-eyebrow">{profile.targetRole} candidate</p>
              <h1 id="hero-title"><span>Ajay</span>{" "}<em>Shalot</em></h1>
              <p className="hero-intro">
                I bring experience in campaign execution, performance reporting and customer follow-up
                to executive coordination and day-to-day operations.
              </p>
              <div className="hero-actions">
                <a className="button button-primary" href="#experience">View experience</a>
                <a className="button button-outline" href="#contact">Get in touch</a>
              </div>
            </div>
            <figure className="hero-portrait">
              <div className="portrait-image">
                <Image src="/ajay-shalot-executive.webp" alt="Professional portrait of Ajay Shalot" fill preload />
              </div>
              <figcaption className="portrait-location"><MapPin size={16} aria-hidden="true" /> {profile.location}</figcaption>
            </figure>
          </div>
        </section>

        <section className="impact" aria-label="Career highlights">
          <dl className="shell impact-grid">
            {highlights.map(({ value, label }) => (
              <div key={label} className="impact-item">
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="section profile-section" id="about" aria-labelledby="about-title">
          <div className="shell">
            <div className="section-intro section-rule">
              <div>
                <p className="eyebrow">Profile</p>
                <h2 id="about-title">What I bring to the role</h2>
              </div>
              <p className="body-copy">
                Digital marketing taught me to plan campaigns and make results easy to understand.
                In real estate sales, I learned to qualify enquiries and keep track of next steps.
                I want to apply those skills to supporting leadership and coordinating work across teams.
              </p>
            </div>
            <div className="strength-grid">
              {strengths.map(({ icon: Icon, title, description, image }) => (
                <article className="strength-card" key={title}>
                  <div className="strength-image"><Image src={image} alt="" fill /></div>
                  <div className="strength-copy">
                    <div className="strength-heading">
                      <Icon size={20} aria-hidden="true" />
                      <h3>{title}</h3>
                    </div>
                    <p>{description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section experience" id="experience" aria-labelledby="experience-title">
          <div className="shell">
            <div className="career-intro">
              <div>
                <p className="eyebrow">Experience</p>
                <h2 id="experience-title">Career history</h2>
                <p className="body-copy mt-3 max-w-sm">Work across lead generation, organic search and real estate sales.</p>
              </div>
              <div className="experience-image">
                <Image src="/conference-room.webp" alt="" fill />
              </div>
            </div>
            <ol className="timeline" role="list">
              {experience.map(({ title, company, period, description, outcomes }) => (
                <li className="timeline-entry" key={title}>
                  <p className="period">{period}</p>
                  <div className="career-role">
                    <h3>{title}</h3>
                    <p className="company">{company}</p>
                    <p className="body-copy mt-2">{description}</p>
                  </div>
                  {outcomes.length > 0 && (
                    <ul className="career-results" aria-label="Results" role="list">
                      {outcomes.map((outcome) => <li key={outcome}>{outcome}</li>)}
                    </ul>
                  )}
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="section toolkit" id="tools" aria-labelledby="tools-title">
          <div className="shell toolkit-inner">
            <div className="toolkit-heading">
              <p className="eyebrow">Toolkit & education</p>
              <h2 id="tools-title">Tools I work with</h2>
            </div>
            <div className="tool-grid">
              {tools.map(({ title, items }) => (
                <div className="tool-group" key={title}>
                  <h3>{title}</h3>
                  <ul className="pills" role="list">
                    {items.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                </div>
              ))}
            </div>
            <div className="education">
              <span className="icon-tile"><GraduationCap size={23} aria-hidden="true" /></span>
              <div>
                <h3>B.Com (Hons.)</h3>
                <p>Delhi University</p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <footer className="site-footer" id="contact" aria-labelledby="contact-title">
        <div className="contact-section">
          <div className="shell contact-grid">
            <div>
              <p className="eyebrow">Contact</p>
              <h2 id="contact-title">Let’s connect.</h2>
              <p className="body-copy mt-3">Get in touch about Assistant Executive Officer opportunities.</p>
            </div>
            <address className="contact-links">
              <a href={`mailto:${profile.email}`}><Mail size={21} aria-hidden="true" /><span><strong>Email</strong>{profile.email}</span></a>
              <a href={`tel:${profile.phoneLink}`}><Phone size={21} aria-hidden="true" /><span><strong>Phone</strong>{profile.phone}</span></a>
              <a href={profile.whatsapp}><MessageCircle size={21} aria-hidden="true" /><span><strong>WhatsApp</strong>Message Ajay</span></a>
            </address>
          </div>
        </div>
        <div className="footer-bottom">
          <div className="shell flex flex-wrap items-center justify-between gap-x-5 gap-y-2">
            <a className="brand" href="#top">
              <span className="monogram" aria-hidden="true">AS</span>
              {profile.name}
            </a>
            <a className="back-to-top" href="#top">Back to top <ChevronUp size={17} aria-hidden="true" /></a>
          </div>
        </div>
      </footer>
    </>
  );
}
