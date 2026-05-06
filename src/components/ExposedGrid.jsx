import React, { useRef, useState, useCallback } from 'react';
import { motion } from 'framer-motion';

const NOISE_SVG = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='300' height='300' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E`;
const CUBIC_EASE = [0.76, 0, 0.24, 1];

const timeline = [
  { year: "1991", event: "Studio founded" },
  { year: "1998", event: "Zurich civic hall" },
  { year: "2004", event: "Tokyo residency" },
  { year: "2011", event: "First Pritzker nomination" },
  { year: "2019", event: "London expansion" },
  { year: "2024", event: "Studio Null Oslo" },
];

export default function ExposedGrid() {
  const containerRef = useRef(null);
  const [ghostOffset, setGhostOffset] = useState({ x: 0, y: 0 });

  const handleMouseMove = useCallback((e) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const cx = rect.width / 2;
    const cy = rect.height / 2;
    const dx = (e.clientX - rect.left - cx) / cx;
    const dy = (e.clientY - rect.top - cy) / cy;
    setGhostOffset({ x: dx * 6, y: dy * 5 });
  }, []);

  return (
    <section 
      ref={containerRef}
      onMouseMove={handleMouseMove}
      id="studio" 
      className="relative w-full bg-[#FFFFFA] py-48 overflow-hidden"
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
        className="absolute top-1/2 left-0 w-full text-center pointer-events-none select-none z-0 font-tight font-black text-[#808F85] opacity-[0.05] tracking-[-0.05em] leading-none"
        style={{ 
          fontSize: 'clamp(180px, 20vw, 420px)',
          transform: `translate(${ghostOffset.x}%, ${ghostOffset.y}%) translateY(-50%)`,
          transition: 'transform 0.2s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
          willChange: 'transform'
        }}
      >
        TIMELINE
      </div>

      <div className="absolute inset-0 pointer-events-none grid grid-cols-12 gap-0 w-full px-12 z-0">
        {Array.from({ length: 12 }).map((_, i) => (
          <motion.div 
            key={i} 
            className="col-span-1 border-l border-[#808F85] border-opacity-[0.08] h-full relative origin-top"
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 1.5, delay: i * 0.05, ease: CUBIC_EASE }}
          >
             {i === 11 && (
               <motion.div 
                 className="absolute right-0 top-0 bottom-0 border-r border-[#808F85] border-opacity-[0.08] h-full origin-top" 
                 initial={{ scaleY: 0 }}
                 whileInView={{ scaleY: 1 }}
                 viewport={{ once: true }}
                 transition={{ duration: 1.5, delay: 12 * 0.05, ease: CUBIC_EASE }}
               />
             )}
          </motion.div>
        ))}
      </div>

      <div className="relative z-10 w-full px-12">
        <div className="mb-24 flex flex-col items-start">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: CUBIC_EASE }}
            className="font-normal text-[11px] text-[#808F85] tracking-[0.3em] uppercase"
          >
            03 — STUDIO CHRONOLOGY
          </motion.div>
          <motion.div 
            className="h-px w-32 bg-[#808F85] opacity-30 mt-6 origin-left"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, delay: 0.2, ease: CUBIC_EASE }}
          />
        </div>

        <div className="grid grid-cols-3 lg:grid-cols-6 gap-x-8 gap-y-16">
          {timeline.map((item, idx) => (
            <motion.div 
              key={idx}
              className="flex flex-col relative group"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.9, delay: 0.1 + idx * 0.08, ease: CUBIC_EASE }}
            >
              <motion.div 
                className="w-full h-px bg-[#808F85] opacity-20 mb-6 origin-left"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.3 + idx * 0.08, ease: CUBIC_EASE }}
              />
              
              <h4 
                className="font-tight font-black text-[#111111] tracking-[-0.04em] transition-colors duration-300 group-hover:text-[#808F85]" 
                style={{ fontSize: 'clamp(32px, 5vw, 64px)' }}
              >
                {item.year}
              </h4>
              <p className="font-light text-[13px] text-[#595959] leading-[1.7] mt-4 tracking-[0.02em]">
                {item.event}
              </p>

              <motion.div 
                className="absolute -left-4 top-[56px] w-2 h-[1px] bg-[#808F85] opacity-0 group-hover:opacity-40 transition-opacity"
              />
            </motion.div>
          ))}
        </div>

        <div className="mt-32 flex justify-end">
          <motion.div 
            className="flex items-center gap-6"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 1 }}
          >
            <div className="w-16 h-[2px] bg-[#808F85] opacity-20" />
            <span className="font-light text-[10px] text-[#808F85] tracking-[0.4em] uppercase">
              REDUCING TO ESSENCE
            </span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
