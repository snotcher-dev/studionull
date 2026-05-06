import React from 'react';
import MobileNav from './components/mobile/MobileNav';
import MobileHero from './components/mobile/MobileHero';
import MobilePhilosophy from './components/mobile/MobilePhilosophy';
import MobileWork from './components/mobile/MobileWork';
import MobileContact from './components/mobile/MobileContact';

export default function MobileLayout() {
  const fontStyles = `
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;900&family=Inter+Tight:wght@900&display=swap');
    
    html, body {
      margin: 0;
      padding: 0;
      width: 100%;
      overflow-x: hidden;
      font-family: 'Inter', sans-serif;
      background-color: #FFFFFA;
      -webkit-font-smoothing: antialiased;
    }
    
    .font-tight {
      font-family: 'Inter Tight', sans-serif;
    }
  `;

  return (
    <div className="bg-[#FFFFFA] min-h-screen text-[#595959] w-full overflow-x-hidden">
      <style>{fontStyles}</style>
      <MobileNav />
      <MobileHero />
      <MobilePhilosophy />
      <MobileWork />
      <MobileContact />
    </div>
  );
}
