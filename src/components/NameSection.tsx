import { motion } from "framer-motion";
import singleRose from "@/assets/single-rose.jpg";

const NameSection = () => {
  return (
    <section className="py-20 md:py-32 bg-gradient-soft relative overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          {/* Rose Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="flex justify-center mb-12"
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

          {/* Juhi meaning */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <div className="bg-card/80 backdrop-blur-sm rounded-2xl p-8 md:p-12 shadow-soft border border-primary/10">
              <h3 className="font-script text-5xl md:text-6xl text-primary mb-6">Juhi</h3>
              <p className="font-display text-lg md:text-xl text-foreground/70 leading-relaxed">
                A name as beautiful as the jasmine flower it represents. Just like the Juhi flower
                spreads its sweet fragrance everywhere, you fill my life with love, joy, and endless happiness.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default NameSection;
