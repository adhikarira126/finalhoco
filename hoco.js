import { useState, useRef } from "react";
import { motion } from "framer-motion";

export default function HomecomingAsk() {
  const [step, setStep] = useState(0);
  const [soonAnswer, setSoonAnswer] = useState(null);
  const noButtonRef = useRef(null);
  const soonNoButtonRef = useRef(null);

  const dodgeButton = (ref) => {
    if (ref.current) {
      const btn = ref.current;
      const x = Math.random() * 200 - 100;
      const y = Math.random() * 200 - 100;
      btn.style.transform = `translate(${x}px, ${y}px)`;
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-pink-200 to-blue-200 p-4">
      {step === 0 && (
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 100 }}
          className="text-center"
        >
          <h1 className="text-4xl font-bold mb-6">Will you go to Homecoming with me? 💃🕺</h1>
          <div className="mb-6">
            {/* Photo placeholder */}
            <div className="w-64 h-64 bg-white rounded-2xl shadow-lg flex items-center justify-center overflow-hidden mx-auto">
              <p className="text-gray-400">Add your photo here</p>
            </div>
          </div>
          <div className="flex justify-center gap-4 relative">
            <button
              onClick={() => setStep(1)}
              className="bg-pink-500 hover:bg-pink-600 text-white px-6 py-3 rounded-full text-lg shadow-lg transition"
            >
              Yes 💖
            </button>
            <button
              ref={noButtonRef}
              onMouseEnter={() => dodgeButton(noButtonRef)}
              className="absolute bg-gray-300 text-black px-6 py-3 rounded-full text-lg shadow-lg transition"
              style={{ position: "relative" }}
            >
              No 😢
            </button>
          </div>
        </motion.div>
      )}

      {step === 1 && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <h2 className="text-3xl font-semibold mb-4">Yay! I can't wait 🥰</h2>
          <p className="text-lg mb-6">And soon… maybe you’ll be my girlfriend? 😳</p>
          <div className="flex justify-center gap-4 relative">
            <button
              onClick={() => setSoonAnswer(true)}
              className="bg-pink-500 hover:bg-pink-600 text-white px-6 py-2 rounded-full shadow-lg"
            >
              Yes 😍
            </button>
            <button
              ref={soonNoButtonRef}
              onMouseEnter={() => dodgeButton(soonNoButtonRef)}
              className="absolute bg-gray-300 text-black px-6 py-2 rounded-full shadow-lg"
              style={{ position: "relative" }}
            >
              No 😅
            </button>
          </div>
          {soonAnswer !== null && (
            <p className="mt-4 text-lg font-medium">
              {soonAnswer ? "Aww that's so sweet! ❤️" : "That's okay — still happy you said yes to Hoco! ✨"}
            </p>
          )}
        </motion.div>
      )}
    </div>
  );
}