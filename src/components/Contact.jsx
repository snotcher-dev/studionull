import React, { useState, useCallback, useRef } from 'react';
import { motion } from 'framer-motion';

const NOISE_SVG = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='300' height='300' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E`;
const CUBIC_EASE = [0.76, 0, 0.24, 1];

const CityTitle = ({ name, delay = 0 }) => {
  const chars = name.split("");
  return (
    <div className="flex overflow-hidden">
      {chars.map((char, i) => (
        <motion.span
          key={i}
          initial={{ y: "100%", opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{
            duration: 0.8,
            delay: delay + i * 0.05,
            ease: CUBIC_EASE,
          }}
          className="inline-block"
        >
          {char}
        </motion.span>
      ))}
    </div>
  );
};

export default function Contact() {
  const containerRef = useRef(null);
  const [ghostOffset, setGhostOffset] = useState({ x: 0, y: 0 });

  const handleMouseMove = useCallback((e) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const cx = rect.width / 2;
    const cy = rect.height / 2;
    const dx = (e.clientX - rect.left - cx) / cx;
    const dy = (e.clientY - rect.top - cy) / cy;
    setGhostOffset({ x: dx * 5, y: dy * 4 });
  }, []);

  return (
    <section 
      ref={containerRef}
      onMouseMove={handleMouseMove}
      id="contact" 
      className="relative w-full bg-[#111111] pt-40 flex flex-col overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 z-0 pointer-events-none select-none"
        style={{
          backgroundImage: `url("${NOISE_SVG}")`,
          backgroundRepeat: 'repeat',
          backgroundSize: '300px 300px',
          opacity: 0.04,
        }}
      />

      <div className="absolute top-12 right-12 font-tight font-black text-[#FFFFFA] opacity-[0.04] tracking-[-0.05em] leading-none pointer-events-none select-none z-0"
        style={{ 
          fontSize: 'clamp(150px, 20vw, 320px)',
          transform: `translate(${ghostOffset.x}%, ${ghostOffset.y}%)`,
          transition: 'transform 0.2s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
          willChange: 'transform'
        }}>
        05
      </div>


      <div className="w-full px-12 mb-32 relative z-10">
        <h2 
          className="font-tight font-black text-[#FFFFFA] tracking-[-0.05em] uppercase leading-none -ml-3" 
          style={{ fontSize: 'clamp(80px, 16vw, 240px)' }}
        >
          <CityTitle name="ZÜRICH" />
        </h2>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-10 font-light text-[16px] text-[#808F85] leading-[2.2] max-w-[400px]"
        >
          <p className="border-b border-[#FFFFFA] border-opacity-10 pb-4 mb-4 text-[#FFFFFA]">Seestrasse 47, 8002 Zürich, Switzerland</p>
          <p className="hover:text-[#FFFFFA] transition-colors cursor-pointer text-[#808F85]">hello@studionull.com</p>
          <p>+41 44 000 00 00</p>
        </motion.div>
      </div>

      <div className="w-full px-12 grid grid-cols-12 gap-8 mb-40 relative z-10">
        <div className="col-span-4 col-start-3 group transition-opacity duration-500 opacity-40 hover:opacity-100 cursor-default">
          <h3 
            className="font-tight font-black text-[#FFFFFA] uppercase tracking-tight mb-6" 
            style={{ fontSize: 'clamp(40px, 6vw, 96px)' }}
          >
            <CityTitle name="LONDON" delay={0.2} />
          </h3>
          <motion.div 
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.6 }}
            className="w-12 h-px bg-[#808F85] opacity-40 mb-6 origin-left"
          />
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="font-light text-[13px] text-[#808F85] tracking-[0.1em]"
          >
            SOHO / EC1V 4AD
          </motion.p>
        </div>
        
        <div className="col-span-4 col-start-8 group transition-opacity duration-500 opacity-40 hover:opacity-100 cursor-default">
          <h3 
            className="font-tight font-black text-[#FFFFFA] uppercase tracking-tight mb-6" 
            style={{ fontSize: 'clamp(40px, 6vw, 96px)' }}
          >
            <CityTitle name="TOKYO" delay={0.4} />
          </h3>
          <motion.div 
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.8 }}
            className="w-12 h-px bg-[#808F85] opacity-40 mb-6 origin-left"
          />
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.0 }}
            className="font-light text-[13px] text-[#808F85] tracking-[0.1em]"
          >
            SHINJUKU / 160-0022
          </motion.p>
        </div>
      </div>

      <div className="w-full bg-[#0a0a0a] px-12 mt-auto relative z-10">
        <div className="w-full border-t border-[#FFFFFA] border-opacity-10 pt-10 pb-8 flex flex-row justify-between items-center">
          <div className="flex flex-col gap-2">
            <p className="font-light text-[11px] text-[#808F85] tracking-[0.2em] uppercase">
              © Studio Null 2026 — ALL RIGHTS RESERVED
            </p>
            <p className="font-light text-[11px] text-[#808F85] tracking-[0.2em] uppercase opacity-60">
              BUILT ON DISCIPLINE & RAW MATERIAL
            </p>
          </div>
          
          <div className="flex gap-12">
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="font-light text-[11px] text-[#808F85] tracking-[0.3em] uppercase hover:text-[#FFFFFA] transition-colors">IG</a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="font-light text-[11px] text-[#808F85] tracking-[0.3em] uppercase hover:text-[#FFFFFA] transition-colors">LI</a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="font-light text-[11px] text-[#808F85] tracking-[0.3em] uppercase hover:text-[#FFFFFA] transition-colors">TW</a>
          </div>

          <p className="font-light italic text-[13px] text-[#808F85]">
            Structure is the message.
          </p>
        </div>
      </div>

      <div className="absolute right-8 top-0 bottom-0 w-px bg-[#FFFFFA] opacity-5" />
    </section>
  );
}
