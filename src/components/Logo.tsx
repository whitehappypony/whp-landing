import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  delay?: number;
}

export default function Logo({ className, delay = 0 }: LogoProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    gsap.set(el, { opacity: 0, scale: 0.8 });

    gsap.to(el, {
      opacity: 1,
      scale: 1,
      duration: 1.5,
      delay,
      ease: "power2.out",
    });
  }, [delay]);

  return (
    <div ref={ref} className={cn("logo-glow", className)}>
      <img
        src="/logo.webp"
        alt="White Happy Pony"
        className="w-24 h-24 md:w-32 md:h-32 object-contain mix-blend-screen"
        draggable={false}
      />
    </div>
  );
}
