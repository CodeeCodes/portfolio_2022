import React, { useCallback, useState } from "react";
import { projects } from "../content";
import Player from "./player";

const Links = ({ project, onPlay }) => (
  <p className="links">
    {onPlay && (
      <button type="button" onClick={onPlay} aria-label={`Play ${project.name}`}>
        Play it here
      </button>
    )}
    <a href={project.live} aria-label={`Open ${project.name}`}>
      Open it
    </a>
    <a href={project.code} aria-label={`Code for ${project.name}`}>
      See the code
    </a>
  </p>
);

export default function Projects() {
  const [playing, setPlaying] = useState(null);
  const stop = useCallback(() => setPlaying(null), []);

  return (
    <section id="work">
      <h2>Work</h2>
      <div className="features">
        {projects
          .filter((project) => project.phone)
          .map((project) => (
            <article key={project.name}>
              {/* "Open it" goes to the same place, so this one is only for tapping */}
              <a
                className="stage"
                href={project.live}
                onClick={(event) => {
                  if (!project.game) return;
                  event.preventDefault();
                  setPlaying(project);
                }}
                style={{ backgroundColor: project.colour }}
                tabIndex="-1"
                aria-hidden="true"
              >
                <img src={project.image} alt="" width="1800" height="1125" loading="lazy" />
                <img
                  className="phone"
                  src={project.phone}
                  alt=""
                  width="780"
                  height="1600"
                  loading="lazy"
                />
              </a>
              <div className="caption">
                <h3>{project.name}</h3>
                <div>
                  <p>{project.summary}</p>
                  <p className="tech">{project.tech}</p>
                  <Links
                    project={project}
                    onPlay={project.game && (() => setPlaying(project))}
                  />
                </div>
              </div>
            </article>
          ))}
      </div>
      <div className="smaller">
        {projects
          .filter((project) => !project.phone)
          .map((project) => (
            <article key={project.name}>
              <a href={project.live} tabIndex="-1" aria-hidden="true">
                <img src={project.image} alt="" width="1400" height="875" loading="lazy" />
              </a>
              <h3>{project.name}</h3>
              <p>{project.summary}</p>
              <Links project={project} />
            </article>
          ))}
      </div>
      {playing && <Player project={playing} onClose={stop} />}
    </section>
  );
}
