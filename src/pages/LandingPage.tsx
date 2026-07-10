import { Hero } from '@/components/hero/Hero'
import { HowItWorks } from '@/components/landing/HowItWorks'
import { BentoFeatures } from '@/components/landing/BentoFeatures'
import { BeforeAfterTeaser } from '@/components/landing/BeforeAfterTeaser'
import { DashboardPreviewTease } from '@/components/landing/DashboardPreviewTease'
import { FinalCta } from '@/components/landing/FinalCta'

export function LandingPage() {
  return (
    <>
      <Hero />
      <HowItWorks />
      <BentoFeatures />
      <BeforeAfterTeaser />
      <DashboardPreviewTease />
      <FinalCta />
    </>
  )
}
