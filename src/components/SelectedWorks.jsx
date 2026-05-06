import React from 'react';
import { motion } from 'framer-motion';

const NOISE_SVG = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='300' height='300' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E`;
const CUBIC_EASE = [0.76, 0, 0.24, 1];

const ViewLabel = () => (
  <motion.div 
    initial={{ opacity: 0, x: 10 }}
    whileHover={{ opacity: 1, x: 0 }}
    className="absolute top-6 right-6 z-30 font-light text-[10px] text-[#808F85] tracking-[0.2em] uppercase border border-[#808F85] border-opacity-40 px-3 py-1 bg-[#111111] bg-opacity-40 backdrop-blur-sm pointer-events-none"
  >
    VIEW PROJECT
  </motion.div>
);

const CardTitle = ({ num, title, location, year, light = false }) => (
  <div className="flex flex-col">
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: CUBIC_EASE }}
      className={`font-normal text-[10px] tracking-[0.2em] mb-4 ${light ? 'text-[#808F85]' : 'text-[#808F85]'}`}
    >
      {num}
    </motion.div>
    <motion.h3 
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.1, ease: CUBIC_EASE }}
      className={`font-tight font-black tracking-[-0.04em] leading-[0.95] ${light ? 'text-[#111111]' : 'text-[#FFFFFA]'}`}
      style={{ fontSize: 'clamp(48px, 6vw, 88px)' }}
    >
      {title}
    </motion.h3>
    <motion.div 
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.6, delay: 0.3 }}
      className={`font-light text-[12px] tracking-[0.15em] uppercase mt-6 ${light ? 'text-[#595959]' : 'text-[#808F85]'}`}
    >
      {location} — {year}
    </motion.div>
  </div>
);

export default function SelectedWorks({ titleOpacity, titleY, cardsX, exitOpacity }) {
  const getMotionProps = (index) => ({
    initial: { opacity: 0, x: 40 },
    whileInView: { opacity: 1, x: 0 },
    viewport: { once: true, amount: 0.1 },
    transition: { delay: index * 0.1, duration: 0.8, ease: CUBIC_EASE }
  });

  return (
    <section id="work" className="relative w-full h-full flex flex-col bg-[#111111] overflow-hidden bg-dark">
      <div
        aria-hidden="true"
        className="absolute inset-0 z-0 pointer-events-none select-none"
        style={{
          backgroundImage: `url("${NOISE_SVG}")`,
          backgroundRepeat: 'repeat',
          backgroundSize: '300px 300px',
          opacity: 0.015,
        }}
      />
      
      <motion.div 
        className="absolute inset-0 z-50 pointer-events-none bg-[#FFFFFA]"
        style={{ opacity: exitOpacity }}
      />

      <div className="w-full h-[80px] px-12 flex items-center justify-between flex-shrink-0 z-20 bg-[#111111] relative">
        <motion.div className="flex items-center gap-12" style={{ opacity: titleOpacity, y: titleY }}>
          <span className="font-tight font-black text-[#808F85] opacity-20 text-[40px] leading-none">
            03
          </span>
          <h2 className="font-tight font-black text-[11px] text-[#FFFFFA] tracking-[0.4em] uppercase">
            SELECTED WORKS
          </h2>
        </motion.div>
        <motion.div style={{ opacity: titleOpacity, y: titleY }} className="flex items-center gap-4">
          <div className="w-12 h-px bg-[#808F85] opacity-30" />
          <span className="font-light text-[#808F85] text-[13px] tracking-[0.1em]">
            INDEX [01-06]
          </span>
        </motion.div>
        
        <motion.div 
          className="absolute bottom-0 left-0 w-full h-px bg-[#808F85] opacity-20 origin-left"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1.5, ease: CUBIC_EASE }}
        />
      </div>

      <div className="w-full flex-grow flex items-stretch overflow-hidden relative z-10">
        <motion.div 
          className="flex flex-row items-stretch bg-[#111111] h-full"
          style={{ x: cardsX }}
        >
          <motion.div 
            {...getMotionProps(0)}
            className="flex-shrink-0 relative w-[55vw] h-full group cursor-expand border-r border-[#808F85] border-opacity-30 overflow-hidden bg-[#111111]"
          >
            <ViewLabel />
            <motion.img 
              src="/anna-stampfli-Q518TADE3Ns-unsplash.jpg" 
              className="absolute inset-0 w-full h-full object-cover"
              whileHover={{ scale: 1.04 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            />
            <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, #111111 40%, transparent 100%)', opacity: 0.85 }} />
            <div className="absolute bottom-0 left-0 p-10 z-10 w-full">
              <CardTitle num="01" title="HAUS K" location="BERLIN" year="2019" />
            </div>
          </motion.div>

          <motion.div 
            {...getMotionProps(1)}
            className="flex-shrink-0 w-[28vw] h-full flex flex-col border-r border-[#808F85] border-opacity-30 bg-[#111111]"
          >
            <div className="relative h-[50%] w-full overflow-hidden group cursor-expand border-b border-[#808F85] border-opacity-30">
              <ViewLabel />
              <motion.img 
                src="/filipe-nobre-ASlkHUMKrMw-unsplash.jpg" 
                className="absolute inset-0 w-full h-full object-cover opacity-80"
                whileHover={{ scale: 1.05, opacity: 1 }}
                transition={{ duration: 0.6 }}
              />
              <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, #111111 50%, transparent 100%)', opacity: 0.9 }} />
              <div className="absolute bottom-0 left-0 p-8 z-10 w-full">
                <div className="font-normal text-[10px] text-[#808F85] tracking-[0.2em] mb-2">02</div>
                <h3 className="font-tight font-black text-[#FFFFFA] leading-[0.95] text-[28px]">
                  TOWER 22
                </h3>
                <div className="font-light text-[10px] text-[#808F85] tracking-[0.15em] uppercase mt-3">
                  TOKYO — 2021
                </div>
              </div>
            </div>
            <div className="relative h-[50%] w-full overflow-hidden group cursor-expand">
              <ViewLabel />
              <motion.img 
                src="/onur-kurt-oxPhQUPoflc-unsplash.jpg" 
                className="absolute inset-0 w-full h-full object-cover opacity-80"
                whileHover={{ scale: 1.05, opacity: 1 }}
                transition={{ duration: 0.6 }}
              />
              <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, #111111 50%, transparent 100%)', opacity: 0.9 }} />
              <div className="absolute bottom-0 left-0 p-8 z-10 w-full">
                <div className="font-normal text-[10px] text-[#808F85] tracking-[0.2em] mb-2">03</div>
                <h3 className="font-tight font-black text-[#FFFFFA] leading-[0.95] text-[28px]">
                  MAISON BLANCHE
                </h3>
                <div className="font-light text-[10px] text-[#808F85] tracking-[0.15em] uppercase mt-3">
                  GENEVA — 2018
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div 
            className="flex-shrink-0 relative w-[38vw] h-full border-r border-[#808F85] border-opacity-30 group cursor-expand pr-10 overflow-hidden"
            initial="initial"
            whileInView="visible"
            whileHover="hover"
            viewport={{ once: true, amount: 0.1 }}
            variants={{
              initial: { backgroundColor: '#FFFFFA', x: 40, opacity: 0 },
              visible: { x: 0, opacity: 1, transition: { duration: 0.8, delay: 0.2, ease: CUBIC_EASE } },
              hover: { backgroundColor: '#111111', transition: { duration: 0.5, ease: CUBIC_EASE } }
            }}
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

            <ViewLabel />
            <div className="h-full flex flex-col justify-center p-12 relative z-10">
              <motion.div 
                className="font-normal text-[10px] tracking-[0.2em] mb-8"
                variants={{
                  visible: { color: '#808F85' },
                  hover: { color: '#FFFFFA' }
                }}
              >
                SECTION 03 / ITEM 04
              </motion.div>
              
              <motion.h3 
                className="font-tight font-black tracking-[-0.05em] leading-[0.9]" 
                style={{ fontSize: 'clamp(52px, 6vw, 92px)' }}
                variants={{
                  visible: { color: '#111111' },
                  hover: { color: '#FFFFFA' }
                }}
              >
                VOID HOUSE
              </motion.h3>

              <motion.div 
                className="w-24 h-[2px] my-8"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                transition={{ duration: 1, delay: 0.4, ease: CUBIC_EASE }}
                variants={{
                  visible: { backgroundColor: '#111111' },
                  hover: { backgroundColor: '#FFFFFA' }
                }}
              />

              <motion.p 
                className="font-light text-[14px] leading-[1.8] max-w-[420px]"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.5 }}
                variants={{
                  visible: { color: '#595959' },
                  hover: { color: '#FFFFFA' }
                }}
              >
                A residence defined entirely by what was removed. Four walls, one void, no ornament. The architectural expression of silence.
              </motion.p>
            </div>
            
            <motion.div 
              className="absolute bottom-12 left-12 font-normal text-[10px] tracking-[0.3em] uppercase z-10"
              variants={{
                visible: { color: '#808F85' },
                hover: { color: '#FFFFFA' }
              }}
            >
              LONDON — UK — 2022
            </motion.div>
          </motion.div>

          <motion.div 
            {...getMotionProps(3)}
            className="flex-shrink-0 relative w-[52vw] h-full group cursor-expand border-r border-[#808F85] border-opacity-30 overflow-hidden bg-[#111111]"
          >
            <ViewLabel />
            <motion.img 
              src="/ricardo-gomez-angel-geBHIpvA6us-unsplash.jpg" 
              className="absolute inset-0 w-full h-full object-cover opacity-90"
              whileHover={{ scale: 1.03 }}
              transition={{ duration: 0.6 }}
            />
            <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, #111111 40%, transparent 100%)', opacity: 0.8 }} />
            
            <div className="absolute top-0 left-0 w-full h-full flex flex-col pointer-events-none z-10">
              <div className="p-12 pt-16 flex-grow">
                <CardTitle num="05" title="SILO IV" location="ZÜRICH" year="2020" />
              </div>

              <motion.div 
                className="absolute top-[64px] left-0 w-full h-px bg-[#808F85] opacity-30"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                transition={{ duration: 1.2, delay: 0.4 }}
              />

              <div className="w-full flex justify-between px-12 pb-10 font-light text-[10px] text-[#808F85] tracking-[0.25em] uppercase">
                <span>COORD: 47.3769° N, 8.5417° E</span>
                <span>RESIDENTIAL</span>
              </div>
            </div>
          </motion.div>

          <motion.div 
            {...getMotionProps(4)}
            className="flex-shrink-0 w-[45vw] h-full flex flex-row border-r border-[#808F85] border-opacity-30"
          >
            <div className="relative w-[55%] h-full group cursor-expand overflow-hidden border-r border-[#808F85] border-opacity-30 bg-[#111111]">
              <ViewLabel />
              <motion.img 
                src="/simone-hutsch-67WD17-2UVc-unsplash.jpg" 
                className="absolute inset-0 w-full h-full object-cover opacity-80"
                whileHover={{ scale: 1.04, opacity: 1 }}
                transition={{ duration: 0.6 }}
              />
              <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, #111111 50%, transparent 100%)', opacity: 0.9 }} />
              <div className="absolute bottom-0 left-0 p-10 z-10 w-full">
                <div className="font-normal text-[10px] text-[#808F85] tracking-[0.2em] mb-4">06</div>
                <h3 className="font-tight font-black text-[#FFFFFA] leading-[0.95] text-[32px]">
                  THE NARROW
                </h3>
                <div className="font-light text-[10px] text-[#808F85] tracking-[0.15em] uppercase mt-4">
                  OSLO — 2023
                </div>
              </div>
            </div>

            <div className="relative w-[45%] h-full group cursor-expand overflow-hidden bg-[#111111]">
              <ViewLabel />
              <motion.img 
                src="/troy-spoelma-vs09mVEi87E-unsplash.jpg" 
                className="absolute inset-0 w-full h-full object-cover opacity-80"
                whileHover={{ scale: 1.04, opacity: 1 }}
                transition={{ duration: 0.6 }}
              />
              <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, #111111 50%, transparent 100%)', opacity: 0.9 }} />
              <div className="absolute bottom-0 left-0 p-10 z-10 w-full">
                <div className="font-normal text-[10px] text-[#808F85] tracking-[0.2em] mb-4">01 — DETAIL</div>
                <h3 className="font-tight font-black text-[#FFFFFA] leading-[0.95] text-[24px]">
                  PROJECT HAUS K
                </h3>
              </div>
            </div>
          </motion.div>

          <motion.div 
            {...getMotionProps(5)}
            className="flex-shrink-0 relative w-[25vw] h-full flex flex-col items-center justify-center bg-[#111111]"
          >
            <div 
              className="font-light text-[10px] text-[#808F85] tracking-[0.5em] uppercase whitespace-nowrap mb-12"
              style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
            >
              END OF SELECTION
            </div>
            <motion.div 
              className="w-px h-24 bg-[#808F85] opacity-20"
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              transition={{ duration: 1.5, ease: CUBIC_EASE }}
            />
            <div className="mt-12 font-tight font-black text-[#808F85] opacity-10 text-[60px]">
              06
            </div>
          </motion.div>

        </motion.div>
      </div>

    </section>
  );
}
