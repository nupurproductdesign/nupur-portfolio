"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

// Wraps content and marks it `data-in` while it is in view, so CSS can play an entrance animation each time.
export default function InView({ className, style, children }: { className?: string; style?: CSSProperties; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current!;
    // plays every time: in when about half the panel is on screen, reset once it has fully left the screen
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.intersectionRatio >= 0.45) setInView(true);
        else if (!e.isIntersecting) setInView(false);
      },
      { threshold: [0, 0.45] },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className={className} style={style} data-in={inView || undefined}>
      {children}
    </div>
  );
}
