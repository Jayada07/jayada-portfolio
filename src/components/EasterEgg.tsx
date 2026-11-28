import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'

export function EasterEgg() {
  const [open, setOpen] = useState(false)
  const reduce = useReducedMotion()

  return (
    <div className="easter-egg">
      <button
        type="button"
        className="sprout-button"
        aria-label="A tiny botanical studio friend"
        onClick={() => setOpen((v) => !v)}
      >
        <img src="C:\Users\Jayada\Downloads\Portfolio\public\jayada-portrait.jpg" alt="" />
      </button>
      <AnimatePresence>
        {open && (
          <motion.p
            className="sprout-bubble"
            initial={reduce ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
          >
            Still growing, still shipping.
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  )
}
