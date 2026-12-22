import React from "react";
import demoDay from "../assets/photos/demo_day.webp";
import { about } from "../content";

export default function About() {
  return (
    <section className="about">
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
        <h2>About me</h2>
        {about.map((text) => (
          <p key={text}>{text}</p>
        ))}
      </div>
    </section>
  );
}
