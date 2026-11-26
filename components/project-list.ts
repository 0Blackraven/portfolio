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
    description: "A real-time multiplayer team-based word guessing game",
    image: "/codenames.png",
    gitlink: "https://github.com/0Blackraven/codenames",
    deployedLink: "https://codename-olive.vercel.app/",
    tech: ["React.js", "Tailwind CSS", "TypeScript", "Node.js", "Socket.io"],
  },
  {
    index: 2,
    title: "RLox Interpreter",
    description: "A tree-walk interpreter implemented in Rust",
    image: "/Screenshot 2026-06-11 105643.png",
    gitlink: "https://github.com/0Blackraven/MyInterpreter",
    deployedLink: "https://my-interpreter.vercel.app/",
    tech: ["Rust", "Crossterm"],
  },
  {
    index: 3,
    title: "Web Scraper",
    description: "A concurrent web crawler built in Go",
    image: "/Screenshot 2026-06-11 105806.png",
    gitlink: "https://github.com/0Blackraven/webscrapper",
    tech: ["Go", "Redis", "Goquery"],
  },
  {
    index: 4,
    title: "Moshi Moshi",
    description: "An animation-focused website built with GSAP",
    image: "/Screenshot 2026-07-08 132820.png",
    gitlink: "https://github.com/0Blackraven/MoshiMoshi",
    deployedLink: "https://moshi-moshi-virid.vercel.app/",
    tech: ["React", "TypeScript", "Tailwind CSS", "GSAP"],
  },
  {
    index: 5,
    title: "WorkSpace",
    description: "A multiplayer virtual office with real-time communication and group video calling",
    image: "/workspace.png",
    gitlink: "https://github.com/0Blackraven/workSpace",
    // deployedLink: "https://work-space-gamma.vercel.app/",
    tech: ["React", "TypeScript", "Node.js", "Socket.io", "WebRTC", "Mediasoup"],
  },
  {
    index: 6,
    title: "myShell",
    description: "A Unix-like command-line shell implemented in Rust",
    image: "/myshell.png",
    gitlink: "https://github.com/0Blackraven/myShell",
    tech: ["Rust", "Rustyline"],
  },
];