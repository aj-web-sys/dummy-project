import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Heart } from "lucide-react";

const ValentineProposal = () => {
  const [answered, setAnswered] = useState(false);
  const [showHearts, setShowHearts] = useState(false);

  const handleYes = () => {
    setAnswered(true);
    setShowHearts(true);
  };

  const floatingHearts = Array.from({ length: 30 }, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    delay: Math.random() * 0.5,
    size: 16 + Math.random() * 24,
  }));

  return (
    <section className="py-20 md:py-32 relative overflow-hidden">
      {/* Floating hearts animation on yes */}
      <AnimatePresence>
        {showHearts && (
          <div className="fixed inset-0 pointer-events-none z-50">
            {floatingHearts.map((heart) => (
              <motion.div
                key={heart.id}
                initial={{ y: "100vh", opacity: 0 }}
                animate={{ y: "-100vh", opacity: [0, 1, 1, 0] }}
                exit={{ opacity: 0 }}
                transition={{
                  duration: 3,
                  delay: heart.delay,
                  ease: "easeOut",
                }}
                style={{ left: heart.left, position: "absolute" }}
              >
                <Heart
                  fill="hsl(var(--primary))"
                  className="text-primary"
                  style={{ width: heart.size, height: heart.size }}
                />
              </motion.div>
            ))}
          </div>
        )}
      </AnimatePresence>

      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto text-center"
        >
          {/* Pre-question content */}
          <AnimatePresence mode="wait">
            {!answered ? (
              <motion.div
                key="question"
                initial={{ opacity: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
              >
                <motion.div
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                  className="inline-block mb-8"
                >
                  <Heart
                    className="w-16 h-16 md:w-20 md:h-20 text-primary"
                    fill="hsl(var(--primary))"
                  />
                </motion.div>

                <p className="font-display text-lg md:text-xl text-foreground/70 italic mb-6 max-w-2xl mx-auto">
                  After making you wait so long, I could have made you wait even more...
                  <br />but I am finally asking you, the moment you were waiting for the most...
                </p>

                <h2 className="font-script text-5xl md:text-7xl lg:text-8xl text-gradient-romantic mb-8">
                  Will You Be My Valentine For Now and Forever?
                </h2>

                <p className="font-display text-xl md:text-2xl text-foreground/70 italic mb-12 max-w-2xl mx-auto">
                  Every love story is beautiful, but ours is my favorite.
                  <br />I want to write more chapters with you...
                </p>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleYes}
                  className="bg-gradient-romantic text-primary-foreground font-display text-xl md:text-2xl px-12 py-5 rounded-full shadow-romantic hover:shadow-lg transition-all duration-300"
                >
                  Yes, I Will! 💕
                </motion.button>
              </motion.div>
            ) : (
              <motion.div
                key="answer"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="py-12"
              >
                <motion.div
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 0.5, repeat: 3 }}
                  className="inline-block mb-8"
                >
                  <span className="text-8xl md:text-9xl">🌹</span>
                </motion.div>

                <h2 className="font-script text-5xl md:text-7xl lg:text-8xl text-gradient-romantic mb-8">
                  You Made Me the Happiest!
                </h2>

                <p className="font-display text-xl md:text-2xl text-foreground/70 max-w-2xl mx-auto leading-relaxed">
                  Thank you, Juhi! This Rose Day marks the beginning of our beautiful journey.
                  I promise to love you, cherish you, and fill your life with roses forever.
                </p>

                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1 }}
                  className="mt-12 flex justify-center gap-4"
                >
                  {["🌹", "❤️", "🌹", "❤️", "🌹"].map((emoji, i) => (
                    <motion.span
                      key={i}
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 1.2 + i * 0.1 }}
                      className="text-4xl"
                    >
                      {emoji}
                    </motion.span>
                  ))}
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default ValentineProposal;
