// components/LoveLetter.tsx
"use client";
import { motion } from "framer-motion";

export default function LoveLetter() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1 }}
      className="bg-white/80 backdrop-blur-xl p-10 rounded-3xl shadow-2xl max-w-xl text-center"
    >
      <h1 className="text-4xl font-bold text-pink-600 mb-6">
        My Love Letter 💌
      </h1>

      <p className="text-lg leading-relaxed text-gray-700">
        Every single day with you feels like a blessing.
        You make me laugh when I’m tired, calm when I’m stressed,
        and happy in ways I never knew I needed.
        <br /><br />
        You’re not just my Valentine —
        you’re my favorite person in the whole world.
        I love you endlessly ❤️
      </p>
    </motion.div>
  );
}