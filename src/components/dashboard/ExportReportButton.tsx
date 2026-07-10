import { useState } from 'react'
import { Download, Check } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { downloadJson } from '@/utils/exportReport'

export interface ExportReportButtonProps {
  filename: string
  data: unknown
}

export function ExportReportButton({ filename, data }: ExportReportButtonProps) {
  const [justExported, setJustExported] = useState(false)

  const handleExport = () => {
    downloadJson(filename, data)
    setJustExported(true)
    setTimeout(() => setJustExported(false), 2000)
  }

  return (
    <Button variant="secondary" size="sm" onClick={handleExport}>
      {justExported ? (
        <>
          <Check className="h-4 w-4 text-[var(--color-success)]" aria-hidden="true" />
          Exported
        </>
      ) : (
        <>
          <Download className="h-4 w-4" aria-hidden="true" />
          Export report
        </>
      )}
    </Button>
  )
}
