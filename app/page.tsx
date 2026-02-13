"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Heart, Sparkles, Moon, Stars } from "lucide-react";
import confetti from "canvas-confetti";
import Background from "@/components/Background";
import FloatingHearts from "@/components/FloatingHearts";

// --- Sub-component: Typewriter Effect ---
const Typewriter = ({ text }: { text: string }) => {
  const [displayedText, setDisplayedText] = useState("");

  useEffect(() => {
    let i = 0;
    const timer = setInterval(() => {
      setDisplayedText(text.slice(0, i));
      i++;
      if (i > text.length) clearInterval(timer);
    }, 40);
    return () => clearInterval(timer);
  }, [text]);

  return <span>{displayedText}</span>;
};

export default function ValentinesExperience() {
  const [step, setStep] = useState("home");
  const [noCount, setNoCount] = useState(0);
  const [noPos, setNoPos] = useState({ x: 0, y: 0 });
  const [windowSize, setWindowSize] = useState({ width: 0, height: 0 });

  // Mouse Tilt
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  useEffect(() => {
    setWindowSize({ width: window.innerWidth, height: window.innerHeight });
    const handleResize = () => setWindowSize({ width: window.innerWidth, height: window.innerHeight });
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const moveNoButton = () => {
    const btnWidth = 150;
    const btnHeight = 50;
    const padding = 100;
    const maxShiftX = (windowSize.width / 2) - btnWidth - padding;
    const maxShiftY = (windowSize.height / 2) - btnHeight - padding;
    setNoPos({
      x: Math.random() * (maxShiftX * 2) - maxShiftX,
      y: Math.random() * (maxShiftY * 2) - maxShiftY,
    });
    setNoCount(noCount + 1);
  };

  useEffect(() => {
    if (step === "love") {
      const end = Date.now() + 3 * 1000;
      const frame = () => {
        confetti({
          particleCount: 2,
          angle: 60,
          spread: 55,
          origin: { x: 0 },
          colors: ["#ff0000", "#ff69b4"]
        });
        confetti({
          particleCount: 2,
          angle: 120,
          spread: 55,
          origin: { x: 1 },
          colors: ["#ff0000", "#ff69b4"]
        });
        if (Date.now() < end) requestAnimationFrame(frame);
      };
      frame();
      
    }
  }, [step]);
  function SparkleTrail() {
    useEffect(() => {
      const handler = (e: MouseEvent) => {
        const sparkle = document.createElement("div");
        sparkle.innerHTML = "❤️";
        sparkle.style.position = "fixed";
        sparkle.style.left = `${e.clientX}px`;
        sparkle.style.top = `${e.clientY}px`;
        sparkle.style.pointerEvents = "none";
        sparkle.style.animation = "sparkle 1s forwards";
        sparkle.style.zIndex = "50";
        document.body.appendChild(sparkle);
        setTimeout(() => sparkle.remove(), 100);
      };
      window.addEventListener("mousemove", handler);
      return () => window.removeEventListener("mousemove", handler);
    }, []);
    return null;
  }
  const variants = {
    initial: { opacity: 0, scale: 0.8, filter: "blur(10px)" },
    animate: { opacity: 1, scale: 1, filter: "blur(0px)" },
    exit: { opacity: 0, scale: 1.2, filter: "blur(20px)" },
  };
  SparkleTrail()

  return (
    <main className="h-screen w-full overflow-hidden relative bg-[#fff5f7]" onMouseMove={handleMouseMove}>
      <Background />
      <FloatingHearts />

      {/* Decorative Orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ x: [0, 100, 0], y: [0, 50, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute -top-20 -left-20 w-96 h-96 bg-rose-200/30 rounded-full blur-3xl"
        />
        <motion.div
          animate={{ x: [0, -100, 0], y: [0, -50, 0] }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          className="absolute -bottom-20 -right-20 w-96 h-96 bg-pink-200/30 rounded-full blur-3xl"
        />
      </div>

      <AnimatePresence mode="wait">
        {step === "home" && (
          <motion.div
            key="home"
            variants={variants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={{ duration: 0.8 }}
            className="h-full flex items-center justify-center p-4"
          >
            <motion.div
              style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
              className="bg-white/40 backdrop-blur-2xl border border-white/60 p-12 rounded-[3rem] shadow-[0_30px_60px_-15px_rgba(255,182,193,0.5)] text-center max-w-lg relative overflow-hidden"
            >
              <motion.div
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="text-8xl mb-6 block"
              >
                💌
              </motion.div>
              <h1 className="text-5xl font-extrabold mb-4 text-rose-600 tracking-tight">
                Hello, Love
              </h1>
              <p className="text-rose-800/60 mb-10 text-lg font-medium">A special delivery has arrived just for you...</p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setStep("question")}
                className="group relative px-12 py-5 bg-rose-500 text-white rounded-full text-xl font-bold shadow-[0_10px_20px_rgba(244,63,94,0.3)] transition-all overflow-hidden"
              >
                <span className="relative z-10 flex items-center gap-2">
                  Open Message <Sparkles className="w-5 h-5" />
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-rose-400 to-pink-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </motion.button>
            </motion.div>
          </motion.div>
        )}

        {step === "question" && (
          <motion.div
            key="question"
            variants={variants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={{ duration: 0.8 }}
            className="h-full flex flex-col items-center justify-center p-4 text-center"
          >
            <motion.div
              animate={{
                y: [0, -20, 0],
                rotate: [0, 5, -5, 0]
              }}
              transition={{ repeat: Infinity, duration: 3 }}
              className="text-9xl mb-8 filter drop-shadow-xl"
            >
              🐻
            </motion.div>
            <h2 className="text-4xl md:text-7xl font-black text-rose-600 mb-16 drop-shadow-sm">
              Will you be my Valentine?
            </h2>

            <div className="flex flex-col md:flex-row items-center justify-center gap-12 relative h-48 w-full">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setStep("love")}
                style={{
                  fontSize: `${Math.min(24 + noCount * 12, 90)}px`,
                  padding: `${Math.min(20 + noCount * 8, 70)}px ${Math.min(40 + noCount * 10, 100)}px`,
                }}
                className="bg-green-500 hover:bg-green-400 text-white font-black rounded-full shadow-[0_15px_30px_rgba(34,197,94,0.4)] z-20 whitespace-nowrap transition-colors"
              >
                Yes 🥰
              </motion.button>

              <motion.button
                onMouseEnter={moveNoButton}
                onClick={moveNoButton}
                animate={{ x: noPos.x, y: noPos.y }}
                transition={{ type: "spring", stiffness: 400, damping: 30 }}
                className="bg-rose-500 text-white font-bold px-10 py-5 rounded-full shadow-lg z-10 absolute md:static opacity-90"
              >
                {noCount === 0 ? "No" : "Wait... really? 🥺"}
              </motion.button>
            </div>
          </motion.div>
        )}

        {step === "love" && (
          <motion.div
            key="love"
            variants={variants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="h-full flex items-center justify-center p-4"
          >
            <div className="bg-white/70 backdrop-blur-3xl border border-white p-8 md:p-14 rounded-[4rem] shadow-[0_40px_80px_-15px_rgba(0,0,0,0.1)] max-w-3xl text-center relative">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
              >
                <img
                  src="bubu.jpg"
                  className="w-56 h-56 mx-auto mb-8 rounded-full border-8 border-white shadow-[0_10px_30px_rgba(0,0,0,0.1)] object-cover"
                  alt="Cute Bears"
                />
                <h2 className="text-5xl font-black text-rose-600 mb-6 tracking-tighter">Yay! I love you! ❤️</h2>
                <div className="text-xl md:text-2xl text-gray-800 leading-relaxed font-medium font-serif italic">
                  <Typewriter text="Every single day with you is a new adventure. You make me laugh when I’m tired, you support me when I'm down, and you make my world so much brighter. I love you more than my laptop, more than coffee, and more than words can say. Happy Valentine's Day! ❤️" />
                </div>

                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 10 }}
                  className="mt-8 flex justify-center gap-4 text-rose-400"
                >
                  <Heart fill="currentColor" />
                  <Heart fill="currentColor" />
                  <Heart fill="currentColor" />
                </motion.div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}