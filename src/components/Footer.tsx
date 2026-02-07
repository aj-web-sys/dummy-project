import { Heart } from "lucide-react";
import { motion } from "framer-motion";

const Footer = () => {
  return (
    <footer className="py-12 bg-card/50 backdrop-blur-sm border-t border-primary/10">
      <div className="container mx-auto px-4 text-center">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="font-display text-lg text-foreground/60 flex items-center justify-center gap-2"
        >
          Made with
          <motion.span
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 1, repeat: Infinity }}
          >
            <Heart className="w-5 h-5 text-primary fill-primary" />
          </motion.span>
          for Juhi
        </motion.p>
        <p className="font-script text-2xl text-primary mt-4">
          Happy Rose Day 2025
        </p>
      </div>
    </footer>
  );
};

export default Footer;
