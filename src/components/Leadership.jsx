import { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { leadershipList } from '../data/portfolioData';

const TiltCard = ({ item, isEven }) => {
  const cardRef = useRef(null);
  const [spotlight, setSpotlight] = useState({ x: 50, y: 50, active: false });

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { stiffness: 220, damping: 18, mass: 0.4 };
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [10, -10]), springConfig);
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-10, 10]), springConfig);
  const shiftX = useSpring(useTransform(mouseX, [-0.5, 0.5], [-10, 10]), springConfig);
  const shiftY = useSpring(useTransform(mouseY, [-0.5, 0.5], [-8, 8]), springConfig);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    mouseX.set(px - 0.5);
    mouseY.set(py - 0.5);
    setSpotlight({ x: px * 100, y: py * 100, active: true });
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
    setSpotlight((prev) => ({ ...prev, active: false }));
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        x: shiftX,
        y: shiftY,
        transformStyle: 'preserve-3d',
      }}
      className="relative bg-white/[0.06] backdrop-blur-md border border-white/15 rounded-2xl p-6 md:p-7 hover:border-[#ff2a2a]/60 hover:shadow-[0_24px_60px_rgba(255,42,42,0.22)] transition-colors duration-300 overflow-hidden will-change-transform cursor-pointer"
    >
      {/* Dynamic cursor-following spotlight */}
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-300 rounded-2xl"
        style={{
          opacity: spotlight.active ? 1 : 0,
          background: `radial-gradient(320px circle at ${spotlight.x}% ${spotlight.y}%, rgba(255, 65, 65, 0.24), transparent 65%)`,
        }}
      />

      <div className="relative z-10" style={{ transform: 'translateZ(20px)' }}>
        <div
          className={`flex flex-wrap gap-2 items-center mb-3 ${
            isEven ? 'md:justify-end' : 'md:justify-start'
          }`}
        >
          <span className="bg-[#ff2a2a]/20 text-red-200 text-[11px] font-mono font-bold tracking-[0.14em] uppercase py-1 px-3 rounded-full border border-[#ff2a2a]/40">
            {item.badge}
          </span>
        </div>

        <h3 className="text-white text-xl md:text-[1.35rem] font-heading font-bold mb-1.5 tracking-normal leading-snug group-hover:text-white transition-colors">
          {item.title}
        </h3>
        <p className="text-[#ff6b6b] text-xs font-bold font-mono tracking-[0.12em] uppercase mb-3.5">
          {item.role}
        </p>
        <p className="text-white/80 text-sm md:text-[0.95rem] leading-relaxed font-normal tracking-wide">
          {item.description}
        </p>
      </div>
    </motion.div>
  );
};

const LeadershipItem = ({ item, index }) => {
  const isEven = index % 2 === 0;

  return (
    <div
      className="relative flex flex-col md:flex-row items-center justify-between mb-12 md:mb-16 w-full group"
      style={{ perspective: '1000px' }}
    >
      {/* Timeline line dot */}
      <div className="absolute left-4 md:left-1/2 -translate-x-1/2 w-4 h-4 bg-[#ff2a2a] rounded-full border-4 border-[#0a0a0a] z-30 shadow-[0_0_18px_#ff2a2a] group-hover:scale-125 transition-transform duration-300" />

      {/* Card Content Side */}
      <div
        data-aos={isEven ? 'fade-right' : 'fade-left'}
        className={`w-full md:w-[45%] pl-12 md:pl-0 ${
          isEven ? 'md:text-right md:order-1' : 'md:text-left md:order-2'
        }`}
      >
        <TiltCard item={item} isEven={isEven} />
      </div>

      {/* Alternating spacer for desktop */}
      <div className={`hidden md:block w-[45%] ${isEven ? 'md:order-2' : 'md:order-1'}`} />
    </div>
  );
};

const Leadership = () => {
  return (
    <section
      id="leadership"
      className="bg-[#0a0a0a] pt-24 pb-32 px-6 md:px-12 w-full relative overflow-hidden font-sans bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:80px_80px]"
    >
      {/* Torn paper divider at top */}
      <div className="absolute top-0 left-0 w-full pointer-events-none z-10 transform -translate-y-[1px] rotate-180">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="w-full h-12 md:h-20 fill-[#ff2a2a]">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C59.71,118.08,130.83,119.62,189.5,99.8,242.79,81.82,282.88,63.6,321.39,56.44Z"></path>
        </svg>
      </div>

      <div className="max-w-6xl mx-auto relative z-20">
        {/* Header */}
        <div data-aos="fade-up" className="mb-20 text-center">
          <h2 className="text-4xl md:text-5xl font-display font-extrabold text-white tracking-wide mb-4 uppercase">
            Leadership & Engagement
          </h2>
          <p className="text-white/65 text-base md:text-lg max-w-xl mx-auto leading-relaxed tracking-wide">
            Coordinating events, leading team operations, and participating in tech summits.
          </p>
        </div>

        {/* Alternating Left/Right Timeline */}
        <div className="relative w-full">
          <div className="absolute left-4 md:left-1/2 -translate-x-1/2 top-2 bottom-2 w-[2px] bg-gradient-to-b from-[#ff2a2a] via-red-500/50 to-white/15" />

          <div className="w-full">
            {leadershipList.map((item, index) => (
              <LeadershipItem key={item.title} item={item} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Leadership;
