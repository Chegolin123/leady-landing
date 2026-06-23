"use client";
import { useEffect, useRef } from "react";

export function CursorGlow() {
  const glowRef = useRef<HTMLDivElement>(null);
  const pos = useRef({ x: 0, y: 0 });
  const smooth = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      pos.current = { x: e.clientX, y: e.clientY };
    };

    const animate = () => {
      smooth.current.x += (pos.current.x - smooth.current.x) * 0.08;
      smooth.current.y += (pos.current.y - smooth.current.y) * 0.08;

      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${smooth.current.x}px, ${smooth.current.y}px, 0)`;
      }

      requestAnimationFrame(animate);
    };

    window.addEventListener("mousemove", onMove);
    const frame = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div
      ref={glowRef}
      className="fixed top-0 left-0 pointer-events-none z-[9999]"
      style={{ willChange: "transform" }}
    >
      <div className="w-[320px] h-[320px] rounded-full bg-primary/[0.07] blur-[80px] -translate-x-1/2 -translate-y-1/2" />
    </div>
  );
}
