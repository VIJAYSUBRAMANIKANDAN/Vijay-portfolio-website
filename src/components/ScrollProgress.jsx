import { motion, useScroll, useSpring } from 'framer-motion';

const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-[3px] origin-left bg-gradient-to-r from-[#ff2a2a] via-[#ff6b35] to-[#FFE600] z-[9999] pointer-events-none shadow-[0_0_12px_rgba(255,42,42,0.55)]"
    />
  );
};

export default ScrollProgress;
