import { useEffect, useRef, useState, type PointerEvent } from "react";
import { skills } from "./content";
import "./skills.css";

const symbols = ["{ }", "</>", "↗", "⌘", "✳"];

function SkillCard({
  category,
  index,
}: {
  category: (typeof skills)[number];
  index: number;
}) {
  const card = useRef<HTMLButtonElement>(null);
  const [revealed, setRevealed] = useState(false);
  const [hovered, setHovered] = useState(false);
  const flipped = revealed || hovered;

  useEffect(() => {
    const mobile = window.matchMedia("(max-width: 760px), (hover: none)");
    let timer: ReturnType<typeof setTimeout> | undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!mobile.matches || !entries.some((entry) => entry.isIntersecting))
          return;
        const reduced = window.matchMedia(
          "(prefers-reduced-motion: reduce)",
        ).matches;
        timer = setTimeout(
          () => setRevealed(true),
          reduced ? 0 : 220 + index * 180,
        );
        observer.disconnect();
      },
      { threshold: 0.35 },
    );
    observer.observe(card.current!);
    return () => {
      observer.disconnect();
      clearTimeout(timer);
    };
  }, [index]);

  function move(event: PointerEvent<HTMLButtonElement>) {
    if (
      event.pointerType !== "mouse" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    event.currentTarget.style.setProperty("--tilt-x", -y * 6 + "deg");
    event.currentTarget.style.setProperty("--tilt-y", x * 6 + "deg");
  }

  return (
    <button
      ref={card}
      type="button"
      className="skill-flip-card"
      data-flipped={flipped}
      aria-expanded={flipped}
      aria-label={
        category.title + ": " + (flipped ? "hide" : "show") + " skills"
      }
      aria-controls={"skill-details-" + index}
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") setHovered(true);
      }}
      onPointerMove={move}
      onPointerLeave={(event) => {
        setHovered(false);
        event.currentTarget.style.setProperty("--tilt-x", "0deg");
        event.currentTarget.style.setProperty("--tilt-y", "0deg");
      }}
      onClick={() => {
        setHovered(false);
        setRevealed(!flipped);
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          setHovered(false);
          setRevealed(false);
        }
      }}
    >
      <span className="skill-card-tilt">
        <span className="skill-card-turn">
          <span
            className="skill-card-face skill-card-front"
            aria-hidden={flipped}
          >
            <span className="skill-card-symbol" aria-hidden="true">
              {symbols[index]}
            </span>
            <span className="skill-card-title">{category.title}</span>
            <span className="skill-card-prompt">
              <span>Explore skills</span>
              <span aria-hidden="true">↗</span>
            </span>
          </span>
          <span
            className="skill-card-face skill-card-back"
            id={"skill-details-" + index}
            aria-hidden={!flipped}
          >
            <span className="skill-back-heading">
              {category.title}
              <span aria-hidden="true">↶</span>
            </span>
            <span className="skill-card-list" role="list">
              {category.items.map(([name, level]) => (
                <span role="listitem" className="skill-card-row" key={name}>
                  <span>{name}</span>
                  {level && <span className="skill-card-level">{level}</span>}
                </span>
              ))}
            </span>
          </span>
        </span>
      </span>
    </button>
  );
}

export function Skills() {
  return (
    <section
      id="skills"
      className="skills-section section-pad"
      aria-labelledby="skills-heading"
    >
      <span className="section-label mono">A GROWING TOOLKIT</span>
      <div className="section-intro">
        <h2 id="skills-heading">
          What I’m learning
          <br />& <em>working with.</em>
        </h2>
        <p className="skill-desktop-hint">
          Hover over a category to explore.
          <br />
          You can also select a card with Enter or Space.
        </p>
        <p className="skill-mobile-hint">
          A little more with every project.
          <br />
          Tap a card to turn it over.
        </p>
      </div>
      <div className="skill-card-grid">
        {skills.map((category, index) => (
          <SkillCard key={category.title} category={category} index={index} />
        ))}
      </div>
    </section>
  );
}
