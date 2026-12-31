'use client'

import { MotionConfig } from 'framer-motion'

// Turns off movement animations for visitors who ask for reduced motion
export default function MotionProvider({ children }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>
}
