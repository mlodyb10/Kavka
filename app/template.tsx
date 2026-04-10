'use client'

import { motion } from 'framer-motion'

export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <>
      {/* Orange wipe overlay — sweeps right→left to reveal new page */}
      <motion.div
        className="fixed inset-0 z-[60] bg-kavka-orange pointer-events-none origin-left"
        initial={{ scaleX: 1 }}
        animate={{ scaleX: 0 }}
        transition={{ duration: 0.65, ease: [0.77, 0, 0.175, 1] }}
      />

      {/* Page content fades in after wipe starts */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.35, delay: 0.3, ease: [0.23, 1, 0.32, 1] }}
      >
        {children}
      </motion.div>
    </>
  )
}
