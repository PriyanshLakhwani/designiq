import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { CompareSlider } from '@/components/redesign/CompareSlider'
import { MockSitePreview } from '@/components/redesign/MockSitePreview'
import { DEFAULT_REDESIGN_OPTIONS, ORIGINAL_OPTIONS } from '@/types/redesign'
import { buttonVariants } from '@/components/ui/button-variants'
import { cn } from '@/utils/cn'

export function BeforeAfterTeaser() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const inView = useInView(sectionRef, { once: true, margin: '-100px' })

  return (
    <section ref={sectionRef} className="px-6 py-28 sm:py-36">
      <div className="mx-auto max-w-2xl text-center">
        <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-wider text-[var(--color-accent-soft)]">
          Before / after
        </p>
        <h2 className="mt-3 text-balance font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight sm:text-4xl">
          See the fix, not just the diagnosis
        </h2>
        <p className="mt-4 text-[var(--color-text-secondary)]">
          Drag the divider — this is a real, interactive comparison, not a screenshot.
        </p>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="mx-auto mt-14 max-w-3xl"
      >
        <CompareSlider
          before={<MockSitePreview options={ORIGINAL_OPTIONS} />}
          after={<MockSitePreview options={DEFAULT_REDESIGN_OPTIONS} />}
        />
      </motion.div>

      <div className="mt-10 flex justify-center">
        <Link to="/dashboard/redesign" className={cn(buttonVariants({ variant: 'secondary', size: 'md' }))}>
          Try the AI Redesign Studio
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </section>
  )
}
