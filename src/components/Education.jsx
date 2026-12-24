import React from 'react';
import { education } from '../data/portfolioData';

const Education = () => {
  return (
    <section
      id="education"
      className="bg-white pt-24 pb-28 px-6 md:px-12 w-full relative overflow-hidden font-sans bg-[linear-gradient(to_right,#80808006_1px,transparent_1px),linear-gradient(to_bottom,#80808006_1px,transparent_1px)] bg-[size:60px_60px]"
    >
      <div className="max-w-5xl mx-auto relative z-20">
        {/* Header */}
        <div data-aos="fade-up" className="mb-14 text-center">
          <div className="inline-block border border-gray-300 rounded-full px-5 py-1.5 text-sm text-gray-600 font-bold mb-6 shadow-sm bg-white">
            Academic Background
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-gray-900 tracking-tight mb-4 uppercase">
            Education
          </h2>
          <p className="text-gray-500 text-base md:text-lg max-w-lg mx-auto leading-relaxed">
            Strong academic foundation in computer science, algorithms, and systems engineering.
          </p>
        </div>

        {/* Main Education Card */}
        <div
          data-aos="fade-up"
          data-aos-delay="150"
          className="bg-[#0a0a0a] text-white rounded-3xl p-8 md:p-12 shadow-[0_25px_60px_rgba(0,0,0,0.15)] border border-black/10 relative overflow-hidden"
        >
          {/* Decorative red accent glow */}
          <div className="absolute -top-20 -right-20 w-72 h-72 bg-[#ff2a2a]/20 rounded-full blur-[90px] pointer-events-none" />

          <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 pb-8 border-b border-white/10">
            <div>
              <span className="inline-block bg-[#ff2a2a]/20 text-red-300 text-xs font-mono font-bold tracking-widest uppercase px-3 py-1 rounded-full border border-[#ff2a2a]/30 mb-4">
                {education.duration}
              </span>
              <h3 className="text-2xl md:text-3xl font-black tracking-tight mb-2">
                {education.degree}
              </h3>
              <p className="text-white/70 text-base md:text-lg font-medium">
                {education.institution}
              </p>
              <p className="text-white/50 text-sm font-mono mt-1">
                {education.location}
              </p>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-left md:text-center shrink-0">
              <div className="text-white/50 text-xs font-mono font-bold uppercase tracking-widest mb-1">
                CGPA
              </div>
              <div className="text-3xl md:text-4xl font-black text-[#ff2a2a]">
                {education.cgpa}
              </div>
              {education.honor && (
                <div className="text-xs font-bold text-white/80 mt-1">
                  {education.honor}
                </div>
              )}
            </div>
          </div>

          {/* Coursework */}
          <div className="relative z-10 pt-8">
            <h4 className="text-white/50 text-xs font-bold uppercase tracking-widest mb-4">
              Relevant Coursework
            </h4>
            <div className="flex flex-wrap gap-2.5">
              {education.coursework.map((course) => (
                <span
                  key={course}
                  className="px-4 py-1.5 text-xs md:text-sm font-semibold text-white/85 bg-white/5 rounded-full border border-white/10 hover:bg-[#ff2a2a]/20 hover:border-[#ff2a2a]/40 transition-all duration-300"
                >
                  {course}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
