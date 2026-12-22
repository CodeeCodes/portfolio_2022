import React from "react";
import { projects } from "../content";

export default function Projects() {
  return (
    <section>
      <h2>Projects</h2>
      <div className="projects">
        {projects.map((project) => (
          <article key={project.name}>
            <img
              src={project.image}
              alt={`Screenshot of ${project.name}`}
              width="1400"
              height="875"
              loading="lazy"
            />
            <div>
              <h3>{project.name}</h3>
              <p>{project.summary}</p>
              <p className="tech">{project.tech}</p>
              <p className="actions">
                {project.live && (
                  <a href={project.live} aria-label={`Open ${project.name}`}>
                    Open it
                  </a>
                )}
                <a href={project.code} aria-label={`Code for ${project.name}`}>
                  See the code
                </a>
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
