'use client'

import { usePathname } from 'next/navigation'
import { AnimatePresence, motion } from 'framer-motion'

export default function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()

  return (
    <AnimatePresence mode="wait">
      <motion.div key={pathname}>
        {/* Overlay bar */}
        <motion.div
          className="fixed inset-0 z-[60] bg-kavka-orange pointer-events-none"
          initial={{ clipPath: 'inset(0 100% 0 0)' }}
          animate={{ clipPath: ['inset(0 100% 0 0)', 'inset(0 0% 0 0)', 'inset(0 0 0 100%)'] }}
          transition={{
            duration: 0.9,
            times: [0, 0.5, 1],
            ease: [0.77, 0, 0.175, 1],
          }}
        />

        {/* Page content */}
        <motion.main
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2, delay: 0.45 }}
        >
          {children}
        </motion.main>
      </motion.div>
    </AnimatePresence>
  )
}
