import { motion } from "framer-motion";
import { Heart } from "lucide-react";

const nameLetters = [
  { letter: "A", meaning: "Always there for you, no matter what" },
  { letter: "N", meaning: "Never giving up on our love" },
  { letter: "S", meaning: "Supportive in every step you take" },
  { letter: "H", meaning: "Hopelessly devoted to you forever" },
];

const AnshSection = () => {
  return (
    <section className="py-20 md:py-32 bg-gradient-soft relative overflow-hidden">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-primary/70 tracking-[0.2em] uppercase text-sm font-display">
            From the one who loves you
          </span>
          <h2 className="font-script text-5xl md:text-7xl text-gradient-romantic mt-4">
            With Love, Ansh
          </h2>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          {/* Name Letters */}
          <div className="grid md:grid-cols-2 gap-6 mb-16">
            {nameLetters.map((item, index) => (
              <motion.div
                key={item.letter}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                viewport={{ once: true }}
                className="bg-card/80 backdrop-blur-sm rounded-2xl p-6 shadow-soft border border-primary/10 flex items-center gap-4 group hover:shadow-romantic transition-all duration-300"
              >
                <span className="font-script text-5xl md:text-6xl text-primary group-hover:scale-110 transition-transform duration-300">
                  {item.letter}
                </span>
                <div className="h-12 w-px bg-primary/30" />
                <p className="font-display text-lg text-foreground/70 italic flex-1">
                  {item.meaning}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Love message */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <div className="bg-card/80 backdrop-blur-sm rounded-2xl p-8 md:p-12 shadow-soft border border-primary/10">
              <motion.div
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="inline-block mb-6"
              >
                <Heart className="w-12 h-12 text-primary fill-primary" />
              </motion.div>
              <h3 className="font-script text-4xl text-primary mb-4">Forever Yours</h3>
              <p className="font-display text-lg text-foreground/70 leading-relaxed">
                I may not be perfect, but I promise to love you with everything I have.
                You are my today, my tomorrow, and my forever. Thank you for being mine, Juhi.
              </p>
              <p className="font-script text-2xl text-primary mt-6">
                — Ansh 💕
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AnshSection;
