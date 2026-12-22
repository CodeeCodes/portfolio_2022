import React from "react";
import demoDay from "../assets/photos/demo_day.webp";
import { about, skills } from "../content";

export default function About() {
  const [first, ...rest] = about;
  return (
    <section className="about" id="about">
      <h2>{first}</h2>
      <figure>
        <img
          src={demoDay}
          alt="Codee standing next to a screen that shows the Sprint app"
          width="1000"
          height="1333"
          loading="lazy"
        />
        <figcaption>With Sprint at BrainStation Demo Day</figcaption>
      </figure>
      <div>
        {rest.map((text) => (
          <p key={text}>{text}</p>
        ))}
        <dl>
          {skills.map((group) => (
            <div key={group.name}>
              <dt>{group.name}</dt>
              <dd>{group.list}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
