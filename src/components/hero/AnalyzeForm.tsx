import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { ArrowRight, Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { cn } from '@/utils/cn'

const schema = z.object({
  url: z
    .string()
    .trim()
    .min(1, 'Enter a website URL')
    .regex(
      /^(https?:\/\/)?([\w-]+\.)+[a-z]{2,}([/?#].*)?$/i,
      'Enter a valid domain, e.g. yoursite.com'
    ),
})

type FormValues = z.infer<typeof schema>

export interface AnalyzeFormProps {
  onSubmit: (url: string) => void
  isBusy: boolean
}

export function AnalyzeForm({ onSubmit, isBusy }: AnalyzeFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({ resolver: zodResolver(schema) })

  const submit = handleSubmit((values) => {
    const normalized = values.url.startsWith('http') ? values.url : `https://${values.url}`
    onSubmit(normalized)
  })

  return (
    <form onSubmit={submit} noValidate className="w-full max-w-xl">
      <div
        className={cn(
          'flex items-center gap-2 rounded-full border border-[var(--color-border)] bg-white/[0.03] p-1.5 pl-5 transition-colors focus-within:border-[var(--color-accent)]/50',
          errors.url && 'border-[var(--color-error)]/50'
        )}
      >
        <label htmlFor="analyze-url" className="sr-only">
          Website URL to analyze
        </label>
        <input
          id="analyze-url"
          type="text"
          placeholder="yourwebsite.com"
          disabled={isBusy}
          className="h-10 flex-1 bg-transparent font-[family-name:var(--font-mono)] text-sm text-[var(--color-text-primary)] placeholder:text-[var(--color-text-tertiary)] focus:outline-none disabled:opacity-50"
          aria-invalid={!!errors.url}
          aria-describedby={errors.url ? 'analyze-url-error' : undefined}
          {...register('url')}
        />
        <Button type="submit" size="md" magnetic disabled={isBusy} className="rounded-full">
          {isBusy ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              Analyzing
            </>
          ) : (
            <>
              Analyze
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </>
          )}
        </Button>
      </div>
      {errors.url && (
        <p id="analyze-url-error" role="alert" className="mt-2 pl-5 text-xs text-[var(--color-error)]">
          {errors.url.message}
        </p>
      )}
    </form>
  )
}
