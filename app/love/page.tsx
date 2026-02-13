// app/love/page.tsx
"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";
import Background from "@/components/Background";

export default function Love() {
  const [text, setText] = useState("");
  const fullText = "Every single day with you is a new adventure. You make me laugh when I’m tired, you support me when I'm down, and you make my world so much brighter. I love you more than code, more than coffee, and more than words can say. Happy Valentine's Day! ❤️";

  // Typewriter effect logic
  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      setText(fullText.slice(0, index));
      index++;
      if (index > fullText.length) clearInterval(interval);
    }, 50);

    return () => clearInterval(interval);
  }, []);

  // Confetti effect on mount
  useEffect(() => {
    const duration = 3 * 1000;
    const animationEnd = Date.now() + duration;

    const random = (min: number, max: number) => Math.random() * (max - min) + min;

    const interval: any = setInterval(() => {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      
      confetti({
        particleCount,
        startVelocity: 30,
        spread: 360,
        origin: {
          x: random(0.1, 0.3),
          y: Math.random() - 0.2
        }
      });
      confetti({
        particleCount,
        startVelocity: 30,
        spread: 360,
        origin: {
          x: random(0.7, 0.9),
          y: Math.random() - 0.2
        }
      });
    }, 250);
  }, []);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 relative overflow-hidden">
      <Background />
      
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="bg-white/30 backdrop-blur-md border border-white/20 p-8 rounded-3xl shadow-2xl max-w-xl text-center z-10"
      >
        {/* You can replace this src with your own photo */}
        <motion.img 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5 }}
            src="bubu.jpg"
            alt="Cute Bears"
            className="w-48 h-48 mx-auto mb-6 rounded-full object-cover shadow-lg border-4 border-white" 
        />

        <h1 className="text-4xl font-bold text-pink-600 mb-6 drop-shadow-sm">
          Yay! You said Yes! 🎉
        </h1>

        <p className="text-lg md:text-xl leading-relaxed text-gray-800 font-medium min-h-[150px]">
          {text}
        </p>
      </motion.div>
    </div>
  );
}