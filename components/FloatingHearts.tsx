// components/FloatingHearts.tsx
"use client";
import { useEffect } from "react";
import gsap from "gsap";

export default function FloatingHearts() {
  useEffect(() => {
    gsap.utils.toArray(".heart").forEach((heart: any) => {
      gsap.fromTo(
        heart,
        {
          y: window.innerHeight,
          x: Math.random() * window.innerWidth,
          opacity: 0,
          scale: Math.random() * 0.5 + 0.5,
        },
        {
          y: -100,
          opacity: 1,
          duration: Math.random() * 4 + 4,
          repeat: -1,
          delay: Math.random() * 3,
          ease: "power1.out",
        }
      );
    });
  }, []);

  return (
    <>
      {Array.from({ length: 15 }).map((_, i) => (
        <div
          key={i}
          className="heart fixed text-3xl pointer-events-none"
        >
          ❤️
        </div>
      ))}
    </>
  );
}