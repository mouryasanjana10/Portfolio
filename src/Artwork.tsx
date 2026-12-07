import { useId, useState, type CSSProperties } from "react";
import type { Project } from "./content";

export function OrbitMark() {
  return (
    <svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <circle cx="32" cy="32" r="15" />
      <ellipse cx="32" cy="32" rx="29" ry="10" transform="rotate(-35 32 32)" />
      <circle cx="50" cy="16" r="3" fill="currentColor" />
    </svg>
  );
}

export function OrbitalIllustration() {
  const [angle, setAngle] = useState(-28);
  const [guides, setGuides] = useState(true);
  const [color, setColor] = useState("#007b87");
  return (
    <div
      className="orbital-canvas"
      style={{ "--orbit-accent": color } as CSSProperties}
    >
      <div className="canvas-top mono">
        <span>OBJECT / CURIOSITY</span>
        <span>ORBITAL STUDY</span>
      </div>
      <svg
        className="orbital-svg"
        viewBox="0 0 560 470"
        role="img"
        aria-label="An engraved celestial sphere selected inside a design canvas, surrounded by adjustable orbits"
      >
        <defs>
          <clipPath id="sphere-clip">
            <circle cx="280" cy="230" r="112" />
          </clipPath>
          <pattern
            id="sphere-lines"
            width="5"
            height="5"
            patternUnits="userSpaceOnUse"
            patternTransform="rotate(-24)"
          >
            <path d="M0 0V5" stroke="#9b8f53" strokeWidth=".8" />
          </pattern>
        </defs>
        {guides && (
          <g stroke="#d5d2c6" strokeDasharray="3 6">
            <path d="M0 230H560M280 20V445" />
            <circle cx="280" cy="230" r="185" fill="none" />
          </g>
        )}
        <g transform={`rotate(${angle} 280 230)`} className="orbit-path">
          <ellipse
            cx="280"
            cy="230"
            rx="246"
            ry="77"
            fill="none"
            stroke="var(--orbit-accent)"
            strokeWidth="1.4"
          />
          <ellipse
            cx="280"
            cy="230"
            rx="220"
            ry="147"
            fill="none"
            stroke="#aaa99e"
            strokeWidth=".8"
          />
          <circle cx="34" cy="230" r="6" fill="var(--orbit-accent)" />
        </g>
        <circle cx="280" cy="230" r="112" fill="#F3DA79" />
        <circle cx="280" cy="230" r="112" fill="url(#sphere-lines)" />
        <g clipPath="url(#sphere-clip)">
          <g transform="rotate(-19 280 230)" fill="none" stroke="#635a37">
            {Array.from({ length: 83 }, (_, i) => {
              const y = 98 + i * 3.25;
              const bend = 21 * Math.sin(i / 21);
              return (
                <path
                  key={i}
                  d={`M133 ${y} C197 ${y + 44}, 234 ${y + 36 + bend}, 270 ${y + 29} S354 ${y + 15}, 428 ${y - 5}`}
                  strokeWidth={i % 13 < 3 ? 1.8 : 0.72}
                  opacity={0.4 + 0.19 * Math.sin(i / 8)}
                />
              );
            })}
          </g>
        </g>
        <path
          d="M63 317C153 365 384 299 497 173"
          fill="none"
          stroke="var(--orbit-accent)"
          strokeWidth="1.5"
        />
        {guides && (
          <g stroke="var(--orbit-accent)" fill="#F8F6F0">
            <rect x="160" y="110" width="240" height="240" fill="none" />
            {[
              [160, 110],
              [400, 110],
              [160, 350],
              [400, 350],
            ].map(([x, y]) => (
              <rect
                key={`${x}-${y}`}
                x={x - 4}
                y={y - 4}
                width="8"
                height="8"
              />
            ))}
            <path d="M280 110V88" />
            <circle cx="280" cy="84" r="4" />
          </g>
        )}
        <g fill="var(--orbit-accent)" fontFamily="monospace" fontSize="12">
          <text x="167" y="377">
            Ø 224 / CELESTIAL FORM
          </text>
          <path
            d="m401 108 9-34 6 11 12 3Z"
            stroke="var(--orbit-accent)"
            fill="var(--paper)"
          />
          <text x="423" y="79">
            Selected
          </text>
        </g>
        <path
          d="M450 355v20m-10-10h20M89 105v12m-6-6h12"
          stroke="var(--orbit-accent)"
        />
      </svg>
      <div className="orbit-tools">
        <label className="mono">
          ORBIT{" "}
          <input
            aria-label="Orbit angle"
            type="range"
            min="-60"
            max="30"
            value={angle}
            onChange={(e) => setAngle(+e.target.value)}
          />
        </label>
        <button
          className="guide-button"
          aria-pressed={guides}
          onClick={() => setGuides(!guides)}
        >
          Guides {guides ? "on" : "off"}
        </button>
        <button
          className="swatch aqua"
          aria-label="Aqua orbit"
          aria-pressed={color === "#007b87"}
          onClick={() => setColor("#007b87")}
        />
        <button
          className="swatch olive"
          aria-label="Olive orbit"
          aria-pressed={color === "#4B5840"}
          onClick={() => setColor("#4B5840")}
        />
      </div>
      <p className="canvas-caption mono">
        ADJUST THE ORBIT OR SWITCH THE GUIDES.
      </p>
    </div>
  );
}

