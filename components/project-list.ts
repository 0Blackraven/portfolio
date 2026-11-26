export interface Project {
  index: number;
  title: string;
  description: string;
  image: string;
  gitlink: string;
  deployedLink?: string;
  tech: string[];
}

export const projects: Project[] = [
  {
    index: 1,
    title: "Codenames",
    description: "A clone of the famous team vs team guessing game",
    image: "/codenames.png",
    gitlink: "https://github.com/0Blackraven/codenames",
    deployedLink: "https://codename-olive.vercel.app/",
    tech: ["React.js", "Tailwind", "TypeScript", "Node.js", "Socket.io"],
  },
  {
    index: 2,
    title: "RLox Interpreter",
    description: "A Tree-Walk Interpreter in Rust",
    image: "/Screenshot 2026-06-11 105643.png",
    gitlink: "https://github.com/0Blackraven/MyInterpreter",
    tech: ["Rust", "Crossterm"],
  },
  {
    index: 3,
    title: "Web Scrapper",
    description: "A webscrapper built in Go",
    image: "/Screenshot 2026-06-11 105806.png",
    gitlink: "https://github.com/0Blackraven/webscrapper",
    tech: ["Go", "Redis", "Goquery"],
  },
  {
    index: 4,
    title: "Moshi Moshi",
    description: "A website design using GSAP animations",
    image: "/Screenshot 2026-07-08 132820.png",
    gitlink: "https://github.com/0Blackraven/MoshiMoshi",
    deployedLink: "https://moshi-moshi-virid.vercel.app/",
    tech: ["GSAP", "React"],
  },
];
