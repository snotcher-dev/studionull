import React, { useRef, useEffect, useState } from 'react';

const stats = [
  { label: "YEARS", value: "32" },
  { label: "PROJECTS", value: "47" },
  { label: "COUNTRIES", value: "12" }
];

export default function MobilePhilosophy() {
  const statRowRef = useRef(null);
  const [isDrawVisible, setIsDrawVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsDrawVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    const currentRef = statRowRef.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, []);

  return (
    <section id="philosophy" className="bg-transparent py-20 px-8 flex flex-col">
      <div className="mb-8">
        <div className="relative pl-4 mb-6">
          <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-[#808F85] opacity-60" />
          <div className="font-normal text-[10px] text-[#808F85] tracking-[0.3em] uppercase">
            02 — PHILOSOPHY
          </div>
        </div>
        <div className="w-full h-[1px] bg-[#808F85] opacity-30" />
      </div>

      <div style={{ maxWidth: '88%' }}>
        <h3 className="font-light italic text-[#111111] leading-[1.3] mb-12" style={{ fontSize: 'clamp(22px, 5vw, 32px)' }}>
          <span>We do not decorate.</span><br />
          <span>We do not perform. </span>
          <span className="text-[#808F85]">"We resolve."</span>
        </h3>
      </div>

      <div className="flex flex-col gap-8 mb-16">
        <p className="text-[14px] font-light text-[#595959] leading-[1.85]">
          Architecture must be stripped of its pretenses. Structural honesty is not an aesthetic choice; it is a moral imperative. By removing the superfluous, we reveal the essential. Every beam, every plane, every void exists to serve a singular, uncompromising purpose.
        </p>
        <p className="text-[14px] font-light text-[#595959] leading-[1.85]">
          Across thirty years and four continents, this discipline has produced work that ages without apology. Not timeless in the nostalgic sense — timeless because it was never fashionable to begin with.
        </p>
      </div>

      <div className="w-full h-[1px] bg-[#808F85] opacity-20 mb-10" />
      <div ref={statRowRef} className="relative mt-16 pt-12">
        {/* Animated rule */}
        <div 
          className={`absolute top-0 left-0 w-full h-[1px] bg-[#808F85] opacity-20 origin-left transition-transform duration-[1000ms] ease-in-out ${isDrawVisible ? 'scale-x-100' : 'scale-x-0'}`}
        />

        <div className="flex flex-row gap-10">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col">
              <span className="font-tight font-black text-[#111111] text-[40px] leading-none">
                {stat.value}
              </span>
              <span className="font-light text-[9px] text-[#808F85] tracking-[0.25em] uppercase mt-2">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
