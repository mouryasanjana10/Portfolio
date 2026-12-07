import { Skills } from "./Skills";
import { useEffect, useRef, useState } from "react";
import { profile, projects, type Project } from "./content";
import { OrbitMark, ProjectArtwork } from "./Artwork";
import CursorGrid from "./components/CursorGrid";
import AccordionGallery from "./components/AccordionGallery";

const navItems = ["About", "Skills", "Work", "Learning", "Contact"];
function Navbar() {
  const [open, setOpen] = useState(false),
    [active, setActive] = useState("");
  const toggle = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-15% 0px -55% 0px" },
    );
    navItems.forEach((n) => {
      const el = document.getElementById(n.toLowerCase());
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);
  return (
    <header className="site-header">
      <a className="brand" href="#top" aria-label="Sanjana, back to top">
        Sanjana<span>.</span>
      </a>
      <button
        ref={toggle}
        className="menu-toggle"
        aria-expanded={open}
        aria-controls="main-nav"
        onKeyDown={(e) => {
          if (e.key === "Escape") setOpen(false);
        }}
        onClick={() => setOpen(!open)}
      >
        {open ? "Close −" : "Menu +"}
      </button>
      <nav
        id="main-nav"
        className={open ? "nav-open" : ""}
        aria-label="Main navigation"
        onKeyDown={(e) => {
          if (e.key === "Escape") {
            setOpen(false);
            toggle.current?.focus();
          }
        }}
      >
        {navItems.map((n) => (
          <a
            key={n}
            href={`#${n.toLowerCase()}`}
            aria-current={active === n.toLowerCase() ? "location" : undefined}
            onClick={() => setOpen(false)}
          >
            {n}
          </a>
        ))}
        <a className="nav-contact" href={`mailto:${profile.email}`}>
          Let’s talk ↗
        </a>
      </nav>
    </header>
  );
}
function Hero({
  dark,
  onToggleTheme,
}: {
  dark: boolean;
  onToggleTheme: () => void;
}) {
  return (
    <section className="hero" aria-labelledby="hero-heading">
      <div className="hero-topline mono">
        <span>THE CURIOUS DESIGNER</span>
        <button
          className="theme-switch"
          type="button"
          role="switch"
          aria-label="Dark theme"
          aria-checked={dark}
          onClick={onToggleTheme}
        >
          <span aria-hidden="true">{dark ? "☾" : "☼"}</span> Dark theme
        </button>
      </div>
      <div className="hero-grid">
        <div className="hero-copy">
          <p className="hello">Hello, I’m</p>
          <h1 id="hero-heading">
            Sanjana
            <br />
            <em>Mourya.</em>
            <span className="name-star" aria-hidden="true">
              ✳
            </span>
          </h1>
          <h2>
            Aspiring UI/UX Designer
            <br />
            <span>& Computer Science Student</span>
          </h2>
          <p className="hero-description">{profile.introduction}</p>
          <div className="hero-actions">
            <a className="primary-link" href="#work">
              View selected work <span>↘</span>
            </a>
            <a className="underlined" href="#contact">
              Get in touch <span>↗</span>
            </a>
          </div>
        </div>
        <figure className="portrait-composition">
          <div className="portrait-outline" aria-hidden="true" />
          <img
            src="/images/sanjana.jpeg"
            alt="Sanjana Mourya smiling outdoors beside a tree"
            width="1080"
            height="1410"
            fetchPriority="high"
          />
        </figure>
      </div>
      <div className="hero-foot mono">
        <span>
          <span className="location-dot" />
          HYDERABAD, INDIA
        </span>
        <span>
          B.TECH CSE — DATA SCIENCE <b>CLASS OF 2029</b>
        </span>
        <a href="#work" aria-label="Scroll to selected work">
          SCROLL TO EXPLORE ↓
        </a>
      </div>
    </section>
  );
}
function SelectedWork({ onOpen }: { onOpen: (p: Project) => void }) {
  const [active, setActive] = useState(0);
  const project = projects[active];
  return (
    <section
      id="work"
      className="selected-work section-pad"
      aria-labelledby="work-heading"
    >
      <div className="section-label mono">IDEAS TAKING SHAPE</div>
      <div className="section-intro">
        <h2 id="work-heading">
          Selected <em>work.</em>
        </h2>
        <p>
          Projects, experiments and ideas taking shape. Select a panel to
          explore.
        </p>
      </div>
      <AccordionGallery
        items={projects.map((project) => ({
          label: project.title,
          image: "",
          content: <ProjectArtwork project={project} />,
        }))}
        defaultIndex={0}
        accentColor="#57d7db"
        overlayColor="#08292d"
        height={490}
        radius={4}
        gap={12}
        tilt={0}
        parallax={0.15}
        expandRatio={0.6}
        onActiveChange={setActive}
      />
      <div className="gallery-summary" aria-live="polite">
        <div>
          <span className="mono category">
            {project.statusDetail || project.status}
          </span>
          <h3>{project.title}</h3>
        </div>
        <div>
          <p>{project.description}</p>
          <p className="mono gallery-tech">
            {project.techStack?.join(" / ") || project.category}
          </p>
          <button className="underlined" onClick={() => onOpen(project)}>
            Explore project ↗
          </button>
        </div>
      </div>
    </section>
  );
}
function AlwaysLearning() {
  return (
    <section
      id="learning"
      className="always-learning section-pad"
      aria-labelledby="learning-heading"
    >
      <div>
        <span className="section-label mono">ROOM TO GROW</span>
        <h2 id="learning-heading">
          Always <em>learning.</em>
        </h2>
        <p>
          Every question is a place to start. I’m building my foundation, trying
          things out, and learning a little more with each project.
        </p>
        <OrbitMark />
      </div>
      <div className="learning-list">
        <article>
          <span className="mono">DESIGN</span>
          <h3>Seeing through someone else’s eyes.</h3>
          <p>
            Exploring UI/UX and learning Figma, with curiosity about what makes
            an interface clear and natural to use.
          </p>
        </article>
        <article>
          <span className="mono">DEVELOPMENT</span>
          <h3>Turning understanding into practice.</h3>
          <p>
            Learning HTML and CSS, developing my programming skills, and
            applying ideas through real-world projects.
          </p>
        </article>
        <article>
          <span className="mono">DISCOVERY</span>
          <h3>Following the next question.</h3>
          <p>
            Exploring artificial intelligence, data science and space
            technology—and the possibilities they open up.
          </p>
        </article>
      </div>
    </section>
  );
}
function ProjectDetail({
  project,
  onClose,
  onNext,
}: {
  project: Project | null;
  onClose: () => void;
  onNext: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const content = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!project) return;
    const d = dialog.current!;
    const previous = document.activeElement as HTMLElement;
    d.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      d.close();
      document.body.style.overflow = "";
      previous?.focus();
    };
  }, [!!project]);
  useEffect(() => {
    if (project) {
      dialog.current?.scrollTo(0, 0);
      content.current?.focus();
    }
  }, [project]);
  return (
    <dialog
      className="project-dialog"
      ref={dialog}
      onCancel={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      aria-labelledby="project-title"
    >
      {project && (
        <>
          <div className="detail-toolbar">
            <span className="mono">SELECTED WORK / PROJECT NOTES</span>
            <button autoFocus onClick={onClose} aria-label="Close project">
              Close ×
            </button>
          </div>
          <div className="detail-content" ref={content} tabIndex={-1}>
            <p className="mono category">{project.category}</p>
            <h2 id="project-title">{project.title}</h2>
            <p className="detail-lead">{project.description}</p>
            <div className="detail-status mono">
              {project.status}
              {project.statusDetail && ` — ${project.statusDetail}`}
            </div>
            <ProjectArtwork project={project} detail />
            <p className="project-disclosure">{project.note}</p>
            <div className="detail-columns">
              <div>
                {project.problem && (
                  <DetailText title="The problem" text={project.problem} />
                )}{" "}
                {project.solution && (
                  <DetailText
                    title="Project objective"
                    text={project.solution}
                  />
                )}{" "}
                {project.approach && (
                  <DetailText title="The approach" text={project.approach} />
                )}
                <h3>
                  {project.slug === "dermadost" || project.slug === "neurosite"
                    ? "Areas of exploration"
                    : "Key features"}
                </h3>
                <ul className="feature-list">
                  {project.features.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
              </div>
              <aside>
                {project.techStack && (
                  <>
                    <h3>Tools & technologies</h3>
                    <p className="stack-list">
                      {project.techStack.join(" · ")}
                    </p>
                  </>
                )}
                {project.contribution && (
                  <DetailText
                    title="My contribution"
                    text={project.contribution}
                  />
                )}{" "}
                {project.lessons && (
                  <DetailText title="Lessons learned" text={project.lessons} />
                )}{" "}
                {project.future && (
                  <DetailText title="Future scope" text={project.future} />
                )}{" "}
                {project.githubUrl && (
                  <a
                    className="underlined"
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    View source on GitHub ↗
                  </a>
                )}
                {project.demoUrl && (
                  <a
                    className="underlined"
                    href={project.demoUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Open live demo ↗
                  </a>
                )}
              </aside>
            </div>
            {project.screenshots?.map((s) => (
              <figure className="detail-screenshot" key={s.src}>
                <img src={s.src} alt={s.alt} loading="lazy" />
                <figcaption>
                  {s.caption} · Original project screenshot
                </figcaption>
              </figure>
            ))}
            {project.slug === "dermadost" && (
              <div className="concept-process">
                <h3>Proposed structure</h3>
                <p>
                  A simple progression from understanding a concern to exploring
                  educational guidance. This is an interface exploration, not a
                  validated user flow.
                </p>
                <div>
                  {[
                    "Understand your concern",
                    "Explore suitability guidance",
                    "Learn about skincare",
                  ].map((s, i) => (
                    <div key={s}>
                      <span className="mono">0{i + 1}</span>
                      <div className="wire-block" />
                      <h4>{s}</h4>
                      <div className="wire-line" />
                      <div className="wire-line short" />
                    </div>
                  ))}
                </div>
              </div>
            )}
            <button className="next-project" onClick={onNext}>
              <span className="mono">NEXT PROJECT</span>
              <span>
                {
                  projects[
                    (projects.findIndex((p) => p.slug === project.slug) + 1) %
                      projects.length
                  ].title
                }{" "}
                ↗
              </span>
            </button>
          </div>
        </>
      )}
    </dialog>
  );
}
function DetailText({ title, text }: { title: string; text: string }) {
  return (
    <div className="detail-text">
      <h3>{title}</h3>
      <p>{text}</p>
    </div>
  );
}
function About() {
  return (
    <section
      id="about"
      className="about section-pad"
      aria-labelledby="about-heading"
    >
      <div className="about-side">
        <span className="section-label mono">A LITTLE ABOUT ME</span>
        <figure className="about-portrait">
          <img
            src="/images/sanjana.jpeg"
            alt="Sanjana Mourya smiling outdoors beside a tree"
            width="1080"
            height="1410"
            loading="lazy"
          />
        </figure>
        <p className="about-location">
          Based in Hyderabad.
          <br />
          Curious about what’s beyond.
        </p>
      </div>
      <div className="about-main">
        <h2 id="about-heading">
          Curious about technology.
          <br />
          <em>Drawn to design.</em>
        </h2>
        <div className="about-text">
          <p>
            Hi, I’m Sanjana Mourya. I’m a Computer Science and Engineering
            student specializing in Data Science, finding my way at the
            intersection of design and technology.
          </p>
          <p>
            I enjoy figuring out how things work—and how they could work better
            for people. That curiosity brings me to interfaces, web development,
            artificial intelligence, and sometimes, a little further into space.
          </p>
          <details className="about-more">
            <summary>
              <span className="about-more-open">Read more</span>
              <span className="about-more-close">Read less</span>
            </summary>
            <p>
              I believe in learning by building. Every project is a chance to
              strengthen my technical foundation, practice problem solving, and
              become a more thoughtful developer and designer.
            </p>
            <p>
              I’m open to new challenges, new perspectives, and opportunities to
              learn alongside others.
            </p>
          </details>
        </div>
        <div className="about-lists">
          <div>
            <span className="mono">INTERESTED IN</span>
            <p>
              UI/UX Design · Web Development
              <br />
              Artificial Intelligence · Data Science
              <br />
              Space Technology
            </p>
          </div>
          <div>
            <span className="mono">CURRENTLY FOCUSED ON</span>
            <p>
              Web Development
              <br />
              Programming
              <br />
              Building Real-World Projects
            </p>
          </div>
        </div>
        <Education />
      </div>
    </section>
  );
}
function Education() {
  return (
    <section className="about-education" aria-labelledby="education-heading">
      <h3 id="education-heading">Education</h3>
      <div className="about-education-details">
        <p>
          Bachelor of Technology <em>(B.Tech)</em>
        </p>
        <p className="degree">
          Computer Science and Engineering
          <br />— Data Science
        </p>
        <p>{profile.institution}</p>
        <p className="education-note">
          Currently developing my technical foundation through programming,
          practical learning and project-based experience.
        </p>
      </div>
      <p className="graduation-note mono">
        Expected graduation · {profile.graduation}
      </p>
    </section>
  );
}
function Contact() {
  const [copied, setCopied] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );
  async function copy() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied("Email copied to clipboard.");
    } catch {
      setCopied("Copy unavailable. Select the email address to copy it.");
    }
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(""), 5000);
  }
  return (
    <section
      id="contact"
      className="contact section-pad"
      aria-labelledby="contact-heading"
    >
      <div className="contact-top mono">
        <span>GOOD THINGS START WITH A CONVERSATION</span>
        <span>LET’S CONNECT</span>
      </div>
      <h2 id="contact-heading">
        Let’s make
        <br />
        <em>something</em> together<span>.</span>
      </h2>
      <div className="contact-bottom">
        <div>
          <p>
            I’m always open to meeting fellow designers and developers,
            collaborating on interesting projects and exploring opportunities to
            learn and grow.
          </p>
          <div className="email-row">
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
            <button onClick={copy} aria-label="Copy email address">
              ⧉
            </button>
          </div>
          <span className="copy-status" role="status">
            {copied}
          </span>
        </div>
        <div className="social-links">
          <a href={profile.github} target="_blank" rel="noreferrer">
            GitHub ↗
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer">
            LinkedIn ↗
          </a>
          <span>{profile.location}</span>
        </div>
      </div>
    </section>
  );
}
function Footer() {
  return (
    <footer>
      <div className="footer-identity">
        <OrbitMark />
        <div>
          <p>Designed & Developed by Sanjana Mourya.</p>
          <span>Building my journey, one project at a time.</span>
        </div>
      </div>
      <div className="footer-end">
        <a className="underlined" href="#top">
          Back to top ↑
        </a>
        <span>© 2026 Sanjana Mourya. All Rights Reserved.</span>
      </div>
    </footer>
  );
}
export default function App() {
  const [project, setProject] = useState<Project | null>(null);
  const [dark, setDark] = useState(() => {
    try {
      return localStorage.getItem("portfolio-theme") === "dark";
    } catch {
      return false;
    }
  });
  useEffect(() => {
    const theme = dark ? "dark" : "light";
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem("portfolio-theme", theme);
    } catch {
      // The theme still works when browser storage is unavailable.
    }
  }, [dark]);
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <div id="top" />
      <Navbar />
      <main id="main">
        <CursorGrid
          color={dark ? "#65d9dc" : "#007b87"}
          gridColor={dark ? "#65d9dc" : "#007b87"}
          cellSize={64}
          gridOpacity={0.06}
          maxOpacity={0.32}
          fillOpacity={0.035}
          spotlight={0.2}
          intro={false}
          className="hero-background"
        >
          <Hero dark={dark} onToggleTheme={() => setDark((value) => !value)} />
        </CursorGrid>
        <About />
        <Skills />
        <SelectedWork onOpen={setProject} />
        <AlwaysLearning />
        <Contact />
      </main>
      <Footer />
      <ProjectDetail
        project={project}
        onClose={() => setProject(null)}
        onNext={() =>
          setProject(
            projects[
              (projects.findIndex((p) => p.slug === project?.slug) + 1) %
                projects.length
            ],
          )
        }
      />
    </>
  );
}
