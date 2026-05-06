import React, { useRef, useState, useCallback } from 'react';
import { motion, useScroll, useTransform, useAnimation } from 'framer-motion';
import WireframeObject from './WireframeObject';

const NOISE_SVG = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='300' height='300' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E`;
const CUBIC_EASE = [0.76, 0, 0.24, 1];

const words = [
  "WE", "DO", "NOT", "DECORATE.",
  "WE", "DO", "NOT", "PERFORM.",
  "WE", "RESOLVE."
];

const Word = ({ word, index, progress, highlight = false }) => {
  const opacity = useTransform(
    progress,
    [index - 0.4, index - 0.1, index],
    [0.06, 0.85, 1]
  );

  const y = useTransform(
    progress,
    [index - 0.4, index],
    [10, 0]
  );

  const finalColor = highlight ? '#7C5E47' : '#111111'

  const color = useTransform(
    progress,
    [index - 0.2, index],
    ["#808F85", finalColor]
  );

  return (
    <motion.span
      style={{ opacity, color, y }}
      className="inline-block mr-[0.25em]"
    >
      {word}
    </motion.span>
  );
};

export default function Manifesto() {
  const containerRef = useRef(null);
  const [ghostOffset, setGhostOffset] = useState({ x: 0, y: 0 });
  const spineControls = useAnimation();
  const tickControls = useAnimation();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 80%', 'start 20%']
  });

  const activeWordIndex = useTransform(scrollYProgress, [0, 1], [0, words.length]);
  const taglineOpacity = useTransform(scrollYProgress, [0.7, 0.85], [0, 1]);

  const startSequence = useCallback(async () => {
    await spineControls.start({
      scaleY: 1,
      transition: { duration: 1.4, ease: CUBIC_EASE }
    });
    await tickControls.start({
      scaleX: 1,
      opacity: 0.6,
      transition: { duration: 0.3, ease: CUBIC_EASE }
    });
  }, [spineControls, tickControls]);

  const handleMouseMove = useCallback((e) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const cx = rect.width / 2;
    const cy = rect.height / 2;
    const dx = (e.clientX - rect.left - cx) / cx;
    const dy = (e.clientY - rect.top - cy) / cy;
    setGhostOffset({ x: dx * -7, y: dy * -6 });
  }, []);

  return (
    <section
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="relative w-full h-screen bg-[#FFFFFA] overflow-hidden flex flex-col items-center justify-center px-12"
    >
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

      <div
        className="absolute top-0 left-0 pointer-events-none select-none z-0 font-tight font-black text-[#808F85] opacity-[0.04] tracking-[-0.05em] leading-none"
        style={{
          fontSize: 'clamp(200px, 30vw, 520px)',
          transform: `translate(${ghostOffset.x}%, ${ghostOffset.y}%)`,
          transition: 'transform 0.2s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
          willChange: 'transform'
        }}
      >
        04
      </div>

      <motion.div
        className="absolute right-8 top-0 bottom-0 w-[2px] bg-[#808F85] opacity-60 z-10 origin-top"
        initial={{ scaleY: 0 }}
        whileInView={spineControls}
        viewport={{ once: true, amount: 0.3 }}
        onViewportEnter={startSequence}
      />

      <motion.div
        className="absolute z-10 bg-[#808F85]"
        style={{
          right: 'calc(2rem + 2px)',
          top: '40%',
          height: '2px',
          width: '16px',
          transformOrigin: 'right center',
          marginTop: '-1px',
        }}
        initial={{ scaleX: 0, opacity: 0 }}
        animate={tickControls}
      />

      <div className="absolute top-12 left-12 w-[calc(100%-96px)] z-10">
        <div className="flex flex-col gap-4">
          <motion.div
            initial={{ opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: CUBIC_EASE }}
            className="font-light text-[11px] text-[#808F85] tracking-[0.3em] uppercase"
          >
            04 — MANIFESTO
          </motion.div>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            transition={{ duration: 1.2, delay: 0.2, ease: CUBIC_EASE }}
            className="w-full h-px bg-[#808F85] opacity-20 origin-left"
          />
        </div>
      </div>

      <div className="max-w-[1400px] flex flex-col items-center text-center relative z-10">
        <h2
          className="font-tight font-black uppercase tracking-[-0.04em] leading-[0.92] text-[#111111]"
          style={{ fontSize: 'clamp(40px, 7.5vw, 110px)' }}
        >
          <div className="block mb-2 overflow-hidden">
            {words.slice(0, 4).map((word, i) => (
              <Word key={i} word={word} index={i} progress={activeWordIndex} />
            ))}
          </div>
          <div className="block mb-2 overflow-hidden">
            {words.slice(4, 8).map((word, i) => (
              <Word key={i + 4} word={word} index={i + 4} progress={activeWordIndex} />
            ))}
          </div>
          <div className="block overflow-hidden">
            {words.slice(8, 10).map((word, i) => (
              <Word key={i + 8} word={word} index={i + 8} progress={activeWordIndex} highlight={i + 8 === 9} />
            ))}
          </div>
        </h2>

        <motion.div
          style={{ opacity: taglineOpacity }}
          className="mt-16"
        >
          <div className="font-light text-[10px] text-[#808F85] tracking-[0.4em] uppercase">
            ARCHITECTURE IS THE WILL OF AN EPOCH TRANSLATED INTO SPACE.
          </div>
          <div className="font-light text-[10px] text-[#808F85] tracking-[0.25em] uppercase mt-4">
            STUDIO NULL — ZÜRICH
          </div>
        </motion.div>
      </div>

      <div
        className="absolute left-8 bottom-12 font-light text-[9px] text-[#808F85] tracking-[0.4em] uppercase"
        style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
      >
        CORE PRINCIPLES — REV. 2.0
      </div>

      <div className="absolute bottom-[-20px] right-[-60px] w-[850px] h-[850px] opacity-90 z-0">
        <WireframeObject />
      </div>

    </section>
  );
}
