import React from "react";
import tableMountain from "../assets/photos/table_mountain.webp";
import { links } from "../content";
import Flags from "./flags";

export default function Hero() {
  return (
    <header className="hero">
      <img
        src={tableMountain}
        alt="Table Mountain at sunset, seen across the bay"
        width="2400"
        height="1350"
      />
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
