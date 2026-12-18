import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useSpring } from 'framer-motion';
import gsap from 'gsap';
import { useNavigate } from 'react-router-dom';

import { HlsVideo } from '../HlsVideo';

const ROLES = ['Fullstack', 'Django', 'React.js', 'Data Scientist'];

export const HeroSection = ({ profile, onReachOut }) => {
  const containerRef = useRef(null);
  const navigate = useNavigate();
  const [roleIndex, setRoleIndex] = useState(0);

  const parallaxX = useMotionValue(0);
  const parallaxY = useMotionValue(0);
  const smoothParallaxX = useSpring(parallaxX, { stiffness: 120, damping: 20 });
  const smoothParallaxY = useSpring(parallaxY, { stiffness: 120, damping: 20 });

  useEffect(() => {
    const timer = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % ROLES.length);
    }, 2000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      tl.fromTo(
        '.name-reveal',
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, duration: 1.2, delay: 0.1 }
      ).fromTo(
        '.blur-in',
        { opacity: 0, filter: 'blur(10px)', y: 20 },
        { opacity: 1, filter: 'blur(0px)', y: 0, duration: 1, stagger: 0.1 },
        0.3
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const handleMouseMove = (e) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect || !rect.width || !rect.height) return;
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    parallaxX.set(nx * 18);
    parallaxY.set(ny * 12);
  };

  const handleMouseLeave = () => {
    parallaxX.set(0);
    parallaxY.set(0);
  };

  const fullName = `${profile.first_name.charAt(0)}${profile.first_name
    .slice(1)
    .toLowerCase()} ${profile.last_name.charAt(0)}${profile.last_name
    .slice(1)
    .toLowerCase()}`;

  const scrollToWork = () => {
    const el = document.getElementById('work');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-6 pt-20 pb-16"
    >
      <HlsVideo />
      <div className="absolute inset-0 bg-black/20 pointer-events-none" aria-hidden="true" />
      <div
        className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-bg to-transparent pointer-events-none"
        aria-hidden="true"
      />

      <motion.div
        style={{ x: smoothParallaxX, y: smoothParallaxY }}
        className="relative z-10 text-center max-w-5xl mx-auto flex flex-col items-center"
      >
        <div className="mb-5 blur-in flex items-center gap-3 rounded-full border border-stroke bg-surface/80 pl-1.5 pr-4 py-1.5">
          <img
            src={profile.avatar_url || '/praful-profile.jpg'}
            alt={`${fullName} portrait`}
            className="w-9 h-9 rounded-full object-cover object-top border border-stroke"
          />
          <span className="text-xs text-muted uppercase tracking-[0.25em]">
            Portfolio &apos;26
          </span>
        </div>

        <p className="text-xs text-muted uppercase tracking-[0.3em] mb-4 blur-in">
          COLLECTION &apos;26
        </p>

        <h1 className="text-6xl md:text-8xl lg:text-9xl font-display italic leading-[0.9] tracking-tight text-text-primary mb-6 name-reveal">
          {fullName}
        </h1>

        <p className="text-base md:text-xl text-muted mb-6 blur-in">
          A{' '}
          <span className="inline-block min-w-[96px] align-baseline overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.span
                key={roleIndex}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="font-display italic text-text-primary text-xl md:text-2xl inline-block px-1"
              >
                {ROLES[roleIndex]}
              </motion.span>
            </AnimatePresence>
          </span>{' '}
          lives in {profile.location}.
        </p>

        <p className="text-sm md:text-base text-muted max-w-md mb-12 blur-in leading-relaxed">
          {profile.what_i_do}. Building scalable systems with Django, FastAPI,
          React.js &amp; ML.
        </p>

        <div className="inline-flex flex-wrap items-center justify-center gap-4 blur-in">
          <button
            type="button"
            onClick={scrollToWork}
            className="group relative rounded-full transition-all duration-300 hover:scale-105 cursor-pointer"
          >
            <span
              aria-hidden="true"
              className="absolute -inset-[2px] rounded-full accent-gradient animate-gradient-shift opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            />
            <span className="relative block rounded-full text-sm px-7 py-3.5 bg-text-primary text-bg group-hover:bg-bg group-hover:text-text-primary transition-colors duration-300 font-medium">
              See Works
            </span>
          </button>

          <button
            type="button"
            onClick={() => navigate('/creator')}
            className="group relative rounded-full transition-all duration-300 hover:scale-105 cursor-pointer"
          >
            <span
              aria-hidden="true"
              className="absolute -inset-[2px] rounded-full accent-gradient animate-gradient-shift opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            />
            <span className="relative block rounded-full text-sm px-6 py-3.5 border border-stroke bg-surface text-text-primary group-hover:border-transparent transition-colors duration-300 font-medium">
              Creator
            </span>
          </button>

          <button
            type="button"
            onClick={onReachOut}
            className="group relative rounded-full transition-all duration-300 hover:scale-105 cursor-pointer"
          >
            <span
              aria-hidden="true"
              className="absolute -inset-[2px] rounded-full accent-gradient animate-gradient-shift opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            />
            <span className="relative block rounded-full text-sm px-7 py-3.5 border-2 border-stroke bg-bg text-text-primary group-hover:border-transparent transition-colors duration-300 font-medium">
              Reach out...
            </span>
          </button>
        </div>
      </motion.div>

      <div
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 pointer-events-none"
        aria-hidden="true"
      >
        <span className="text-xs text-muted uppercase tracking-[0.2em]">
          SCROLL
        </span>
        <div className="w-px h-10 bg-stroke overflow-hidden relative">
          <div className="w-full h-1/2 accent-gradient animate-scroll-down" />
        </div>
      </div>
    </section>
  );
};
