import { useMemo, useState } from "react";
import {
  ABOUT_PARAGRAPHS,
  CONTACT,
  EDUCATION,
  EXPERIENCE,
  FOOTER,
  HERO,
  MARQUEE_ITEMS,
  NAV_ITEMS,
  PROFILE_TRAITS,
  PROJECTS,
  SECTION_HEADERS,
  SKILL_GROUPS,
} from "./constants";
import {
  FaArrowRight,
  FaEnvelope,
  FaGithub,
  FaLinkedin,
  FaLocationArrow,
  FaPhoneAlt,
} from "react-icons/fa";

const contactIcons = {
  email: <FaEnvelope />,
  linkedin: <FaLinkedin />,
  github: <FaGithub />,
  phone: <FaPhoneAlt />,
};

const App = () => {
  const [projectPointer, setProjectPointer] = useState({});
  const marqueeItems = useMemo(() => [...MARQUEE_ITEMS, ...MARQUEE_ITEMS], []);

  const handleProjectPointer = (slug) => (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;

    setProjectPointer((current) => ({
      ...current,
      [slug]: {
        "--mx": `${x}%`,
        "--my": `${y}%`,
      },
    }));
  };

  return (
    <>
      <nav className="topbar">
        <a className="tb-logo" href="#top">
          SN.ENG
        </a>
        <ul className="tb-nav">
          {NAV_ITEMS.map((item) => (
            <li key={item.href}>
              <a href={item.href}>{item.label}</a>
            </li>
          ))}
        </ul>
        <a className="tb-hire" href={`mailto:${CONTACT.email}`}>
          Hire me <FaArrowRight />
        </a>
      </nav>

      <main id="top" className="page">
        <section className="hero-bento reveal">
          <div className="tile tile-name">
            <div className="hero-eyebrow">
              <span className="dot"></span>
              {HERO.availability}
            </div>
            <h1 className="hero-name">
              {HERO.nameFirst}
              <br />
              <span className="italic">{HERO.nameLast}</span>
            </h1>
            <p className="hero-sub">
              <strong>{HERO.title}</strong> {HERO.summary}
            </p>
          </div>

          <div className="tile tile-loc">
            <div>
              <div className="loc-label">Based in</div>
              <div className="loc-city">
                {HERO.location.city},
                <br />
                {HERO.location.state}
              </div>
              <div className="loc-state">{HERO.location.country}</div>
            </div>
            <div className="loc-bottom">{CONTACT.phone}</div>
          </div>

          <div className="stats-row">
            {HERO.stats.map((stat, index) => (
              <div className="stat-tile reveal" data-delay={index + 1} key={stat.label}>
                <span className="stat-n">{stat.value}</span>
                <span className="stat-l">{stat.label}</span>
              </div>
            ))}
          </div>
        </section>

        <div className="marquee-wrap">
          <div className="marquee-track">
            {marqueeItems.map((item, index) => (
              <span className="marquee-item" key={`${item}-${index}`}>
                {item}
                <span className="m-dot">*</span>
              </span>
            ))}
          </div>
        </div>

        <section id="about" className="about-wrap">
          <div className="reveal">
            <div className="about-tag">{SECTION_HEADERS.about.tag}</div>
            <h2 className="about-h">
              I build things
              <br />
              that <em>actually</em>
              <br />
              go live.
            </h2>
            <div className="about-body">
              {ABOUT_PARAGRAPHS.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>

          <div className="trait-grid reveal">
            {PROFILE_TRAITS.map((trait) => (
              <div className="trait" key={trait.name}>
                <div className="trait-icon">{trait.icon}</div>
                <div className="trait-text">
                  <div className="trait-name">{trait.name}</div>
                  <div className="trait-desc">{trait.description}</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="skills" className="skills-wrap reveal">
          <div className="section-header">
            <span className="sh-tag">{SECTION_HEADERS.skills.tag}</span>
            <span className="sh-title">{SECTION_HEADERS.skills.title}</span>
          </div>
          <div className="skills-bento">
            {SKILL_GROUPS.map((group) => (
              <div
                className={`sk-group${group.wide ? " wide" : ""}`}
                key={group.title}
              >
                <div className="sk-gname">{group.title}</div>
                <div className="sk-pills">
                  {group.items.map((item) => (
                    <span
                      className={`skp${item.featured ? " top" : ""}`}
                      key={item.label}
                    >
                      {item.label}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="experience" className="exp-wrap">
          <div className="section-header reveal">
            <span className="sh-tag">{SECTION_HEADERS.experience.tag}</span>
            <span className="sh-title">{SECTION_HEADERS.experience.title}</span>
          </div>
          <div className="exp-list">
            {EXPERIENCE.map((item) => (
              <article className="exp-row reveal" key={item.title + item.company}>
                <div className="exp-left">
                  <div className="exp-date">{item.date}</div>
                  <span className={`exp-badge${item.badgeVariant ? ` ${item.badgeVariant}` : ""}`}>
                    {item.badge}
                  </span>
                </div>
                <div className="exp-right">
                  <div className="exp-title">{item.title}</div>
                  <div className="exp-co">
                    {item.company}
                    {item.location ? ` | ${item.location}` : ""}
                  </div>
                  <div className="exp-desc">
                    {item.description.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                  {item.links?.length ? (
                    <div className="exp-links">
                      {item.links.map((link) => (
                        <a
                          className="exp-link"
                          href={link.href}
                          key={link.href}
                          rel="noreferrer"
                          target="_blank"
                        >
                          {link.label} <FaArrowRight />
                        </a>
                      ))}
                    </div>
                  ) : null}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="projects" className="projects-wrap">
          <div className="section-header reveal">
            <span className="sh-tag">{SECTION_HEADERS.projects.tag}</span>
            <span className="sh-title">{SECTION_HEADERS.projects.title}</span>
          </div>
          <div className="proj-bento">
            {PROJECTS.map((project) => (
              <article
                className={`proj-card reveal${project.featured ? " big" : ""}`}
                key={project.slug}
                onMouseMove={handleProjectPointer(project.slug)}
                style={projectPointer[project.slug]}
              >
                <div className="proj-num-bg">{project.number}</div>
                <div className="proj-top-row">
                  <span className={`proj-status${project.statusVariant ? ` ${project.statusVariant}` : ""}`}>
                    {project.status}
                  </span>
                  {project.href ? (
                    <a
                      className="proj-ext"
                      href={project.href}
                      rel="noreferrer"
                      target="_blank"
                    >
                      <FaLocationArrow />
                    </a>
                  ) : null}
                </div>
                <div className="proj-card-name">{project.title}</div>
                <div className="proj-card-desc">
                  {project.description.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
                <div className="proj-tags">
                  {project.tags.map((tag) => (
                    <span className="pt" key={tag}>
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="edu-wrap reveal">
          <div className="section-header">
            <span className="sh-tag">{SECTION_HEADERS.education.tag}</span>
            <span className="sh-title">{SECTION_HEADERS.education.title}</span>
          </div>
          <div className="edu-row">
            {EDUCATION.map((item) => (
              <article className="edu-card" key={item.degree}>
                <div className="edu-bg">{item.monogram}</div>
                <div className="edu-yr">{item.year}</div>
                <div className="edu-deg">{item.degree}</div>
                <div className="edu-inst">{item.institution}</div>
              </article>
            ))}
          </div>
        </section>

        <section id="contact" className="contact-wrap reveal">
          <div>
            <div className="sh-tag contact-tag">{SECTION_HEADERS.contact.tag}</div>
            <div className="contact-heading">
              Let&apos;s build
              <br />
              something
              <br />
              <em>real.</em>
            </div>
            <p className="contact-sub">{CONTACT.pitch}</p>
            <a className="contact-big-btn" href={`mailto:${CONTACT.email}`}>
              Say hello <FaArrowRight />
            </a>
          </div>

          <div className="contact-links-col">
            {CONTACT.links.map((link) => (
              <a
                className="cl-item"
                href={link.href}
                key={link.label}
                rel={link.external ? "noreferrer" : undefined}
                target={link.external ? "_blank" : undefined}
              >
                <span className="cl-label">
                  {contactIcons[link.icon]}
                  {link.label}
                </span>
                <span className="cl-arrow">
                  <FaArrowRight />
                </span>
              </a>
            ))}
          </div>
        </section>
      </main>

      <footer className="footer-bar">
        <span>{FOOTER.left}</span>
        <span>{FOOTER.right}</span>
      </footer>
    </>
  );
};

export default App;
