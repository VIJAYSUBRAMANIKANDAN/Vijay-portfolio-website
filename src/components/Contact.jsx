import { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { emailjsConfig, personalInfo, socialLinks } from '../data/portfolioData';

const Contact = () => {
  const ref = useRef(null);
  const formRef = useRef(null);
  const [status, setStatus] = useState('idle'); // idle, sending, success, error
  const [statusNote, setStatusNote] = useState('');

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  // Gentle parallax translation without distorting letterforms
  const y = useTransform(scrollYProgress, [0, 1], ['-10%', '18%']);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (status === 'sending') return;

    setStatus('sending');
    setStatusNote('');

    const form = formRef.current;
    const firstName = form.querySelector('#firstName')?.value.trim() || '';
    const lastName = form.querySelector('#lastName')?.value.trim() || '';
    const email = form.querySelector('#email')?.value.trim() || '';
    const message = form.querySelector('#message')?.value.trim() || '';

    if (!firstName || !email || !message) {
      setStatus('error');
      setStatusNote('Please fill in your name, email, and message.');
      setTimeout(() => setStatus('idle'), 3500);
      return;
    }

    const isEmailJsConfigured =
      emailjsConfig.serviceId &&
      emailjsConfig.serviceId !== 'YOUR_EMAILJS_SERVICE_ID' &&
      emailjsConfig.templateId &&
      emailjsConfig.templateId !== 'YOUR_EMAILJS_TEMPLATE_ID' &&
      emailjsConfig.publicKey &&
      emailjsConfig.publicKey !== 'YOUR_EMAILJS_PUBLIC_KEY';

    try {
      if (isEmailJsConfigured) {
        const emailjs = await import('@emailjs/browser');
        await emailjs.sendForm(
          emailjsConfig.serviceId,
          emailjsConfig.templateId,
          formRef.current,
          emailjsConfig.publicKey
        );
      } else {
        // Direct delivery to vijaysubramanikandanr@gmail.com via FormSubmit AJAX
        const response = await fetch(
          `https://formsubmit.co/ajax/${encodeURIComponent(personalInfo.emails.primary)}`,
          {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Accept: 'application/json',
            },
            body: JSON.stringify({
              name: `${firstName} ${lastName}`.trim(),
              email,
              message,
              _subject: `Portfolio Inquiry from ${firstName} ${lastName}`.trim(),
              _template: 'table',
              _captcha: 'false',
            }),
          }
        );

        const data = await response.json();
        if (!response.ok || data.success === 'false') {
          throw new Error(data.message || 'Unable to send message right now.');
        }
      }

      setStatus('success');
      setStatusNote(`Message sent to ${personalInfo.emails.primary}!`);
      formRef.current.reset();
    } catch (error) {
      console.error('Contact form error:', error);
      setStatus('error');
      setStatusNote('Direct send failed. Please try again or email directly.');
    }

    setTimeout(() => {
      setStatus('idle');
      setStatusNote('');
    }, 5500);
  };

  return (
    <section
      ref={ref}
      id="contact"
      className="bg-[#0a0a0a] w-full min-h-screen relative overflow-hidden flex items-end pt-36 sm:pt-44 md:pt-52 pb-0 border-t border-white/10"
    >
      {/* Clean, well-spaced huge background typography */}
      <motion.div
        style={{ y }}
        className="absolute top-6 md:top-10 left-0 w-full flex justify-center items-start overflow-hidden pointer-events-none z-0 px-4"
      >
        <h2 className="font-display text-[15vw] md:text-[13vw] leading-none font-extrabold text-white/95 uppercase tracking-[0.1em] select-none whitespace-nowrap">
          Contact
        </h2>
      </motion.div>

      {/* Form Card Overlay */}
      <div className="relative z-10 w-full flex justify-end items-end">
        <div
          data-aos="fade-up"
          className="bg-[#ff2a2a] w-full md:w-[88%] lg:w-[78%] p-8 sm:p-12 md:p-16 text-white flex flex-col justify-between shadow-[0_-20px_60px_rgba(0,0,0,0.45)]"
        >
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 mb-12">
            <div>
              <div className="text-xs font-mono font-bold tracking-[0.22em] uppercase text-white/90 mb-2">
                Reach Me
              </div>
              <p className="text-sm sm:text-base font-medium text-white/95">
                Messages are delivered straight to <span className="font-bold underline underline-offset-4">{personalInfo.emails.primary}</span>
              </p>
            </div>
            <a
              href={socialLinks.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider bg-black/25 hover:bg-black text-white border border-white/25 px-4 py-2.5 rounded-full transition-all duration-300"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
              </svg>
              Message on LinkedIn
            </a>
          </div>

          <form ref={formRef} onSubmit={handleSubmit} className="flex flex-col gap-10 md:gap-14 w-full">
            <div className="flex flex-col md:flex-row gap-10 md:gap-16 w-full">
              {/* Left Column */}
              <div className="flex-1 flex flex-col gap-9">
                <div className="relative">
                  <label htmlFor="firstName" className="block text-[11px] font-mono uppercase tracking-[0.16em] text-white/80 mb-2">
                    First Name *
                  </label>
                  <input
                    type="text"
                    id="firstName"
                    name="first_name"
                    placeholder="Enter your first name"
                    required
                    className="w-full bg-transparent border-b-2 border-white/45 pb-3 text-base sm:text-lg focus:outline-none focus:border-white transition-colors placeholder-white/60 text-white font-medium rounded-none"
                  />
                </div>
                <div className="relative">
                  <label htmlFor="lastName" className="block text-[11px] font-mono uppercase tracking-[0.16em] text-white/80 mb-2">
                    Last Name
                  </label>
                  <input
                    type="text"
                    id="lastName"
                    name="last_name"
                    placeholder="Enter your last name"
                    className="w-full bg-transparent border-b-2 border-white/45 pb-3 text-base sm:text-lg focus:outline-none focus:border-white transition-colors placeholder-white/60 text-white font-medium rounded-none"
                  />
                </div>
                <div className="relative">
                  <label htmlFor="email" className="block text-[11px] font-mono uppercase tracking-[0.16em] text-white/80 mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="user_email"
                    placeholder="you@example.com"
                    required
                    className="w-full bg-transparent border-b-2 border-white/45 pb-3 text-base sm:text-lg focus:outline-none focus:border-white transition-colors placeholder-white/60 text-white font-medium rounded-none"
                  />
                </div>
              </div>

              {/* Right Column */}
              <div className="flex-1 flex flex-col">
                <label htmlFor="message" className="block text-[11px] font-mono uppercase tracking-[0.16em] text-white/80 mb-2">
                  Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  placeholder="Write your message here..."
                  required
                  className="w-full h-full min-h-[160px] bg-transparent border-b-2 border-white/45 pb-3 text-base sm:text-lg focus:outline-none focus:border-white transition-colors placeholder-white/60 text-white font-medium resize-none rounded-none"
                ></textarea>
              </div>
            </div>

            {/* Bottom Section */}
            <div className="flex flex-col md:flex-row gap-10 mt-2 items-start md:items-end justify-between">
              <div className="flex items-start gap-3.5 text-sm font-medium text-white/95">
                <input
                  type="checkbox"
                  id="permission"
                  required
                  className="mt-1 w-4 h-4 rounded-sm border-white/60 cursor-pointer accent-black"
                />
                <label htmlFor="permission" className="cursor-pointer max-w-[300px] leading-snug">
                  I give permission to contact me at this email address.
                </label>
              </div>

              <div className="flex flex-col items-start md:items-end gap-3">
                {statusNote && (
                  <p className="text-xs sm:text-sm font-semibold bg-black/25 px-4 py-2 rounded-lg text-white">
                    {statusNote}
                  </p>
                )}
                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className={`px-8 py-3.5 rounded-full font-bold text-sm sm:text-base flex items-center justify-center gap-3 transition-all duration-300 group whitespace-nowrap cursor-pointer ${
                    status === 'sending'
                      ? 'opacity-70 cursor-not-allowed bg-black/40 text-white border border-white/30'
                      : status === 'success'
                        ? 'bg-emerald-600 text-white border border-emerald-400 shadow-[0_0_25px_rgba(16,185,129,0.4)]'
                        : status === 'error'
                          ? 'bg-black text-white border border-white/40'
                          : 'bg-black text-white border border-black hover:bg-white hover:text-black hover:border-white'
                  }`}
                >
                  {status === 'sending' ? (
                    <>
                      <svg className="animate-spin h-5 w-5 text-white" viewBox="0 0 24 24" fill="none">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                      </svg>
                      Sending...
                    </>
                  ) : status === 'success' ? (
                    'Sent Successfully ✓'
                  ) : status === 'error' ? (
                    'Failed — Try Again'
                  ) : (
                    <>
                      Send Message
                      <svg className="w-5 h-5 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                      </svg>
                    </>
                  )}
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
