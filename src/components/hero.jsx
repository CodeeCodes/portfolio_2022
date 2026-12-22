import React from "react";
import tableMountain from "../assets/photos/table_mountain.webp";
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
      <div className="bar">
        <Flags word="CODEE" />
        <nav>
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
      </div>
      <div className="name">
        <h1>Codee J Palmer</h1>
        <p>Former yacht captain, now in yacht management. I build software for the industry.</p>
      </div>
    </header>
  );
}
