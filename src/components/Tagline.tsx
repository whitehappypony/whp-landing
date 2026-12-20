import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { cn } from "@/lib/utils";

interface TaglineProps {
  text?: string;
  className?: string;
  delay?: number;
}

export default function Tagline({
  text = "FREE TOOLS FOR MUSIC",
  className,
  delay = 1.5,
}: TaglineProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const chars = el.querySelectorAll(".char");
    gsap.set(chars, { opacity: 0 });

    gsap.to(chars, {
      opacity: 1,
      duration: 0.04,
      stagger: 0.055,
      delay,
      ease: "none",
    });
  }, [delay]);

  return (
    <div
      ref={containerRef}
      className={cn(
        "text-muted-foreground text-[10px] md:text-xs tracking-[0.5em] font-mono uppercase",
        className
      )}
      role="img"
      aria-label={text}
    >
      {text.split("").map((char, i) => (
        <span key={i} className="char inline-block">
          {char === " " ? "\u00A0" : char}
        </span>
      ))}
    </div>
  );
}
