import { useRef } from 'react'
import { useScroll, useTransform, motion, useMotionTemplate } from 'framer-motion'
import Philosophy from './Philosophy'
import SelectedWorks from './SelectedWorks'

export default function PhilosophyWorksTransition() {
  const containerRef = useRef(null)

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end']
  })

  // Clip path drives the works section reveal top-to-bottom
  // Updated range to [0.15, 0.35] to reveal works panel earlier in the 600vh budget
  const clipPath = useTransform(
    scrollYProgress,
    [0.15, 0.35],
    ['inset(100% 0 0 0)', 'inset(0% 0 0 0)']
  )

  // Philosophy blurs and shrinks as works covers it
  const philosophyScale = useTransform(scrollYProgress, [0.15, 0.35], [1, 0.94])
  const philosophyBlur = useTransform(scrollYProgress, [0.15, 0.32], [0, 5])
  const philosophyFilter = useMotionTemplate`blur(${philosophyBlur}px)`
  
  // Fully invisible by 0.35 before card scroll starts at 0.4
  const philosophyOpacity = useTransform(scrollYProgress, [0.15, 0.35], [1, 0])

  // Works title stays visible from start of section
  const titleOpacity = 1
  const titleY = useTransform(scrollYProgress, [0.18, 0.32], [30, 0])

  // Horizontal card scroll after reveal is complete - long generous range
  const cardsX = useTransform(scrollYProgress, [0.1, 0.9], ['0px', '-140vw'])
  // Transition out overlay - happens in the final exit phase
  const exitOpacity = useTransform(scrollYProgress, [0.89, 0.99], [0, 1])
  return (
    <div ref={containerRef} style={{ height: '600vh', position: 'relative' }}>

      {/* Philosophy — sticky, gets blurred as works descends */}
      <div style={{ position: 'sticky', top: 0, height: '100vh', zIndex: 2, overflow: 'hidden' }}>
        <motion.div
          style={{
            scale: philosophyScale,
            filter: philosophyFilter,
            opacity: philosophyOpacity,
            height: '100%'
          }}
        >
          <Philosophy />
        </motion.div>
      </div>

      {/* Works — sticky, clip-path reveals it descending over philosophy */}
      {/* Added overflow: hidden to wrapper to ensure no edge bleed */}
      <div style={{ position: 'sticky', top: 0, height: '100vh', zIndex: 3, marginTop: '-100vh', overflow: 'hidden' }}>
        <motion.div
          style={{
            clipPath,
            height: '100%',
            backgroundColor: '#111111',
            boxShadow: '0 -40px 80px rgba(0,0,0,0.5)'
          }}
        >
          <SelectedWorks
            titleOpacity={titleOpacity}
            titleY={titleY}
            cardsX={cardsX}
            exitOpacity={exitOpacity}
          />
        </motion.div>
      </div>

    </div>
  )
}
