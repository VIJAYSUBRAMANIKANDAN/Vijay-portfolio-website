import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { certificates } from '../data/portfolioData';

const Certificates = () => {
  const items = certificates.featured;
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % items.length);
    }, 4200);
    return () => clearInterval(timer);
  }, [paused, items.length]);

  const current = items[activeIndex];
  const prev = () => setActiveIndex((i) => (i - 1 + items.length) % items.length);
  const next = () => setActiveIndex((i) => (i + 1) % items.length);

  return (
    <section
      id="certificates"
      className="bg-[#ff2a2a] pt-20 pb-28 px-6 md:px-12 w-full relative overflow-hidden font-sans"
    >
      {/* Torn paper divider at top */}
      <div className="absolute top-0 left-0 w-full pointer-events-none z-10 transform -translate-y-[1px] rotate-180">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="w-full h-12 md:h-20 fill-[#ffffff]">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C59.71,118.08,130.83,119.62,189.5,99.8,242.79,81.82,282.88,63.6,321.39,56.44Z"></path>
        </svg>
      </div>

      <div className="max-w-5xl mx-auto relative z-20">
        {/* Header */}
        <div data-aos="fade-up" className="mb-12 text-center">
          <div className="inline-block bg-black/20 border border-white/25 rounded-full px-5 py-1.5 text-xs font-mono tracking-[0.16em] uppercase text-white font-semibold mb-5">
            Verified Credentials · {String(activeIndex + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
          </div>
          <h2 className="text-4xl md:text-5xl font-display font-extrabold text-white mb-4 tracking-wide drop-shadow-sm">
            Certifications
          </h2>
          <p className="text-white/90 text-base md:text-lg font-medium max-w-lg mx-auto tracking-wide">
            Verified credentials and academic honors that validate my technical expertise.
          </p>
        </div>

        {/* Interactive Certificate Carousel */}
        <div
          className="relative max-w-3xl mx-auto mb-10"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div className="flex items-center gap-3 sm:gap-5">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous certificate"
              className="shrink-0 w-11 h-11 rounded-full bg-black/25 hover:bg-black text-white border border-white/25 flex items-center justify-center transition-all duration-300 cursor-pointer"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            <div className="flex-1 overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.name}
                  initial={{ opacity: 0, y: 18, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -18, scale: 0.97 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="bg-[#0a0a0a] rounded-3xl p-8 md:p-10 border border-white/15 shadow-[0_24px_60px_rgba(0,0,0,0.35)] flex flex-col sm:flex-row items-start sm:items-center gap-6"
                >
                  <div className="w-16 h-16 shrink-0 rounded-2xl bg-[#ff2a2a]/20 border border-[#ff2a2a]/40 flex items-center justify-center text-3xl">
                    {current.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-white font-heading font-bold text-xl md:text-2xl leading-snug mb-2">
                      {current.name}
                    </h3>
                    <p className="text-white/70 text-xs md:text-sm font-mono uppercase tracking-[0.12em] mb-4">
                      {current.issuer}
                    </p>
                    {current.verifyUrl ? (
                      <a
                        href={current.verifyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#FFE600] text-black text-xs font-bold uppercase tracking-wider hover:bg-white transition-colors"
                      >
                        Verify on Coursera
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                        </svg>
                      </a>
                    ) : (
                      <span className="inline-block px-3 py-1 rounded-full bg-white/10 text-white/80 text-xs font-mono uppercase tracking-wider border border-white/15">
                        Academic Honor
                      </span>
                    )}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            <button
              type="button"
              onClick={next}
              aria-label="Next certificate"
              className="shrink-0 w-11 h-11 rounded-full bg-black/25 hover:bg-black text-white border border-white/25 flex items-center justify-center transition-all duration-300 cursor-pointer"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>

          {/* Dot Pagination */}
          <div className="flex justify-center gap-2.5 mt-6">
            {items.map((item, idx) => (
              <button
                key={item.name}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`View certificate ${idx + 1}`}
                className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                  idx === activeIndex ? 'w-8 bg-white' : 'w-2.5 bg-black/35 hover:bg-black/60'
                }`}
              />
            ))}
          </div>
        </div>

        {/* View All Certificates CTA */}
        <div data-aos="fade-up" data-aos-delay="200" className="flex justify-center">
          <a
            href={certificates.viewAllUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 px-8 py-3.5 rounded-full bg-white text-black font-bold text-base hover:bg-black hover:text-white hover:scale-105 hover:shadow-[0_10px_30px_rgba(0,0,0,0.3)] transition-all duration-300 group"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            View All Certificates (PDF)
            <svg className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Certificates;
