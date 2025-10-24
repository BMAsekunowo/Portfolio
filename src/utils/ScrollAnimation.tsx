import React, { useRef } from 'react'
import { motion, useInView, Variants, MotionProps } from 'framer-motion'

interface ScrollAnimationProps extends MotionProps {
  children: React.ReactNode
  direction?: 'up' | 'down' | 'left' | 'right'
  delay?: number
  className?: string
  style?: React.CSSProperties
}

export default function ScrollAnimation({
  children,
  direction = 'up',
  delay = 0,
  className,
  style,
  ...rest
}: ScrollAnimationProps) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const dirVariants: Variants = {
    hidden:
      direction === 'up'
        ? { opacity: 0, y: 60 }
        : direction === 'down'
        ? { opacity: 0, y: -60 }
        : direction === 'left'
        ? { opacity: 0, x: -60 }
        : { opacity: 0, x: 60 },
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.25, 0.1, 0.25, 1] as [number, number, number, number],
        delay,
      },
    },
  }

  return (
    <motion.div
      ref={ref}
      className={className}
      style={style}
      variants={dirVariants}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
      {...rest}
    >
      {children}
    </motion.div>
  )
}