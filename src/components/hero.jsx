import React from "react";
import { links } from "../content";
import Flags from "./flags";

export default function Hero() {
  return (
    <header className="hero">
      <Flags word="CODEE" />
      <h1>Codee J Palmer</h1>
      <p>Full-stack web developer and yacht captain</p>
      <nav aria-label="Profiles">
        {links.map((link) => (
          <a href={link.url} key={link.name}>
            {link.name}
          </a>
        ))}
      </nav>
    </header>
  );
}
