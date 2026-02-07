import { motion } from "framer-motion";
import singleRose from "@/assets/single-rose.jpg";

const nameLetters = [
  { letter: "J", meaning: "Joyful heart that lights up my world" },
  { letter: "U", meaning: "Unique soul, one in a million" },
  { letter: "H", meaning: "Heart so pure and kind" },
  { letter: "I", meaning: "Incredible in every way" },
];

const NameSection = () => {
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
            The meaning behind
          </span>
          <h2 className="font-script text-5xl md:text-7xl text-gradient-romantic mt-4">
            Your Beautiful Name
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          {/* Rose Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="flex justify-center"
          >
            <div className="relative">
              <div className="w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden shadow-romantic">
                <img
                  src={singleRose}
                  alt="Beautiful rose for Juhi"
                  className="w-full h-full object-cover"
                />
              </div>
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute -inset-4 border-2 border-dashed border-primary/30 rounded-full"
              />
            </div>
          </motion.div>

          {/* Name Letters */}
          <div className="space-y-6">
            {nameLetters.map((item, index) => (
              <motion.div
                key={item.letter}
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                viewport={{ once: true }}
                className="flex items-center gap-6 group"
              >
                <span className="font-script text-5xl md:text-6xl text-primary group-hover:scale-110 transition-transform duration-300">
                  {item.letter}
                </span>
                <div className="h-px flex-1 bg-gradient-to-r from-primary/50 to-transparent" />
                <p className="font-display text-lg md:text-xl text-foreground/70 flex-1 italic">
                  {item.meaning}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Juhi meaning */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-20 text-center max-w-3xl mx-auto"
        >
          <div className="bg-card/80 backdrop-blur-sm rounded-2xl p-8 md:p-12 shadow-soft border border-primary/10">
            <h3 className="font-script text-4xl text-primary mb-4">Juhi</h3>
            <p className="font-display text-lg text-foreground/70 leading-relaxed">
              A name as beautiful as the jasmine flower it represents. Just like the Juhi flower
              spreads its sweet fragrance everywhere, you fill my life with love, joy, and endless happiness.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default NameSection;
