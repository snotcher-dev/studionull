import React, { useState, useEffect } from 'react';

const NOISE_SVG = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='300' height='300' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E`;

export default function MobileHero() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(t);
  }, []);

  return (
    <section className="relative w-full h-screen bg-[#FFFFFA] pt-[60px] flex flex-col overflow-hidden">
      {/* Noise texture overlay */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-0 pointer-events-none select-none opacity-[0.025]"
        style={{ backgroundImage: `url("${NOISE_SVG}")`, backgroundRepeat: 'repeat', backgroundSize: '300px 300px' }}
      />

      {/* Element 1: Document header label */}
      <div className="absolute top-[68px] left-8 z-10 font-light text-[9px] tracking-[0.25em] uppercase text-[#808F85]">
        STUDIO NULL / EST. 1991
      </div>

      {/* Element 2: Left spine */}
      <div className="absolute left-0 top-[60px] bottom-0 w-[2px] bg-[#808F85] opacity-40 z-10" />

      {/* Element 3: NULL wordmark */}
      <div 
        className="absolute top-[42%] left-0 right-0 px-0 overflow-hidden z-10 select-none"
        style={{ 
          transform: 'translateY(-50%)',
          opacity: visible ? 1 : 0, 
          transition: 'opacity 0.8s ease-out' 
        }}
      >
        <h1 
          className="font-tight font-black text-[#111111] uppercase"
          style={{ 
            fontSize: '39vw',
            letterSpacing: '-0.03em',
            lineHeight: 0.85,
            whiteSpace: 'nowrap',
            display: 'block',
            width: '100%',
            textAlign: 'left',
            paddingLeft: '4vw',
            paddingRight: '4vw',
            boxSizing: 'border-box'
          }}
        >
          NULL
        </h1>
      </div>

      {/* Element 4: Thin rule + tagline block */}
      <div className="absolute bottom-[88px] left-8 right-8 z-10">
        <div className="w-8 h-[1px] bg-[#808F85] opacity-40 mb-4" />
        <p className="font-normal tracking-[0.1em] uppercase text-[#595959] text-[10px] leading-relaxed max-w-[280px]">
          Architecture begins where decoration ends.
        </p>
      </div>

      {/* Element 5: City line */}
      <div className="absolute bottom-[60px] left-8 z-10 font-light text-[9px] text-[#808F85] tracking-[0.18em] uppercase">
        ZURICH · LONDON · TOKYO
      </div>

      {/* Element 6: Registration mark */}
      <div className="absolute bottom-[52px] right-8 z-10 w-[16px] h-[16px]">
        <div className="absolute bottom-0 right-0 w-[16px] h-[1px] bg-[#808F85] opacity-50" />
        <div className="absolute bottom-0 right-0 w-[1px] h-[16px] bg-[#808F85] opacity-50" />
      </div>

      {/* Element 7: Bottom rule */}
      <div className="absolute bottom-0 left-0 w-full h-[1px] bg-[#808F85] opacity-20 z-10" />
    </section>
  );
}