function Brain({ variant = 0 }: { variant?: number }) {
  const gradientId = useId();
  return (
    <svg viewBox="0 0 170 190" aria-hidden="true">
      <defs>
        <radialGradient id={gradientId}>
          <stop stopColor="#b2b9c2" />
          <stop offset="1" stopColor="#3a4654" />
        </radialGradient>
      </defs>
      <path
        d="M84 17C43 8 15 54 22 98C12 136 43 173 82 169C119 180 153 141 147 103C160 62 130 15 91 17Z"
        fill={`url(#${gradientId})`}
        stroke="#a9b6c6"
      />
      {Array.from({ length: 9 }, (_, i) => (
        <g
          key={i}
          fill="none"
          stroke={variant ? "#a1c4ce" : "#d2d4db"}
          opacity=".65"
        >
          <path
            d={`M80 ${30 + i * 14} Q${25 + i * 2} ${15 + i * 13} ${37 + (i % 3) * 5} ${56 + i * 12} Q65 ${42 + i * 13} 79 ${55 + i * 12}`}
          />
          <path
            d={`M91 ${30 + i * 14} Q${145 - i * 2} ${15 + i * 13} ${133 - (i % 3) * 5} ${56 + i * 12} Q105 ${42 + i * 13} 91 ${55 + i * 12}`}
          />
        </g>
      ))}
      <path d="M85 27V159" stroke="#15202d" strokeWidth="4" />
    </svg>
  );
}

