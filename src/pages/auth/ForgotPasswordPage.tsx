import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { ArrowLeft, Loader2, MailCheck } from 'lucide-react'
import { GlassPanel } from '@/components/ui/GlassPanel'
import { Button } from '@/components/ui/Button'
import { AuthField } from '@/components/auth/AuthField'

const schema = z.object({
  email: z.string().trim().min(1, 'Enter your email').email('Enter a valid email'),
})

type FormValues = z.infer<typeof schema>

export function ForgotPasswordPage() {
  const [sentTo, setSentTo] = useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({ resolver: zodResolver(schema) })

  const onSubmit = handleSubmit(async (values) => {
    setIsSubmitting(true)
    await new Promise((r) => setTimeout(r, 900))
    setIsSubmitting(false)
    setSentTo(values.email)
  })

  if (sentTo) {
    return (
      <GlassPanel padding="lg" className="flex flex-col items-center gap-4 text-center">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[var(--color-success)]/10 text-[var(--color-success)]">
          <MailCheck className="h-6 w-6" aria-hidden="true" />
        </div>
        <h1 className="font-[family-name:var(--font-display)] text-xl font-semibold">
          Check your inbox
        </h1>
        <p className="text-sm text-[var(--color-text-secondary)]">
          If an account exists for <span className="text-[var(--color-text-primary)]">{sentTo}</span>,
          we've sent a link to reset your password.
        </p>
        <Link
          to="/login"
          className="mt-2 inline-flex items-center gap-2 text-sm font-medium text-[var(--color-accent-soft)] hover:underline"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to sign in
        </Link>
      </GlassPanel>
    )
  }

  return (
    <GlassPanel padding="lg" className="flex flex-col gap-6">
      <div>
        <h1 className="font-[family-name:var(--font-display)] text-2xl font-semibold tracking-tight">
          Reset your password
        </h1>
        <p className="mt-1 text-sm text-[var(--color-text-secondary)]">
          Enter your email and we'll send you a reset link.
        </p>
      </div>

      <form onSubmit={onSubmit} noValidate className="flex flex-col gap-4">
        <AuthField
          id="email"
          label="Email"
          type="email"
          autoComplete="email"
          placeholder="you@company.com"
          error={errors.email?.message}
          {...register('email')}
        />

        <Button type="submit" magnetic disabled={isSubmitting} className="mt-2 w-full">
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              Sending link
            </>
          ) : (
            'Send reset link'
          )}
        </Button>
      </form>

      <Link
        to="/login"
        className="inline-flex items-center justify-center gap-2 text-sm text-[var(--color-text-tertiary)] hover:text-[var(--color-text-secondary)]"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Back to sign in
      </Link>
    </GlassPanel>
  )
}
