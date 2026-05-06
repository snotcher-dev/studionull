import React, { useState, useRef, useCallback, useEffect } from 'react';
import { motion, useAnimation } from 'framer-motion';
import WireframeHero from './WireframeHero';

const NOISE_SVG = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='300' height='300' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E`;

const NULL_CHARS = ['N', 'U', 'L', 'L'];
const CUBIC_EASE = [0.76, 0, 0.24, 1];

const HeroLayer = React.memo(({ isDark, ghostOffset, spineControls, tickControls, time }) => {
  const theme = {
    bg: isDark ? 'bg-[#111111]' : 'bg-[#FFFFFA]',
    text: isDark ? 'text-[#FFFFFA]' : 'text-[#111111]',
    tagline: isDark ? 'text-[#808F85]' : 'text-[#595959]',
    location: isDark ? 'text-[#808F85]' : 'text-[#808F85]',
    ghost: isDark ? 'text-[#FFFFFA]' : 'text-[#111111]',
    ghostOpacity: isDark ? 'opacity-[0.05]' : 'opacity-[0.07]',
    spine: isDark ? 'bg-[#FFFFFA]' : 'bg-[#808F85]',
    spineOpacity: isDark ? 'opacity-30' : 'opacity-60',
    rightSpineOpacity: isDark ? 'opacity-30' : 'opacity-30',
    tick: isDark ? 'bg-[#FFFFFA]' : 'bg-[#808F85]',
    wipe: isDark ? 'bg-[#111111]' : 'bg-[#FFFFFA]',
    clock: isDark ? 'text-[#FFFFFA]' : 'text-[#808F85]',
    modelFilter: isDark ? 'invert(1) brightness(0.8)' : 'none'
  };

  return (
    <div className={`absolute inset-0 w-full h-full ${theme.bg} overflow-hidden pointer-events-none`}>
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none select-none z-0"
        style={{
          backgroundImage: `url("${NOISE_SVG}")`,
          backgroundRepeat: 'repeat',
          backgroundSize: '300px 300px',
          opacity: 0.025,
        }}
      />

      <div
        className={`absolute top-0 right-0 pointer-events-none select-none z-0 font-tight font-black ${theme.ghost} ${theme.ghostOpacity} tracking-[-0.05em] leading-none`}
        style={{
          fontSize: 'clamp(200px, 28vw, 480px)',
          transform: `translate(${ghostOffset.x}%, ${ghostOffset.y}%)`,
          transition: 'transform 0.15s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
          willChange: 'transform',
        }}
      >
        001
      </div>

      <motion.div
        className="absolute right-8 pointer-events-none select-none z-10 flex flex-col items-center gap-3"
        style={{ top: '48%' }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.2, ease: 'easeOut' }}
      >
        <div
          className={`font-light ${theme.clock} tracking-[0.2em]`}
          style={{
            fontSize: '10px',
            writingMode: 'vertical-rl',
            transform: 'rotate(180deg)',
            fontVariantNumeric: 'tabular-nums',
            letterSpacing: '0.15em',
          }}
        >
          {time}
        </div>
        <div className={`w-px h-8 ${theme.clock} opacity-30`} style={{ backgroundColor: isDark ? '#FFFFFA' : '#808F85' }} />
        <div
          className={`font-light ${theme.clock} tracking-[0.2em]`}
          style={{
            fontSize: '9px',
            writingMode: 'vertical-rl',
            transform: 'rotate(180deg)',
            letterSpacing: '0.25em',
          }}
        >
          ZÜRICH / CET
        </div>
      </motion.div>

      <motion.div
        className={`absolute left-8 top-[80px] bottom-0 w-[2px] ${theme.spine} ${theme.spineOpacity} z-10 origin-top`}
        initial={{ scaleY: 0 }}
        animate={spineControls}
      />
      <motion.div
        className={`absolute right-8 top-[80px] bottom-0 w-[2px] ${theme.spine} ${theme.rightSpineOpacity} z-10 origin-top`}
        initial={{ scaleY: 0 }}
        animate={{ scaleY: 1 }}
        transition={{ duration: 1.2, delay: 0.3, ease: CUBIC_EASE }}
      />

      <motion.div
        className={`absolute z-10 ${theme.tick}`}
        style={{
          left: 'calc(2rem + 2px)',
          top: '50%',
          height: '2px',
          width: '12px',
          transformOrigin: 'left center',
          marginTop: '-1px',
        }}
        initial={{ scaleX: 0, opacity: 0 }}
        animate={tickControls}
      />

      <div className="w-full pl-24 h-full flex flex-col justify-end pb-16 relative z-10">
        <div className="-ml-2 flex items-baseline">
          {NULL_CHARS.map((char, i) => (
            <div
              key={i}
              className="relative overflow-hidden"
              style={{ height: 'clamp(220px, 36vw, 540px)' }}
            >
              <motion.div
                className={`absolute inset-0 ${theme.wipe} z-20`}
                initial={{ y: '0%' }}
                animate={{ y: '-100%' }}
                transition={{
                  duration: 0.65,
                  delay: 0.3 + i * 0.1,
                  ease: CUBIC_EASE,
                }}
              />
              <motion.span
                className={`font-tight font-black ${theme.text} uppercase tracking-[-0.05em] leading-[0.8] inline-block relative z-10`}
                style={{ fontSize: 'clamp(220px, 36vw, 540px)' }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{
                  duration: 0.01,
                  delay: 0.3 + i * 0.1,
                }}
              >
                {char}
              </motion.span>
            </div>
          ))}
        </div>

        <motion.div
          className="mt-8 pr-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5, ease: 'easeOut' }}
        >
          <p
            className={`font-normal tracking-[0.12em] uppercase ${theme.tagline} leading-relaxed`}
            style={{ fontSize: '13px' }}
          >
            Architecture begins where decoration ends.
          </p>
        </motion.div>

        <motion.div
          className="mt-6 mb-12 pr-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.7, ease: 'easeOut' }}
        >
          <div className={`w-[40px] h-[1px] ${theme.spine} opacity-40 mb-3`} />
          <p className={`font-light text-[13px] ${theme.location} tracking-[0.15em] uppercase`}>
            ZURICH · LONDON · TOKYO — EST. 1991
          </p>
        </motion.div>
      </div>

      <motion.div
        className={`absolute bottom-0 left-0 w-full h-[2px] ${theme.spine} origin-left z-20`}
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 1.4, ease: CUBIC_EASE }}
      />

      <div className="absolute bottom-10 right-12 flex flex-col items-center z-20">
        <motion.span
          className={`${theme.spine} tracking-[0.3em] mb-3 select-none`}
          style={{
            writingMode: 'vertical-rl',
            fontSize: '13px',
            fontWeight: 300,
            color: isDark ? '#FFFFFA' : '#808F85'
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.0, ease: 'easeOut' }}
          aria-label="Scroll down"
        >
          ↓
        </motion.span>
        <motion.div
          className={`w-px ${theme.spine} origin-top`}
          style={{ height: '28px', backgroundColor: isDark ? '#FFFFFA' : '#808F85' }}
          animate={{
            scaleY: [0, 1, 1, 1],
            opacity: [1, 1, 0.8, 0],
          }}
          transition={{
            duration: 1.6,
            repeat: Infinity,
            ease: 'easeInOut',
            times: [0, 0.45, 0.75, 1],
          }}
        />
      </div>

      <div 
        className="absolute bottom-[40px] right-[-60px] w-[700px] h-[700px] opacity-90 z-0 pointer-events-none"
        style={{ filter: theme.modelFilter }}
      >
        <WireframeHero />
      </div>
    </div>
  );
});

export default function Hero() {
  const sectionRef = useRef(null);
  const [ghostOffset, setGhostOffset] = useState({ x: 0, y: 0 });
  const spineControls = useAnimation();
  const tickControls = useAnimation();
  const [time, setTime] = useState('');
  
  const [cursorX, setCursorX] = useState(null);
  const [isHovering, setIsHovering] = useState(false);
  const mouseX = useRef(null);
  const rafId = useRef(null);

  useEffect(() => {
    const update = () => {
      const now = new Date();
      const zurichTime = now.toLocaleTimeString('en-GB', {
        timeZone: 'Europe/Zurich',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
      });
      setTime(zurichTime);
    }
    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    async function runSequence() {
      await spineControls.start({
        scaleY: 1,
        transition: { duration: 1.2, ease: CUBIC_EASE },
      });
      await tickControls.start({
        scaleX: 1,
        opacity: 0.6,
        transition: { duration: 0.28, ease: CUBIC_EASE },
      });
    }
    runSequence();
  }, [spineControls, tickControls]);

  const handleMouseMove = useCallback((e) => {
    setIsHovering(true);
    const rect = sectionRef.current?.getBoundingClientRect();
    if (!rect) return;
    
    const cx = rect.width / 2;
    const cy = rect.height / 2;
    const dx = (e.clientX - rect.left - cx) / cx;
    const dy = (e.clientY - rect.top - cy) / cy;
    setGhostOffset({ x: dx * 6, y: dy * 5 });

    mouseX.current = e.clientX - rect.left;
    if (!rafId.current) {
      rafId.current = requestAnimationFrame(() => {
        setCursorX(mouseX.current);
        rafId.current = null;
      });
    }
  }, []);

  const handleMouseLeave = useCallback(() => {
    setIsHovering(false);
    setCursorX(null);
    if (rafId.current) {
      cancelAnimationFrame(rafId.current);
      rafId.current = null;
    }
  }, []);

  return (
    <section
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full h-screen bg-[#FFFFFA] overflow-hidden"
    >
      <HeroLayer isDark={false} ghostOffset={ghostOffset} spineControls={spineControls} tickControls={tickControls} time={time} />

      <div 
        className="absolute inset-0 w-full h-full z-20 pointer-events-none"
        style={{ 
          clipPath: cursorX !== null ? `inset(0 0 0 ${cursorX}px)` : 'inset(0 0 0 100%)',
          transition: isHovering ? 'none' : 'clip-path 0.6s cubic-bezier(0.76, 0, 0.24, 1)',
          willChange: 'clip-path'
        }}
      >
        <HeroLayer isDark={true} ghostOffset={ghostOffset} spineControls={spineControls} tickControls={tickControls} time={time} />
      </div>

      <div 
        className="absolute top-0 bottom-0 w-px bg-[#808F85] opacity-40 z-30 pointer-events-none"
        style={{ 
          left: cursorX ?? '100%',
          transition: isHovering ? 'none' : 'left 0.6s cubic-bezier(0.76, 0, 0.24, 1)'
        }}
      />
    </section>
  );
}
