import { motion } from 'framer-motion'

/**
 * Stand-in for "the website being scanned" — an abstracted layout of
 * header / hero / cards rendered as soft blocks. Deliberately generic:
 * it represents *any* site, since DesignIQ works on any URL.
 */
export function SitePreviewSkeleton() {
  return (
    <div className="flex h-full flex-col gap-3 p-5">
      <motion.div
        className="h-6 w-1/3 rounded-md bg-white/[0.06]"
        animate={{ opacity: [0.5, 0.9, 0.5] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="h-24 w-full rounded-xl bg-white/[0.05]"
        animate={{ opacity: [0.4, 0.8, 0.4] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut', delay: 0.15 }}
      />
      <div className="grid grid-cols-3 gap-3">
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            className="h-20 rounded-lg bg-white/[0.05]"
            animate={{ opacity: [0.35, 0.7, 0.35] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut', delay: 0.2 + i * 0.12 }}
          />
        ))}
      </div>
      <motion.div
        className="h-4 w-2/3 rounded bg-white/[0.05]"
        animate={{ opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut', delay: 0.3 }}
      />
      <motion.div
        className="h-4 w-1/2 rounded bg-white/[0.05]"
        animate={{ opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
      />
    </div>
  )
}
