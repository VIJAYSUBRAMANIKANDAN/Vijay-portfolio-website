import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { projects, socialLinks } from '../data/portfolioData';

const GitHubIcon = () => (
  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
    <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
  </svg>
);

const ExternalLinkIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
  </svg>
);

const slideVariants = {
  enter: (direction) => ({
    x: direction > 0 ? 120 : -120,
    opacity: 0,
    scale: 0.96,
  }),
  center: {
    x: 0,
    opacity: 1,
    scale: 1,
  },
  exit: (direction) => ({
    x: direction > 0 ? -120 : 120,
    opacity: 0,
    scale: 0.96,
  }),
};

const Projects = () => {
  const [[activeIndex, direction], setSlide] = useState([0, 0]);
  const current = projects[activeIndex];

  const paginate = (newDirection) => {
    const next = (activeIndex + newDirection + projects.length) % projects.length;
    setSlide([next, newDirection]);
  };

  const goTo = (index) => {
    if (index === activeIndex) return;
    setSlide([index, index > activeIndex ? 1 : -1]);
  };

  return (
    <section
      id="projects"
      className="bg-[#0a0a0a] pt-24 pb-32 px-6 md:px-12 w-full relative overflow-hidden font-sans bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:80px_80px]"
    >
      <div className="max-w-6xl mx-auto">
        {/* Header + Controls */}
        <div
          data-aos="fade-up"
          className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-14"
        >
          <div>
            <div className="inline-block border border-white/20 rounded-full px-5 py-1.5 text-xs font-mono tracking-[0.16em] uppercase text-white/75 font-semibold mb-6 shadow-sm bg-white/5 backdrop-blur-sm">
              Featured Projects · {String(activeIndex + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-extrabold text-white leading-[1.08] mb-5 tracking-wide">
              Work that speaks <br className="hidden md:block" />for itself
            </h2>
            <p className="text-white/65 text-base md:text-lg max-w-lg leading-relaxed tracking-wide">
              Swipe through my featured AI, computer vision, and backend engineering projects.
            </p>
          </div>

          {/* Prev / Next Buttons */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => paginate(-1)}
              aria-label="Previous project"
              className="w-12 h-12 rounded-full border border-white/20 bg-white/5 text-white flex items-center justify-center hover:bg-[#ff2a2a] hover:border-[#ff2a2a] hover:scale-105 transition-all duration-300 cursor-pointer"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              type="button"
              onClick={() => paginate(1)}
              aria-label="Next project"
              className="w-12 h-12 rounded-full border border-white/20 bg-white/5 text-white flex items-center justify-center hover:bg-[#ff2a2a] hover:border-[#ff2a2a] hover:scale-105 transition-all duration-300 cursor-pointer"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>

        {/* Project Carousel Stage */}
        <div className="relative overflow-hidden rounded-3xl">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={current.id}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.18}
              onDragEnd={(_, info) => {
                if (info.offset.x < -80) paginate(1);
                else if (info.offset.x > 80) paginate(-1);
              }}
              className={`relative rounded-3xl p-[1.5px] ${
                current.isFlagship
                  ? 'bg-gradient-to-br from-[#ff2a2a] via-white/20 to-[#ff2a2a]/40'
                  : 'bg-gradient-to-br from-white/25 via-white/10 to-transparent'
              }`}
            >
              <div className="rounded-[calc(1.5rem-1.5px)] p-7 sm:p-10 md:p-12 bg-[#111111] min-h-[340px] flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                    {current.badge ? (
                      <span className="inline-block text-xs font-mono font-bold tracking-[0.14em] uppercase text-[#FFE600] bg-[#FFE600]/10 px-3.5 py-1.5 rounded-full border border-[#FFE600]/30">
                        {current.badge}
                      </span>
                    ) : (
                      <span />
                    )}
                    <span className="text-5xl md:text-6xl font-display font-extrabold text-white/15">
                      {current.number}
                    </span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl md:text-4xl font-heading font-bold text-white tracking-normal leading-tight mb-5">
                    {current.title}
                  </h3>

                  <p className="text-white/80 text-sm sm:text-base md:text-[1.05rem] leading-relaxed tracking-wide mb-8 max-w-3xl">
                    {current.description}
                  </p>
                </div>

                <div className="flex flex-col gap-7">
                  {/* Tech Tags */}
                  <div className="flex flex-wrap gap-2.5">
                    {current.techTags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3.5 py-1.5 text-xs font-mono font-semibold text-white/85 bg-white/[0.06] rounded-full border border-white/15 hover:bg-[#ff2a2a]/20 hover:border-[#ff2a2a]/50 transition-all duration-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-wrap items-center gap-3">
                    {current.links.demo ? (
                      <a
                        href={current.links.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#ff2a2a] text-white text-sm font-bold hover:bg-red-600 hover:shadow-[0_0_20px_rgba(255,42,42,0.4)] transition-all duration-300"
                      >
                        <ExternalLinkIcon />
                        Live Website
                      </a>
                    ) : current.status ? (
                      <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/15 text-white/70 text-xs font-mono font-semibold uppercase tracking-wider">
                        <span className="w-2 h-2 rounded-full bg-[#FFE600]" />
                        {current.status}
                      </span>
                    ) : null}
                    {current.links.github && (
                      <a
                        href={current.links.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-black text-sm font-bold hover:bg-[#FFE600] transition-all duration-300"
                      >
                        <GitHubIcon />
                        View on GitHub
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Carousel Selector Pills / Dots */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          {projects.map((project, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={project.id}
                type="button"
                onClick={() => goTo(idx)}
                className={`px-4 py-2 rounded-full text-xs font-mono font-bold tracking-wider uppercase transition-all duration-300 cursor-pointer border ${
                  isActive
                    ? 'bg-[#ff2a2a] text-white border-[#ff2a2a] shadow-[0_0_20px_rgba(255,42,42,0.4)]'
                    : 'bg-white/5 text-white/60 border-white/15 hover:text-white hover:border-white/40'
                }`}
              >
                {project.number} · {project.title.split('–')[0].split(' ')[0]}
              </button>
            );
          })}
        </div>

        {/* GitHub CTA */}
        <div data-aos="fade-up" data-aos-delay="200" className="mt-14 flex justify-center">
          <a
            href={socialLinks.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 px-8 py-4 rounded-full border border-white/25 text-white font-bold text-base md:text-lg hover:bg-white hover:text-black hover:shadow-[0_0_30px_rgba(255,255,255,0.18)] transition-all duration-500 group"
          >
            <GitHubIcon />
            Explore All My Repositories
            <svg className="w-5 h-5 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Projects;
