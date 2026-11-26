import { motion } from "framer-motion";

const skills = [
  {
    category: "Languages",
    items: ["TypeScript", "Rust", "Go", "Python", "SQL"]
  },
  {
    category: "Frontend",
    items: ["React.js", "Next.js", "Tailwind", "GSAP", "Framer Motion"]
  },
  {
    category: "Backend",
    items: ["Node.js", "PostgreSQL", "Redis", "Docker", "Socket.io"]
  },
  {
    category: "Tools",
    items: ["Git", "Vercel", "Figma", "Linux", "CI/CD"]
  }
];

export function Skills() {
  return (
    <section id="skills" className="scroll-mt-20 border-t border-foreground">
      <div className="container mx-auto px-5 md:px-8 py-16 md:py-32">
        <h2 className="sekuya-regular text-4xl md:text-5xl lg:text-6xl uppercase tracking-tighter text-foreground border-b border-foreground pb-12 mb-12">
          Technical Skills.
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {skills.map((skillGroup, index) => (
            <div key={index} className="flex flex-col gap-4 border-l border-foreground pl-6">
              <h3 className="font-mono text-xs font-bold uppercase tracking-widest text-muted-foreground">
                {skillGroup.category}
              </h3>
              <ul className="flex flex-col gap-2">
                {skillGroup.items.map((item, i) => (
                  <li key={i} className="font-mono text-sm uppercase tracking-widest text-foreground">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
