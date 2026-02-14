import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { cn } from "@/lib/utils";

interface ComingSoonProps {
  className?: string;
  delay?: number;
}

export default function ComingSoon({ className, delay = 2.5 }: ComingSoonProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    gsap.set(el, { opacity: 0, y: 10 });

    gsap.to(el, {
      opacity: 1,
      y: 0,
      duration: 1,
      delay,
      ease: "power2.out",
    });
  }, [delay]);

  return (
    <div
      ref={ref}
      className={cn(
        "pulse-subtle inline-block border border-accent-cyan/25 px-6 py-2",
        "text-accent-cyan text-[10px] md:text-xs tracking-[0.35em] uppercase font-mono",
        "bg-accent-cyan/[0.03] backdrop-blur-sm",
        className
      )}
    >
      COMING SOON
    </div>
  );
}
