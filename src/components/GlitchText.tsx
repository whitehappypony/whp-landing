import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { cn } from "@/lib/utils";

interface GlitchTextProps {
  text: string;
  className?: string;
  as?: "h1" | "h2" | "h3" | "span" | "div";
  delay?: number;
}

export default function GlitchText({
  text,
  className,
  as: Tag = "h1",
  delay = 0,
}: GlitchTextProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    gsap.set(el, { opacity: 0, y: 20 });

    gsap.to(el, {
      opacity: 1,
      y: 0,
      duration: 1.2,
      delay,
      ease: "power3.out",
    });

    const tl = gsap.timeline({
      repeat: -1,
      repeatDelay: 5,
      delay: delay + 2.5,
    });

    tl.to(el, { skewX: 6, duration: 0.04 })
      .to(el, { skewX: -4, duration: 0.04 })
      .to(el, { skewX: 0, duration: 0.04 })
      .to(el, { x: -4, duration: 0.03 })
      .to(el, { x: 4, duration: 0.03 })
      .to(el, { x: 0, duration: 0.03 });

    return () => {
      tl.kill();
    };
  }, [delay]);

  return (
    // @ts-expect-error dynamic tag ref typing
    <Tag
      ref={ref}
      className={cn("glitch", className)}
      data-text={text}
    >
      {text}
    </Tag>
  );
}
