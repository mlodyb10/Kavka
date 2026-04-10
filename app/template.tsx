'use client'

import { motion } from 'framer-motion'

export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <>
      {/* Orange wipe overlay — sweeps left to reveal new page */}
      <motion.div
        className="fixed inset-0 z-[60] bg-kavka-orange pointer-events-none origin-left"
        initial={{ scaleX: 1 }}
        animate={{ scaleX: 0 }}
        transition={{ duration: 0.65, ease: [0.77, 0, 0.175, 1] }}
      />

      {/* Content stays visible — wipe handles the transition visually */}
      {children}
    </>
  )
}
