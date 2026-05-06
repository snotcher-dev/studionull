import React, { useRef, useEffect, useState } from 'react';

const projects = [
  { id: 1, title: "BRUTALIST VILLA", location: "ZÜRICH", year: "2024" },
  { id: 2, title: "CONCRETE MONOLITH", location: "LONDON", year: "2023" },
  { id: 3, title: "VOID PAVILION", location: "TOKYO", year: "2023" },
  { id: 4, title: "RAW HOUSING", location: "BERLIN", year: "2022" }
];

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

export default function MobileWork() {
  return (
    <section id="work" className="bg-[#111111] py-20 px-8">
      <MobileSection>
        <div className="font-normal text-[10px] text-[#808F85] tracking-[0.3em] uppercase mb-12">
          01 — SELECTED WORKS
        </div>
      </MobileSection>

      <div className="flex flex-col gap-12">
        {projects.map((project) => (
          <MobileSection key={project.id}>
            <div className="flex flex-col">
              <span className="font-tight font-black text-[#FFFFFA] text-[32px] tracking-tight uppercase leading-none mb-4">
                {project.title}
              </span>
              <div className="flex justify-between items-center w-full border-t border-[#FFFFFA] border-opacity-10 pt-4">
                <span className="text-[10px] text-[#808F85] tracking-[0.2em] uppercase">
                  {project.location}
                </span>
                <span className="text-[10px] text-[#808F85] tracking-[0.2em] uppercase font-mono">
                  {project.year}
                </span>
              </div>
            </div>
          </MobileSection>
        ))}
      </div>
    </section>
  );
}
