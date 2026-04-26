import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const variants = {
  hidden: { 
    opacity: 0, 
    y: 60, 
    scale: 0.96,
    filter: 'blur(10px)'
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    filter: 'blur(0px)',
    transition: { 
      duration: 1.2, 
      ease: [0.22, 1, 0.36, 1], // Cinematic easing
      staggerChildren: 0.15
    },
  },
}

export default function AnimatedSection({ children, delay = 0, style = {}, className = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: false, margin: '-10% 0px -10% 0px' })

  return (
    <motion.div
      ref={ref}
      variants={variants}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      transition={{ delay }}
      style={{ ...style, willChange: 'transform, opacity' }}
      className={className}
    >
      {children}
    </motion.div>
  )
}
