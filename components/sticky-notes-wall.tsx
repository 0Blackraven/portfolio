"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { StickyNote } from "./sticky-note";
import { projects as initialProjects, Project } from "./project-list";

// Deterministic rotation based on index
const getRotation = (index: number) => {
  const rotations = [-4, 2, -2, 4,];
  return rotations[index % rotations.length];
};

export function StickyNotesWall() {
  const [projects, setProjects] = useState(initialProjects);
  const [activeNoteId, setActiveNoteId] = useState<string | number | null>(null);
  const [customNoteContent, setCustomNoteContent] = useState("");

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveNoteId(null);
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, []);

  const handleUpdate = (id: string | number, newContent: string) => {
    setProjects((prev) =>
      prev.map((p) => (p.index === id ? { ...p, description: newContent } : p))
    );
  };

  return (
    <div className="min-h-screen w-full bg-[#f5f5f4] dark:bg-[#18181b] transition-colors duration-500 overflow-x-hidden">
      <div className="container mx-auto px-5 md:px-8 py-10">
        <div className="mb-20 space-y-4">
          <h1 className="sekuya-regular text-4xl md:text-5xl lg:text-6xl uppercase tracking-tighter text-foreground">
            All Works.
          </h1>
          <p className="font-mono text-xs md:text-sm lg:text-base uppercase tracking-widest text-muted-foreground">
            {projects.length} artifacts documented
          </p>
        </div>

        <div className="md:px-8">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-8 md:gap-12">
            
            {projects.map((project, index) => (
              <div key={project.index} className="relative">
                <div
                  className="absolute -top-3 -left-4 w-32 h-7 bg-white/40 backdrop-blur-[1px] shadow-sm z-20 pointer-events-none"
                  style={{ transform: `rotate(${getRotation(index % 4) - 15}deg)` }}
                />
                <StickyNote
                  id={project.index}
                  title={project.title}
                  content={project.description}
                  image={project.image}
                  tech={project.tech}
                  gitlink={project.gitlink}
                  deployedLink={project.deployedLink}
                  rotation={getRotation(index % 4)}
                  isExpanded={activeNoteId === project.index}
                  onSelect={(id) => setActiveNoteId(id)}
                  readOnly={true}
                />
              </div>
            ))}

            <div className="relative">
              <div 
                className="absolute -top-3 -left-4 w-32 h-7 bg-white/40 backdrop-blur-[1px] shadow-sm z-20 pointer-events-none"
                style={{ transform: `rotate(${-2 - 15}deg)` }}
              />
              <StickyNote
                id="custom-suggest"
                title=""
                content={customNoteContent}
                rotation={-2}
                isExpanded={activeNoteId === "custom-suggest"}
                onSelect={(id) => setActiveNoteId(id)}
                onChange={(_, val) => setCustomNoteContent(val)}
                isCustomNote={true}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Backdrop for expanded note */}
      <AnimatePresence>
        {activeNoteId !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveNoteId(null)}
            className="fixed inset-0 bg-black/40 backdrop-blur-[2px] z-40 cursor-zoom-out"
          />
        )}
      </AnimatePresence>
    </div>
  );
}
