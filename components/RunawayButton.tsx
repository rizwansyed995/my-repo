// components/RunawayButton.tsx
"use client";
import { useState } from "react";

export default function RunawayButton() {
  const [pos, setPos] = useState({ x: 0, y: 0 });

  const move = () => {
    const x = Math.random() * 500 - 200;
    const y = Math.random() * 500 - 150;
    setPos({ x, y });
  };

  return (
    <button
      onMouseEnter={move}
      style={{
        transform: `translate(${pos.x}px, ${pos.y}px)`,
        transition: "0.2s",
      }}
      className="px-6 py-3 bg-gray-300 rounded-full font-bold shadow-md absolute"
    >
      No 😭
    </button>
  );
}