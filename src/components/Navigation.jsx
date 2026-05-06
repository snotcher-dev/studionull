import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import clsx from 'clsx';
import MagneticLink from './MagneticLink';

const NOISE_SVG = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='300' height='300' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E`;

const navItems = ["Work", "Philosophy", "Studio", "Contact"];
const CUBIC_EASE = [0.76, 0, 0.24, 1];
const SCRAMBLE_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';

const ScrambleNavItem = ({ label, id, isActive, index }) => {
  const [displayText, setDisplayText] = useState(label);
  
  const scramble = () => {
    let counter = 0;
    const maxIterations = 8;
    const interval = setInterval(() => {
      setDisplayText(label.split('').map(() => 
        SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)]
      ).join(''));
      
      counter++;
      if (counter >= maxIterations) {
        clearInterval(interval);
        setDisplayText(label);
      }
    }, 40);
  };

  return (
    <motion.a 
      href={`#${id}`} 
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.1 + index * 0.05, ease: CUBIC_EASE }}
      onMouseEnter={scramble}
      className={clsx(
        "relative py-1 transition-colors duration-300 font-light text-[12px] tracking-[0.1em] uppercase cursor-expand flex flex-col items-center",
        isActive ? "text-[#111111]" : "text-[#808F85] hover:text-[#111111]"
      )}
    >
      <MagneticLink>
        {displayText}
      </MagneticLink>
      
      {isActive && (
        <motion.div 
          layoutId="nav-dot"
          className="absolute -bottom-1 w-[2px] h-[2px] bg-[#111111]"
          transition={{ type: "spring", stiffness: 500, damping: 40 }}
          style={{ borderRadius: 0 }}
        />
      )}
    </motion.a>
  );
};

export default function Navigation() {
  const [activeSection, setActiveSection] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const [time, setTime] = useState("");

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll);
    
    const updateTime = () => {
      const now = new Date();
      setTime(now.toLocaleTimeString('en-GB', {
        timeZone: 'Europe/Zurich',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
      }) + " — CET");
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    }, { rootMargin: '-40% 0px -60% 0px' });

    const sections = document.querySelectorAll('section[id]');
    sections.forEach(section => observer.observe(section));

    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearInterval(interval);
      sections.forEach(section => observer.unobserve(section));
    };
  }, []);

  return (
    <nav className={clsx(
      "fixed top-0 left-0 w-full h-[80px] z-50 overflow-hidden transition-all duration-500",
      scrolled ? "bg-[#FFFFFA]/95 backdrop-blur-md" : "bg-[#FFFFFA]"
    )}>
      <div
        aria-hidden="true"
        className="absolute inset-0 z-0 pointer-events-none select-none"
        style={{
          backgroundImage: `url("${NOISE_SVG}")`,
          backgroundRepeat: 'repeat',
          backgroundSize: '300px 300px',
          opacity: 0.025,
        }}
      />

      <div className="absolute left-0 top-0 h-full w-[2px] bg-[#808F85] opacity-60 z-30" />

      <div className="relative z-10 w-full h-full px-12 grid grid-cols-3 items-center">
        <div className="justify-self-start">
          <MagneticLink strength={0.15}>
            <motion.img 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: CUBIC_EASE }}
              src="/a-minimal-vector-wordmark-logo-featuring_RuSStGXhTw2LVVZgkdSbDA_rPaLUzf0SJC039-kN3-OnA_sd-Photoroom.png" 
              alt="Studio Null" 
              className="h-16 w-auto mix-blend-multiply"
            />
          </MagneticLink>
        </div>

        <div className="flex justify-center gap-10">
          {navItems.map((item, i) => (
            <ScrambleNavItem 
              key={item}
              label={item}
              id={item.toLowerCase()}
              isActive={activeSection === item.toLowerCase()}
              index={i}
            />
          ))}
        </div>

        <div className="justify-self-end">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="font-light text-[10px] text-[#808F85] tracking-[0.2em] uppercase font-mono"
          >
            {time}
          </motion.div>
        </div>
      </div>

      <motion.div 
        className={clsx(
          "absolute bottom-0 left-0 w-full h-[1px] bg-[#808F85] origin-left z-20 transition-opacity duration-500",
          scrolled ? "opacity-40" : "opacity-20"
        )}
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 1.2, delay: 0.3, ease: CUBIC_EASE }}
      />
    </nav>
  );
}
