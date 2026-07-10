import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/Button'

export function FinalCta() {
  return (
    <section className="relative overflow-hidden px-6 py-32 sm:py-40">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(45% 60% at 50% 100%, rgba(91,95,255,0.14) 0%, rgba(3,3,3,0) 70%)',
        }}
      />
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="relative mx-auto flex max-w-xl flex-col items-center text-center"
      >
        <h2 className="text-balance font-[family-name:var(--font-display)] text-4xl font-semibold tracking-tight sm:text-5xl">
          Know exactly what to fix.
        </h2>
        <p className="mt-4 text-lg text-[var(--color-text-secondary)]">
          Your first scan is free. No credit card, no setup.
        </p>
        <Link to="/signup" className="mt-8">
          <Button size="lg" magnetic>
            Analyze your website
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        </Link>
      </motion.div>
    </section>
  )
}
