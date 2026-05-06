import React, { useState } from 'react';

const navItems = [
  { label: "WORK", id: "work" },
  { label: "PHILOSOPHY", id: "philosophy" },
  { label: "STUDIO", id: "studio" },
  { label: "CONTACT", id: "contact" }
];

export default function MobileNav() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  const scrollToSection = (id) => {
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <nav className="fixed top-0 left-0 w-full h-[60px] bg-[#FFFFFA] z-50 flex items-center px-6 border-b border-[#808F85] border-opacity-20">
        {/* Left accent bar */}
        <div className="absolute left-0 top-0 h-full w-[2px] bg-[#808F85] opacity-60" />
        
        <div className="w-full flex justify-between items-center">
          {/* Logo */}
          <div className="h-10 flex items-center">
            <img 
              src="/a-minimal-vector-wordmark-logo-featuring_RuSStGXhTw2LVVZgkdSbDA_rPaLUzf0SJC039-kN3-OnA_sd-Photoroom.png" 
              alt="Studio Null" 
              className="h-10 w-auto mix-blend-multiply"
            />
          </div>

          {/* Hamburger Menu */}
          <button 
            onClick={toggleMenu}
            className="flex flex-col justify-between w-[20px] h-[12px] bg-transparent border-none outline-none p-0 cursor-pointer"
            aria-label="Toggle Menu"
          >
            <div className="w-full h-[1px] bg-[#111111]" />
            <div className="w-full h-[1px] bg-[#111111]" />
            <div className="w-full h-[1px] bg-[#111111]" />
          </button>
        </div>
      </nav>

      {/* Menu Overlay */}
      <div 
        className={`fixed inset-0 bg-[#111111] z-[60] transition-opacity duration-300 flex flex-col items-center justify-center ${isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
      >
        {/* Close Button */}
        <button 
          onClick={toggleMenu}
          className="absolute top-6 right-6 text-[#FFFFFA] text-[24px] bg-transparent border-none outline-none p-2 cursor-pointer"
          aria-label="Close Menu"
        >
          ✕
        </button>

        {/* Nav Items */}
        <div className="flex flex-col items-center w-full px-12">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className="w-full py-6 border-b border-[#FFFFFA] border-opacity-10 text-[#FFFFFA] font-tight font-black text-[40px] tracking-[-0.03em] uppercase bg-transparent outline-none text-center"
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>
    </>
  );
}
