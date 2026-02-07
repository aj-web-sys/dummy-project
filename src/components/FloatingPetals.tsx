import { motion } from "framer-motion";

const petals = Array.from({ length: 20 }, (_, i) => ({
  id: i,
  left: `${Math.random() * 100}%`,
  delay: Math.random() * 10,
  duration: 8 + Math.random() * 8,
  size: 15 + Math.random() * 25,
}));

const FloatingPetals = () => {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-10">
      {petals.map((petal) => (
        <motion.div
          key={petal.id}
          className="absolute"
          style={{
            left: petal.left,
            top: -50,
            width: petal.size,
            height: petal.size,
          }}
          animate={{
            y: ["0vh", "110vh"],
            x: [0, Math.random() * 100 - 50],
            rotate: [0, 360 * (Math.random() > 0.5 ? 1 : -1)],
          }}
          transition={{
            duration: petal.duration,
            delay: petal.delay,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          <svg
            viewBox="0 0 50 50"
            className="w-full h-full"
            style={{
              filter: "drop-shadow(0 2px 4px rgba(0,0,0,0.1))",
            }}
          >
            <ellipse
              cx="25"
              cy="25"
              rx="20"
              ry="12"
              className="fill-petal"
              style={{
                opacity: 0.7 + Math.random() * 0.3,
              }}
            />
          </svg>
        </motion.div>
      ))}
    </div>
  );
};

export default FloatingPetals;
