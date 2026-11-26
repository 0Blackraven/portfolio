"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { GithubIcon, ExternalLinkIcon } from "@/components/ui/icons";
import { sendIdeaMail } from "@/lib/sendIdeaMail";

interface StickyNoteProps {
  id: string | number;
  content: string;
  rotation?: number;
  color?: string;
  isExpanded?: boolean;
  onSelect?: (id: string | number) => void;
  onChange?: (id: string | number, newContent: string) => void;
  readOnly?: boolean;
  className?: string;
  image?: string;
  title: string;
  tech?: string[];
  gitlink?: string;
  deployedLink?: string;
  isCustomNote?: boolean;
}

export function StickyNote({
  id,
  content,
  rotation = 0,
  color = "#efe8df",
  isExpanded = false,
  onSelect,
  onChange,
  readOnly = false,
  className,
  image,
  title,
  tech = [],
  gitlink,
  deployedLink,
  isCustomNote = false,
}: StickyNoteProps) {
  const [text, setText] = useState(content);
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    setText(content);
  }, [content]);

  useEffect(() => {
    if (isExpanded && textareaRef.current) {
      textareaRef.current.focus();
    }
  }, [isExpanded]);

  const handleContentChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const newContent = e.target.value;
    setText(newContent);
    onChange?.(id, newContent);
  };

  const handleKeyDown = async (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (isCustomNote && e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      if (!text.trim() || status === "sending") return;
      setStatus("sending");
      const res = await sendIdeaMail(text);
      if (res.success) {
        setStatus("success");
      } else {
        setStatus("error");
      }
    }
  };

  const resetCustomCard = () => {
    setText("");
    onChange?.(id, "");
    setStatus("idle");
  };

  return (
    <>
      {/* Placeholder in grid when expanded */}
      {isExpanded && <div className="aspect-square w-full" />}

      <motion.div
        layoutId={`note-${id}`}
        onClick={() => !isExpanded && onSelect?.(id)}
        initial={false}
        animate={{
          rotate: isExpanded ? 0 : rotation,
          zIndex: isExpanded ? 50 : 1,
        }}
        className={cn(
          "aspect-square w-full relative shadow-sm flex flex-col p-5 overflow-hidden",
          !isExpanded && "cursor-pointer",
          isExpanded
            ? "fixed inset-0 m-auto w-[90vw] h-[90vw] max-w-[600px] max-h-[600px] shadow-2xl z-50"
            : "relative",
          className
        )}
        style={{ backgroundColor: color }}
      >
          <div className="flex flex-col h-full space-y-3">

          <div className="flex justify-between items-start">
            <h3 className="font-mono text-xs uppercase tracking-widest font-bold opacity-75">
              {title}
            </h3>
            {isExpanded && !isCustomNote && (
              <div className="flex gap-3 z-30">
                {gitlink && (
                  <a href={gitlink} target="_blank" rel="noopener noreferrer" className="hover:opacity-50 transition-opacity" onClick={(e) => e.stopPropagation()}>
                    <GithubIcon className="w-5 h-5" />
                  </a>
                )}
                {deployedLink && (
                  <a href={deployedLink} target="_blank" rel="noopener noreferrer" className="hover:opacity-50 transition-opacity" onClick={(e) => e.stopPropagation()}>
                    <ExternalLinkIcon className="w-5 h-5" />
                  </a>
                )}
              </div>
            )}
          </div>
          
          {isExpanded ? (
            <div className="flex-1 flex flex-col min-h-0 relative">
               {image && (
                <div className="relative w-full aspect-video mb-4 overflow-hidden bg-black/5">
                  <Image src={image} alt={title} fill className="object-cover" />
                </div>
              )}
              {tech.length > 0 && (
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {tech.map((t, i) => (
                    <span key={i} className="font-mono text-[10px] uppercase tracking-widest px-2 py-0.5 border border-black/15 bg-black/5">
                      {t}
                    </span>
                  ))}
                </div>
              )}

              {isCustomNote && !text && (
                <div className="absolute inset-0 top-12 pointer-events-none flex items-center justify-center p-4">
                  <p className="font-handwriting text-lg md:text-xl text-black/30 text-center animate-pulse">
                    suggest and i can build...<br/>
                    (use shift + enter for new line)
                  </p>
                </div>
              )}

              {isCustomNote && (status === "success" || status === "error") ? (
                <div className="flex-1 flex flex-col items-center justify-center gap-4">
                  <p className="font-handwriting text-2xl text-[#2b2b2b] text-center">
                    {status === "success" ? "Thanks for the idea!" : "Sorry, try again."}
                  </p>
                  <button
                    onClick={(e) => { e.stopPropagation(); resetCustomCard(); }}
                    className="w-10 h-10 rounded-full border border-black/20 flex items-center justify-center hover:bg-black/5 transition-colors"
                  >
                    ✓
                  </button>
                </div>
              ) : (
                <textarea
                  ref={textareaRef}
                  value={text}
                  onChange={handleContentChange}
                  onKeyDown={handleKeyDown}
                  readOnly={readOnly}
                  disabled={status === "sending"}
                  className="w-full flex-1 bg-transparent border-none outline-none resize-none font-handwriting text-lg md:text-xl text-[#2b2b2b]"
                  onClick={(e) => e.stopPropagation()}
                  placeholder={isCustomNote ? "suggest and i can build..." : "Write something..."}
                />
              )}
            </div>
          ) : (
            <div className="flex-1 overflow-hidden pointer-events-none flex items-center justify-center">
              {isCustomNote ? (
                <span className="font-handwriting text-6xl text-[#2b2b2b]/40">+</span>
              ) : (
                <div>
                   {image && (
                    <div className="relative w-full aspect-video mb-3 overflow-hidden bg-black/5 opacity-90">
                       <Image src={image} alt={title} fill className="object-cover" />
                    </div>
                  )}
                  {tech.length > 0 && (
                    <div className="flex flex-wrap gap-1 mb-2">
                      {tech.slice(0, 3).map((t, i) => (
                        <span key={i} className="font-mono text-[8px] uppercase tracking-widest px-1 py-0.5 border border-black/10 bg-black/5">
                          {t}
                        </span>
                      ))}
                    </div>
                  )}
                  <p className="font-handwriting text-sm md:text-base text-[#2b2b2b] line-clamp-3 leading-relaxed">
                    {text}
                  </p>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Paper texture/fold effect (subtle) */}
        <div className="absolute bottom-0 right-0 w-8 h-8 bg-gradient-to-tl from-black/5 to-transparent pointer-events-none" />
      </motion.div>
    </>
  );
}
