import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Link, useLocation, useNavigate } from 'react-router-dom';

const NAV_LINKS = [
  { label: 'Home', path: '/' },
  { label: 'Projects', path: '/projects' },
  { label: 'Work', path: '/work' },
  { label: 'Experience', path: '/experience' },
  { label: 'Creator', path: '/creator' },
  { label: 'Resume', path: '/resume' },
];

export function Navbar({ onOpenSayHi }) {
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 100);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (e, path) => {
    if (path === '/' && location.pathname === '/') {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-4 md:pt-6 px-3 sm:px-4 pointer-events-none">
      <nav
        aria-label="Primary Navigation"
        className={`pointer-events-auto inline-flex items-center max-w-[calc(100vw-1.5rem)] overflow-x-auto rounded-full backdrop-blur-md border border-white/10 bg-surface px-2 py-2 transition-shadow duration-300 ${
          scrolled ? 'shadow-md shadow-black/10' : ''
        }`}
      >
        <button
          type="button"
          onClick={() => {
            if (location.pathname !== '/') {
              navigate('/');
            } else {
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }
          }}
          aria-label="Praful Sonwane Home"
          className="group relative w-9 h-9 rounded-full p-[1.5px] accent-gradient hover:accent-gradient-reverse transition-transform duration-300 hover:scale-110 shrink-0"
        >
          <span className="w-full h-full rounded-full bg-bg flex items-center justify-center">
            <span className="font-display italic text-[13px] text-text-primary leading-none">
              PS
            </span>
          </span>
        </button>

        <div className="hidden sm:block w-px h-5 bg-stroke mx-1 shrink-0" aria-hidden="true" />

        <div className="flex items-center gap-0.5 sm:gap-1 shrink-0 relative">
          {NAV_LINKS.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.label}
                to={item.path}
                onClick={(e) => handleLinkClick(e, item.path)}
                className={`relative text-xs sm:text-sm rounded-full px-2.5 sm:px-3.5 py-1.5 sm:py-2 transition-colors whitespace-nowrap ${
                  isActive
                    ? 'text-text-primary'
                    : 'text-muted hover:text-text-primary hover:bg-stroke/40'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="navbar-active-pill"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-stroke/60 -z-10"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </Link>
            );
          })}
        </div>

        <div className="w-px h-5 bg-stroke mx-1 shrink-0" aria-hidden="true" />

        <button
          type="button"
          onClick={onOpenSayHi}
          className="relative group rounded-full text-xs sm:text-sm cursor-pointer shrink-0"
        >
          <span
            aria-hidden="true"
            className="absolute -inset-[2px] rounded-full accent-gradient animate-gradient-shift opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          />
          <span className="relative flex items-center gap-1.5 bg-surface rounded-full backdrop-blur-md px-3 sm:px-4 py-1.5 sm:py-2 text-text-primary whitespace-nowrap">
            <span>Say hi</span>
            <span aria-hidden="true">↗</span>
          </span>
        </button>
      </nav>
    </header>
  );
}
