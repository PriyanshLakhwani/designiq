import { motion, AnimatePresence } from 'framer-motion'

export interface ScanBeamProps {
  active: boolean
}

/**
 * Horizontal light beam that sweeps top-to-bottom over the site preview
 * while a scan is in progress. This is the visual promise that "something
 * real is happening" during the analyzing stage.
 */
export function ScanBeam({ active }: ScanBeamProps) {
  return (
    <AnimatePresence>
      {active && (
        <motion.div
          className="pointer-events-none absolute inset-x-0 h-24"
          style={{
            background:
              'linear-gradient(180deg, rgba(79,70,229,0) 0%, rgba(99,102,241,0.35) 50%, rgba(79,70,229,0) 100%)',
          }}
          initial={{ top: '-10%', opacity: 0 }}
          animate={{ top: ['-10%', '110%'], opacity: [0, 1, 1, 0] }}
          exit={{ opacity: 0 }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'linear' }}
        >
          <div className="absolute inset-x-0 top-1/2 h-px bg-[var(--color-accent-soft)] shadow-[0_0_20px_4px_rgba(99,102,241,0.6)]" />
        </motion.div>
      )}
    </AnimatePresence>
  )
}