export function ProjectArtwork({
  project,
  detail = false,
}: {
  project: Project;
  detail?: boolean;
}) {
  if (project.slug === "neurosite")
    return (
      <div className="project-art neuro-art">
        <div className="art-header">
          <span>
            NEUROSITE <b>AI</b>
          </span>
          <span className="mono">RESEARCH EXPLORATION</span>
        </div>
        <div className="scan-window">
          <div className="scan-bar mono">
            IMAGE HARMONIZATION <span>COMPARISON VIEW</span>
          </div>
          <div className="scan-pair">
            <div>
              <Brain />
              <small>INPUT EXPLORATION</small>
            </div>
            <div>
              <Brain variant={1} />
              <small>HARMONIZED CONCEPT</small>
            </div>
          </div>
          <div className="scan-footer">
            <span>○ Image comparison</span>
            <span>— Research workspace</span>
          </div>
        </div>
        <div className="art-caption mono">
          CONCEPT VISUALIZATION · NOT CLINICAL IMAGERY
        </div>
      </div>
    );
  if (project.slug === "memento")
    return (
      <div className="project-art memento-art">
        <div className="memento-wordmark">
          memento<span>Keep the feeling.</span>
        </div>
        <div className="screenshot-frame">
          <img
            src={project.screenshots?.[0].src}
            alt={project.screenshots?.[0].alt}
            loading="lazy"
            width="1440"
            height="900"
          />
        </div>
        <div className="art-caption mono">
          A LITTLE SPACE FOR YOUR MEMORIES.
        </div>
      </div>
    );
  if (project.slug === "smart-emergency-traffic-routing")
    return (
      <div className="project-art routing-art">
        <div className="art-header">
          <span>
            Every second.
            <br />
            Every connection.
          </span>
          <span className="mono">
            ROUTE STUDY
            <br />
            WEIGHTED NETWORK
          </span>
        </div>
        <svg
          viewBox="0 0 640 340"
          role="img"
          aria-label="Illustrative road network with a highlighted shortest route"
        >
          <g fill="none" stroke="#bfc6b7" strokeWidth="1">
            {Array.from({ length: 9 }, (_, i) => (
              <path
                key={i}
                d={`M${i * 90 - 100} 0L${i * 70} 130L${i * 90 - 70} 340`}
              />
            ))}
            {Array.from({ length: 6 }, (_, i) => (
              <path
                key={i}
                d={`M0 ${i * 70}L250 ${i * 55 + 20}L640 ${i * 60 - 10}`}
              />
            ))}
          </g>
          <path
            d="M80 270L177 212L278 222L355 141L480 124L550 58"
            fill="none"
            stroke="#007b87"
            strokeWidth="5"
            strokeLinejoin="round"
          />
          {[
            [80, 270],
            [177, 212],
            [278, 222],
            [355, 141],
            [480, 124],
            [550, 58],
          ].map(([x, y], i) => (
            <g key={x}>
              <circle
                cx={x}
                cy={y}
                r="8"
                fill="#f8f6f0"
                stroke="#007b87"
                strokeWidth="3"
              />
              <text x={x + 14} y={y - 15} fontFamily="monospace" fontSize="13">
                {String.fromCharCode(65 + i)}
              </text>
            </g>
          ))}
          <rect x="525" y="7" width="46" height="30" fill="#007b87" />
          <path d="M548 13V31M539 22H557" stroke="white" strokeWidth="3" />
        </svg>
        <div className="art-caption mono">
          DIJKSTRA’S ALGORITHM / ILLUSTRATIVE NETWORK
        </div>
        {detail && (
          <p className="sr-only">
            Original implementation screenshots follow below.
          </p>
        )}
      </div>
    );
  return (
    <div className="project-art derma-art">
      <div className="derma-copy">
        <span className="mono">A GENTLER START</span>
        <h3>Skin, understood.</h3>
        <p>
          Less guessing.
          <br />
          More understanding.
        </p>
        <svg viewBox="0 0 130 130" fill="none" aria-hidden="true">
          {[0, 30, 60, 90, 120, 150].map((r) => (
            <ellipse
              key={r}
              cx="65"
              cy="65"
              rx="22"
              ry="58"
              stroke="currentColor"
              transform={`rotate(${r} 65 65)`}
            />
          ))}
        </svg>
      </div>
      <div className="derma-phone">
        <span className="derma-brand">dermadost.</span>
        <div className="skin-shape" />
        <small>A LITTLE CARE, EVERY DAY</small>
        <h4>
          Let's get to
          <br />
          know your skin.
        </h4>
        <p>
          Start with curiosity.
          <br />
          Understand your concerns.
        </p>
        <span className="mock-button">Explore your skin ↗</span>
        <small>PROPOSED INTERFACE</small>
      </div>
      <div className="art-caption mono">
        PRODUCT CONCEPT · IDEATION & PLANNING
      </div>
    </div>
  );
}
