import { motion } from "framer-motion";
import { Heart } from "lucide-react";

const AnshSection = () => {
  return (
    <section className="py-20 md:py-32 bg-gradient-soft relative overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="bg-card/80 backdrop-blur-sm rounded-2xl p-8 md:p-12 shadow-soft border border-primary/10">
              <motion.div
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="inline-block mb-6"
              >
                <Heart className="w-12 h-12 text-primary fill-primary" />
              </motion.div>
              <h3 className="font-script text-5xl md:text-6xl text-primary mb-6">Forever Yours</h3>
              <p className="font-display text-lg md:text-xl text-foreground/70 leading-relaxed">
                I may not be perfect, but I promise to love you with everything I have.
                You are my today, my tomorrow, and my forever. Thank you for being mine, Juhi.
              </p>
              <p className="font-script text-3xl text-primary mt-8">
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
