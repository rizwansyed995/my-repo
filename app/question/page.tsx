// app/question/page.tsx
"use client";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import Background from "@/components/Background";

export default function Question() {
  const router = useRouter();
  const [noCount, setNoCount] = useState(0);
  const [noPos, setNoPos] = useState({ x: 0, y: 0 });
  const [windowSize, setWindowSize] = useState({ width: 0, height: 0 });

  // 1. Track window size to ensure boundaries are accurate
  useEffect(() => {
    const handleResize = () => {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };

    // Set initial size
    handleResize();
    
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const phrases = [
    "No", "Are you sure?", "Really sure?", "Think again!", "Last chance!",
    "Surely not?", "You might regret this!", "Give it another thought!",
    "Are you absolutely certain?", "This could be a mistake!", "Have a heart!",
    "Don't be so cold!", "Change of heart?", "Wouldn't you reconsider?",
    "Is that your final answer?", "You're breaking my heart ;(",
  ];

  const getNoButtonText = () => {
    return phrases[Math.min(noCount, phrases.length - 1)];
  };

  // 2. Improved logic to keep button within screen
  const moveNoButton = () => {
    // If window size isn't set yet (SSR), don't move
    if (windowSize.width === 0) return;

    // Button dimensions (approximate) + Safety Margin
    const btnWidth = 150;
    const btnHeight = 50;
    const padding = 20;

    // Calculate maximum allowed movement from the center
    // Since the button starts in the center, 0 is the middle.
    // We go from -HalfScreen to +HalfScreen, subtracting button size and padding.
    const maxShiftX = (windowSize.width / 2) - btnWidth - padding;
    const maxShiftY = (windowSize.height / 2) - btnHeight - padding;

    // Generate random position within these safe bounds
    const newX = Math.random() * (maxShiftX * 2) - maxShiftX;
    const newY = Math.random() * (maxShiftY * 2) - maxShiftY;

    setNoPos({ x: newX, y: newY });
    setNoCount(noCount + 1);
  };

  return (
    <div className="h-screen flex flex-col items-center justify-center relative overflow-hidden px-4">
      <Background />
      
      <motion.div 
        className="z-10 text-center w-full max-w-2xl"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <motion.div
           animate={{ scale: [1, 1.1, 1] }}
           transition={{ duration: 1.5, repeat: Infinity }}
           className="mb-8 text-8xl"
        >
          🐻
        </motion.div>

        <h1 className="text-4xl md:text-6xl font-bold text-pink-600 mb-12 drop-shadow-sm">
          Will you be my Valentine?
        </h1>

        <div className="flex flex-col md:flex-row items-center justify-center gap-8 relative h-40">
          {/* YES BUTTON */}
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => router.push("/love")}
            style={{ 
              fontSize: `${Math.min(20 + noCount * 20, 100)}px`, 
              padding: `${Math.min(20 + noCount * 10, 80)}px ${Math.min(40 + noCount * 10, 100)}px`
            }}
            className="bg-green-500 hover:bg-green-600 text-white font-bold rounded-full shadow-lg transition-all duration-300 z-20 whitespace-nowrap"
          >
            Yes 🥰
          </motion.button>

          {/* NO BUTTON */}
          <motion.button
            onMouseEnter={moveNoButton}
            onClick={moveNoButton} // Also move on click for mobile users
            animate={{ x: noPos.x, y: noPos.y }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="bg-red-500 hover:bg-red-600 text-white font-bold px-8 py-4 rounded-full shadow-lg z-10 min-w-[150px] whitespace-nowrap absolute md:static"
          >
            {getNoButtonText()}
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
}