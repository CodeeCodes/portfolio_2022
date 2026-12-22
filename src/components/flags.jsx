import React from "react";

const BLUE = "#1d5fae";
const RED = "#d0212f";
const YELLOW = "#f7c61c";
const WHITE = "#ffffff";

// International maritime signal flags, drawn on a 30 by 30 square
const FLAGS = {
  C: [
    [BLUE, "M0 0h30v30H0z"],
    [WHITE, "M0 6h30v18H0z"],
    [RED, "M0 12h30v6H0z"],
  ],
  O: [
    [YELLOW, "M0 0h30v30H0z"],
    [RED, "M0 0h30v30z"],
  ],
  D: [
    [YELLOW, "M0 0h30v30H0z"],
    [BLUE, "M0 7h30v16H0z"],
  ],
  E: [
    [BLUE, "M0 0h30v15H0z"],
    [RED, "M0 15h30v15H0z"],
  ],
};

export default function Flags({ word }) {
  return (
    <div className="flags" role="img" aria-label={`${word} in signal flags`}>
      {/* Without a width and height, Safari can draw each one 300 pixels wide */}
      {[...word].map((letter, index) => (
        <svg viewBox="0 0 30 30" width="30" height="30" key={index}>
          {FLAGS[letter].map(([fill, d]) => (
            <path fill={fill} d={d} key={d} />
          ))}
        </svg>
      ))}
    </div>
  );
}
