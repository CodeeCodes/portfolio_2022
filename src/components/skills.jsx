import React from "react";
import { skills } from "../content";

export default function Skills() {
  return (
    <section>
      <h2>Skills</h2>
      <dl className="skills">
        {skills.map((group) => (
          <div key={group.name}>
            <dt>{group.name}</dt>
            <dd>{group.list}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
