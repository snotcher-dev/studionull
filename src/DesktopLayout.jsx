import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Lenis from 'lenis';

import CustomCursor from './components/CustomCursor';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import PhilosophyWorksTransition from './components/PhilosophyWorksTransition';
import ExposedGrid from './components/ExposedGrid';
import Manifesto from './components/Manifesto';
import Contact from './components/Contact';

export default function DesktopLayout() {
  const stackRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: stackRef,
    offset: ["start start", "end start"]
  });

  // ── Lenis Smooth Scroll ──────────────────────────────────────────────────
  React.useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      smoothWheel: true,
      // On mobile, native scroll is usually preferred unless smoothTouch is on.
      // We'll keep default touch behavior for better mobile performance.
    })

    let rafId;
    function raf(time) {
      lenis.raf(time)
      rafId = requestAnimationFrame(raf)
    }

    rafId = requestAnimationFrame(raf)

    return () => {
      lenis.destroy()
      cancelAnimationFrame(rafId)
    }
  }, [])

  // Since stackRef now contains the 600vh wrapper, its total height is roughly 760vh.
  // The hero transition should happen during the first ~120vh of scroll.
  // 120 / 760 is ~0.16.
  const heroScale = useTransform(scrollYProgress, [0, 0.16], [1, 0.92]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.16], [1, 0.6]);
  const philosophyY = useTransform(scrollYProgress, [0, 0.16], [100, 0]);

  const fontStyles = `
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;900&family=Inter+Tight:wght@900&display=swap');
    
    html {
      scroll-behavior: smooth;
      cursor: none;
    }

    body {
      margin: 0;
      font-family: 'Inter', sans-serif;
      -webkit-font-smoothing: antialiased;
      background-color: #FFFFFA;
    }
    
    .font-tight {
      font-family: 'Inter Tight', sans-serif;
    }

    a, button, input, select, textarea {
      cursor: none !important;
    }
  `;

  return (
    <div className="bg-[#FFFFFA] min-h-screen text-[#595959] overflow-x-clip">
      <style>{fontStyles}</style>

      {/* Global Datum Line */}
      <div
        aria-hidden="true"
        className="fixed top-[72px] left-0 w-full h-px bg-[#808F85] opacity-10 z-50 pointer-events-none"
      />

      <CustomCursor />
      <Navigation />

      {/* Hero -> PhilosophyWorks Stack */}
      <div ref={stackRef} className="relative w-full">
        {/* Sticky Hero Wrapper */}
        <motion.div
          className="sticky top-0 w-full h-screen z-[1]"
          style={{ scale: heroScale, opacity: heroOpacity }}
        >
          <Hero />
        </motion.div>

        {/* Sliding Wrapper that contains Philosophy and Selected Works */}
        <motion.div
          className="relative w-full z-[2] mt-[60vh] rounded-t-[16px] bg-[#CED4CD]"
          style={{
            y: philosophyY,
            boxShadow: '0 -20px 60px rgba(0,0,0,0.15)'
          }}
        >
          <PhilosophyWorksTransition />
        </motion.div>
      </div>

      <ExposedGrid />
      <Manifesto />
      <Contact />
    </div>
  );
}
