"use client";

import { useEffect, useRef } from "react";

export default function RipplingBackground() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Initialize to center
    if (containerRef.current) {
      containerRef.current.style.setProperty("--mouse-x", "50%");
      containerRef.current.style.setProperty("--mouse-y", "50%");
    }

    const handleMouseMove = (e: MouseEvent) => {
      if (containerRef.current) {
        const { clientX, clientY } = e;
        containerRef.current.style.setProperty("--mouse-x", `${clientX}px`);
        containerRef.current.style.setProperty("--mouse-y", `${clientY}px`);
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return <div ref={containerRef} className="dots-background" />;
}
