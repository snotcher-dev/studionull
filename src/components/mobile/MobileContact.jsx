import React, { useRef, useEffect, useState } from 'react';

const MobileSection = ({ children, className = "" }) => {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );
    const currentRef = ref.current;
    if (currentRef) observer.observe(currentRef);
    return () => {
      if (currentRef) observer.unobserve(currentRef);
    };
  }, []);

  return (
    <div 
      ref={ref} 
      className={`transition-all duration-[600ms] ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-[20px]'} ${className}`}
    >
      {children}
    </div>
  );
};

export default function MobileContact() {
  return (
    <section id="contact" className="bg-[#111111] py-24 px-8 flex flex-col">
      <MobileSection>
        <h2 
          className="font-tight font-black text-[#FFFFFA] tracking-[-0.05em] uppercase leading-none mb-12" 
          style={{ fontSize: 'clamp(64px, 15vw, 96px)' }}
        >
          CONTACT
        </h2>
      </MobileSection>

      <MobileSection>
        <div className="flex flex-col gap-8 mb-20 text-[#808F85] font-light text-[14px] leading-relaxed">
          <div className="pb-4 border-b border-[#FFFFFA] border-opacity-10">
            <p className="text-[#FFFFFA] mb-2 uppercase tracking-wider">ZÜRICH</p>
            <p>Seestrasse 47, 8002 Zürich</p>
          </div>
          <div className="pb-4 border-b border-[#FFFFFA] border-opacity-10">
            <p className="text-[#FFFFFA] mb-2 uppercase tracking-wider">LONDON</p>
            <p>Soho / EC1V 4AD</p>
          </div>
          <div className="pb-4 border-b border-[#FFFFFA] border-opacity-10">
            <p className="text-[#FFFFFA] mb-2 uppercase tracking-wider">TOKYO</p>
            <p>Shinjuku / 160-0022</p>
          </div>
        </div>
      </MobileSection>

      <MobileSection>
        <div className="flex flex-col gap-2 mb-12">
          <p className="text-[#FFFFFA] text-[16px] mb-1 tracking-tight">hello@studionull.com</p>
          <p className="text-[#808F85] text-[14px]">+41 44 000 00 00</p>
        </div>
      </MobileSection>

      <div className="mt-auto pt-12 border-t border-[#FFFFFA] border-opacity-10">
        <div className="flex flex-col gap-2">
          <p className="font-light text-[10px] text-[#808F85] tracking-[0.2em] uppercase">
            © Studio Null 2026
          </p>
          <p className="font-light text-[10px] text-[#808F85] tracking-[0.2em] uppercase opacity-60">
            Built on discipline & raw material
          </p>
        </div>
      </div>
    </section>
  );
}
