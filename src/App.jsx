import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import "./App.css";

const confettiEmojis = ["🎉", "🎊", "🎈", "✨", "🥳",];

function Confetti({ trigger = false }) {
  return (
    <div className="confetti">
      {confettiEmojis.map((emoji, i) => (
        <AnimatePresence key={i}>
          <motion.span
            initial={{
              y: -60,
              opacity: 0,
              scale: 0.6,
              rotate: Math.random() * 90,
            }}
            animate={trigger ? {
              y: [0, 40, -10, 60],
              opacity: [1, 0.8, 1, 1],
              scale: [1.3, 1, 1.4, 1.1],
              rotate: Math.random() * 360,
            } : {
              y: [0, 30, -10, 40],
              opacity: [1, 0.8, 1, 1],
              scale: [1.2, 1, 1.3, 1],
              rotate: Math.random() * 360,
            }}
            transition={{
              duration: 2,
              repeat: trigger ? 1 : Infinity,
              repeatType: trigger ? "reverse" : "mirror",
              delay: i * 0.2,
            }}
            exit={{ opacity: 0, y: -60 }}
            className="confetti-emoji"
          >
            {emoji}
          </motion.span>
        </AnimatePresence>
      ))}
    </div>
  );
}

function App() {
  const [cheer, setCheer] = useState(false);

  return (
    <div className="main-bg">
      <Confetti trigger={cheer} />
      <motion.div
        className="bday-card"
        initial={{ scale: 0.7, opacity: 0, y: 60 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 90, damping: 12 }}
      >
        <motion.h1
          initial={{ x: -80, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.3, type: "spring", stiffness: 70 }}
          className="bday-title"
        >
          🎂 Happy Birthday, Chai! 🎂
        </motion.h1>
        <motion.p
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.6, type: "spring", stiffness: 70 }}
          className="bday-message"
        >
          Sana magbago ka na and stay what you are!
        </motion.p>
        <motion.button
          whileHover={{ scale: 1.13, background: "#ffb3c6", color: "#fff" }}
          whileTap={{ scale: 0.9 }}
          className="party-btn"
          onClick={() => setCheer(true)}
          disabled={cheer}
        >
          Click for a Surprise! 
        </motion.button>
        <AnimatePresence>
          {cheer && (
            <motion.div
              initial={{ opacity: 0, y: 30, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1.05 }}
              exit={{ opacity: 0, y: 30, scale: 0.9 }}
              transition={{ type: "spring", stiffness: 70 }}
              className="cheer-message"
            >
              <span role="img" aria-label="cheer" style={{ fontSize: "2rem" }}>
                🎉🎊 Pakyu ka 🎊🎉
              </span>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}

export default App;