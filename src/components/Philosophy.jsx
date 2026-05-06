import React, { useRef, useState, useCallback, useEffect } from 'react';
import { motion, useInView, useAnimation, useScroll, useTransform } from 'framer-motion';
import useCountUp from '../hooks/useCountUp';

const NOISE_SVG = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='300' height='300' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E`;
const CUBIC_EASE = [0.76, 0, 0.24, 1];

const quoteWords = "Structure is not a constraint. It is the only freedom.".split(" ");

const FloorPlan = ({ scrollYProgress }) => {
  const pathLength = useTransform(scrollYProgress, [0.1, 0.7], [0, 1])
  const opacity = useTransform(scrollYProgress, [0.1, 0.2], [0, 1])

  return (
    <motion.svg
      viewBox="0 0 300 400"
      fill="none"
      stroke="#808F85"
      strokeWidth="1.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{ opacity }}
      className="absolute right-16 top-1/2 -translate-y-1/2 w-[240px] pointer-events-none opacity-25"
    >
      <motion.path d="M21,22 L278,19 L281,378 L18,381 L21,22" style={{ pathLength }} strokeDasharray="1" strokeDashoffset="1" />
      <motion.path d="M21,161 Q80,159 139,162" style={{ pathLength }} strokeDasharray="1" strokeDashoffset="1" />
      <motion.path d="M141,21 Q139,90 142,161" style={{ pathLength }} strokeDasharray="1" strokeDashoffset="1" />
      <motion.path d="M142,261 Q200,259 280,262" style={{ pathLength }} strokeDasharray="1" strokeDashoffset="1" />
      <motion.path d="M161,181 Q200,179 239,182 Q241,210 238,239 Q200,241 162,239 Q159,210 161,181" style={{ pathLength }} strokeDasharray="1" strokeDashoffset="1" strokeOpacity="0.45" />
      <motion.path d="M21,202 Q50,200 81,201" style={{ pathLength }} strokeDasharray="1" strokeDashoffset="1" strokeOpacity="0.5" />
      <motion.path d="M21,221 Q50,219 80,222" style={{ pathLength }} strokeDasharray="1" strokeDashoffset="1" strokeOpacity="0.5" />
      <motion.path d="M22,241 Q51,239 79,242" style={{ pathLength }} strokeDasharray="1" strokeDashoffset="1" strokeOpacity="0.5" />
      <motion.path d="M51,161 Q49,210 52,261" style={{ pathLength }} strokeDasharray="1" strokeDashoffset="1" strokeOpacity="0.5" />
      <motion.path d="M141,161 Q158,158 161,179" style={{ pathLength }} strokeDasharray="1" strokeDashoffset="1" strokeOpacity="0.6" />
      <motion.path d="M261,341 Q259,325 262,311" style={{ pathLength }} strokeDasharray="1" strokeDashoffset="1" strokeOpacity="0.3" />
      <motion.path d="M256,319 L261,309 L266,320" style={{ pathLength }} strokeDasharray="1" strokeDashoffset="1" strokeOpacity="0.3" />
      <motion.path d="M142,80 Q160,78 181,80" style={{ pathLength }} strokeDasharray="1" strokeDashoffset="1" strokeOpacity="0.35" />
      <motion.path d="M200,21 Q198,35 201,50" style={{ pathLength }} strokeDasharray="1" strokeDashoffset="1" strokeOpacity="0.35" />
    </motion.svg>
  )
}

export default function Philosophy() {
  const containerRef = useRef(null);
  const statsRef = useRef(null);

  const sectionInView = useInView(containerRef, { once: true, amount: 0.1 });
  const statsInView = useInView(statsRef, { once: true, amount: 0.5 });
  const [statsLineFinished, setStatsLineFinished] = useState(false);

  const yearsCount = useCountUp(32, 1800, statsInView && statsLineFinished);
  const projectsCount = useCountUp(47, 1800, statsInView && statsLineFinished);
  const countriesCount = useCountUp(12, 1800, statsInView && statsLineFinished);

  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });
  const spineControls = useAnimation();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });
  const scrollY = useTransform(scrollYProgress, [0, 1], [0, -80]);

  useEffect(() => {
    if (sectionInView) {
      spineControls.start({
        scaleY: 1,
        transition: { duration: 1.4, ease: CUBIC_EASE }
      });
    }
  }, [spineControls, sectionInView]);

  const handleMouseMove = useCallback((e) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const cx = rect.width / 2;
    const cy = rect.height / 2;
    const dx = (e.clientX - rect.left - cx) / cx;
    const dy = (e.clientY - rect.top - cy) / cy;
    setMouseOffset({ x: dx * 8, y: dy * 6 });
  }, []);

  return (
    <section
      ref={containerRef}
      onMouseMove={handleMouseMove}
      id="philosophy"
      className="relative w-full bg-[#CED4CD] py-48 overflow-hidden"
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

      <FloorPlan scrollYProgress={scrollYProgress} />

      <motion.div
        className="absolute top-1/4 left-0 pointer-events-none select-none z-0 font-tight font-black text-[#808F85] opacity-[0.04] tracking-[-0.05em] leading-none"
        style={{
          fontSize: 'clamp(200px, 32vw, 580px)',
          y: scrollY,
          x: `${mouseOffset.x}%`,
          transition: 'transform 0.15s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
          willChange: 'transform'
        }}
      >
        02
      </motion.div>

      <div className="w-full px-12 grid grid-cols-12 gap-4 relative z-10">
        <motion.div
          className="absolute left-12 top-0 bottom-0 w-px bg-[#808F85] opacity-30 z-10 origin-top"
          initial={{ scaleY: 0 }}
          animate={spineControls}
        />

        <div className="col-span-10 col-start-2 mb-16">
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: CUBIC_EASE }}
            className="font-normal text-[11px] text-[#808F85] tracking-[0.3em] uppercase"
          >
            02 — PHILOSOPHY
          </motion.div>
          <motion.div
            className="h-px w-full bg-[#808F85] opacity-[0.15] mt-6 origin-left"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, delay: 0.5, ease: CUBIC_EASE }}
          />
        </div>

        <div className="col-span-1"></div>

        <div className="col-span-9 relative z-10">
          <h3
            className="font-normal leading-[1.2] mb-20 flex flex-wrap tracking-[-0.02em]"
            style={{ fontSize: 'clamp(32px, 3.8vw, 52px)', color: '#1a1a18' }}
          >
            {quoteWords.map((word, i) => (
              <span key={i} style={{ overflow: 'hidden', display: 'inline-block', marginRight: '0.3em', paddingTop: '4px', paddingBottom: '4px' }}>
                <motion.span
                  initial={{ y: "100%", opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  viewport={{ once: true, amount: 0, margin: "0px 0px -50px 0px" }}
                  transition={{
                    duration: 0.8,
                    delay: 0.2 + i * 0.045,
                    ease: CUBIC_EASE
                  }}
                  style={{ display: 'inline-block' }}
                >
                  {word}
                </motion.span>
              </span>
            ))}
          </h3>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="font-light text-[11px] text-[#808F85] tracking-[0.25em] uppercase mb-20 -mt-16"
          >
            — STUDIO NULL, ZÜRICH 1991
          </motion.div>

          <div className="grid grid-cols-2 gap-24 mb-20">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: CUBIC_EASE }}
            >
              <p className="font-light text-[17px] text-[#595959] leading-[1.9]">
                Architecture must be stripped of its pretenses. Structural honesty is not an aesthetic choice; it is a moral imperative. By removing the superfluous, we reveal the essential. Every beam, every plane, every void exists to serve a singular, uncompromising purpose. We build for permanence, rooted in the discipline of the raw material.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.15, ease: CUBIC_EASE }}
            >
              <p className="font-light text-[17px] text-[#595959] leading-[1.9]">
                Across thirty years and four continents, this discipline has produced work that ages without apology. Not timeless in the nostalgic sense — timeless because it was never fashionable to begin with.
              </p>
            </motion.div>
          </div>

          <div ref={statsRef} className="relative pt-12">
            <motion.div
              className="absolute top-0 left-0 w-full h-px bg-[#808F85] opacity-30 origin-left"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: CUBIC_EASE }}
              onAnimationComplete={() => setStatsLineFinished(true)}
            />

            <div className="flex gap-16 flex-wrap">
              {[
                { label: "YEARS", count: yearsCount },
                { label: "PROJECTS", count: projectsCount },
                { label: "COUNTRIES", count: countriesCount }
              ].map((stat, i) => (
                <motion.div
                  key={stat.label}
                  className="flex flex-col"
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.7,
                    delay: 0.8 + i * 0.12,
                    ease: CUBIC_EASE
                  }}
                >
                  <span
                    className="font-tight font-black text-[#111111] leading-none tabular-nums"
                    style={{ fontSize: 'clamp(42px, 5vw, 64px)' }}
                  >
                    {stat.count}
                  </span>
                  <span className="font-light text-[10px] text-[#808F85] tracking-[0.25em] uppercase mt-4">
                    {stat.label}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
