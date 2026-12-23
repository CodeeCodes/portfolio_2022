// All the words on the site live here, so they are easy to change
import bandsite from "./assets/photos/bandsite.webp";
import becauseYouLike from "./assets/photos/because_you_like.webp";
import becauseYouLikePhone from "./assets/photos/because_you_like_phone.webp";
import brainflix from "./assets/photos/brainflix.webp";
import brainflixPhone from "./assets/photos/brainflix_phone.webp";
import infinite from "./assets/photos/infinite.webp";
import movie from "./assets/photos/movie.webp";
import particle from "./assets/photos/particle.webp";
import passage from "./assets/photos/passage_planner.webp";
import passagePhone from "./assets/photos/passage_planner_phone.webp";
import pokemon from "./assets/photos/pokemon.webp";
import pokemonPhone from "./assets/photos/pokemon_phone.webp";
import sprint from "./assets/photos/sprint.webp";
import sprintPhone from "./assets/photos/sprint_phone.webp";
import stern from "./assets/photos/stern_to.webp";
import sternPhone from "./assets/photos/stern_to_phone.webp";
import cv from "./assets/photos/Codee_Palmer_CV.pdf";

export const EMAIL = "codeecodes92@gmail.com";

export const links = [
  { name: "GitHub", url: "https://github.com/CodeeCodes" },
  { name: "LinkedIn", url: "https://www.linkedin.com/in/codeepalmer/" },
  { name: "CV", url: cv },
  { name: "Email", url: `mailto:${EMAIL}` },
];

export const about = [
  "I came to web development from the sea.",
  "As a chief officer and then a captain on private and charter yachts, I've run crews, budgets and everything on board from navigation to IT.",
  "I taught myself the basics of web development with online courses, then trained at BrainStation in Vancouver. My final project there was Sprint, a running app I designed and built, and showed at Demo Day.",
  "I'm from South Africa and live in the USA. I now work in yacht management, and build software for the industry.",
];

export const skills = [
  { name: "Front end", list: "JavaScript, React, HTML, CSS, Sass" },
  { name: "Back end", list: "Node.js, Express, MongoDB, PHP" },
  { name: "Blockchain", list: "Solidity" },
  { name: "Tools", list: "Git, GitHub, Jest, Jira, Trello" },
];

// The ones with a phone picture and a colour are shown large.
// The ones marked as a game can be played on the page.
export const projects = [
  {
    name: "Passage Planner",
    image: passage,
    phone: passagePhone,
    colour: "#a52a68",
    summary:
      "My two careers in one app. Plan a sea passage on a chart, with courses, arrival time, fuel, and the wind and waves on the way.",
    tech: "React, MapLibre, Open-Meteo, Vite",
    live: "https://codeecodes.github.io/passage-planner/",
    code: "https://github.com/CodeeCodes/passage-planner",
  },
  {
    name: "Stern To",
    game: true,
    image: stern,
    phone: sternPhone,
    colour: "#0a6b7c",
    summary:
      "A game about backing a 50 metre yacht into a tight berth, with two engines, a bow thruster and the wind against you. Every scratch goes on the bill.",
    tech: "JavaScript, Canvas, Web Audio",
    live: "https://codeecodes.github.io/stern-to/",
    code: "https://github.com/CodeeCodes/stern-to",
  },
  {
    name: "Pokémon TCG Prices",
    image: pokemon,
    phone: pokemonPhone,
    colour: "#8e0b10",
    summary:
      "Search every Pokémon card and set, check current prices, and keep track of what your own collection is worth.",
    tech: "React, Vite, Sass",
    live: "https://codeecodes.github.io/Pokemon_TCG_prices/",
    code: "https://github.com/CodeeCodes/Pokemon_TCG_prices",
  },
  {
    name: "Sprint",
    image: sprint,
    phone: sprintPhone,
    colour: "#17445e",
    summary:
      "My BrainStation final project, rebuilt. Explore running routes around Vancouver, draw your own, and keep a log of your runs and races.",
    tech: "React, MapLibre, Vite",
    live: "https://codeecodes.github.io/capstone-codee-palmer/",
    code: "https://github.com/CodeeCodes/capstone-codee-palmer",
  },
  {
    name: "Because You Like",
    image: becauseYouLike,
    phone: becauseYouLikePhone,
    colour: "#ffd23f",
    summary:
      "Finds TED talks by topic and mood. Started at a hackathon with a team of seven.",
    tech: "React, Vite",
    live: "https://codeecodes.github.io/Hackathon-3D/",
    code: "https://github.com/CodeeCodes/Hackathon-3D",
  },
  {
    name: "BrainFlix",
    image: brainflix,
    phone: brainflixPhone,
    colour: "#0b4a80",
    summary:
      "A video site where you can search, like, comment, and upload your own videos.",
    tech: "React, Vite, IndexedDB",
    live: "https://codeecodes.github.io/brainflix-project/",
    code: "https://github.com/CodeeCodes/brainflix-project",
  },
  {
    name: "BandSite",
    image: bandsite,
    summary:
      "A fan page for the band Justice, with a photo gallery, music and comments.",
    tech: "HTML, CSS, JavaScript",
    live: "https://codeecodes.github.io/bandsite-codee-palmer/",
    code: "https://github.com/CodeeCodes/bandsite-codee-palmer",
  },
  {
    name: "Movie Fight",
    image: movie,
    summary:
      "Pick two movies and see which one wins on ratings, box office and awards.",
    tech: "JavaScript, OMDb API",
    live: "https://codeecodes.github.io/movie-fight/",
    code: "https://github.com/CodeeCodes/movie-fight",
  },
  {
    name: "Infinite Scroll",
    image: infinite,
    summary: "A photo wall that keeps loading as you scroll.",
    tech: "React, Vite",
    live: "https://codeecodes.github.io/infinite-scroll/",
    code: "https://github.com/CodeeCodes/infinite-scroll",
  },
  {
    name: "Particle Background",
    image: particle,
    summary: "Moving particles that connect when they get close.",
    tech: "JavaScript, p5.js",
    live: "https://codeecodes.github.io/particle-background/",
    code: "https://github.com/CodeeCodes/particle-background",
  },
];
