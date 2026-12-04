import { useState, type FormEvent } from 'react'
import { Button } from './Button'
import { Dialog } from './Dialog'
import { Textarea } from './Textarea'

interface ReasonDialogProps {
  title: string
  description?: string
  /** Lý do gợi ý, bấm để điền nhanh. */
  suggestions?: string[]
  confirmLabel: string
  maxLength?: number
  pending?: boolean
  /** Lỗi từ API, hiện trong hộp thoại. */
  error?: string | null
  onConfirm: (reason: string) => void
  onClose: () => void
}

/** Xác nhận hành động nguy hiểm (hủy, từ chối, FAILED...) với lý do bắt buộc. */
export function ReasonDialog({
  title,
  description,
  suggestions = [],
  confirmLabel,
  maxLength = 500,
  pending = false,
  error,
  onConfirm,
  onClose,
}: ReasonDialogProps) {
  const [reason, setReason] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const trimmed = reason.trim()
  const fieldError = submitted && !trimmed ? 'Vui lòng nhập lý do' : undefined

  function handleSubmit(event: FormEvent) {
    event.preventDefault()
    setSubmitted(true)
    if (trimmed) onConfirm(trimmed)
  }

  return (
    <Dialog title={title} description={description} onClose={onClose} busy={pending}>
      <form onSubmit={handleSubmit} className="grid gap-4" noValidate>
        {suggestions.length > 0 && (
          <div className="flex flex-wrap gap-2" aria-label="Lý do gợi ý">
            {suggestions.map((s) => (
              <Button
                key={s}
                size="sm"
                variant={reason === s ? 'primary' : 'outline'}
                aria-pressed={reason === s}
                onClick={() => setReason(s)}
              >
                {s}
              </Button>
            ))}
          </div>
        )}
        <Textarea
          id="reason"
          label="Lý do"
          value={reason}
          maxLength={maxLength}
          required
          autoFocus
          onChange={(e) => setReason(e.target.value)}
          error={fieldError}
          hint={`${reason.length}/${maxLength} ký tự`}
        />
        {error && (
          <p role="alert" className="rounded-lg bg-danger-bg px-3 py-2 text-sm text-danger">
            {error}
          </p>
        )}
        <div className="flex flex-wrap gap-2">
          <Button type="submit" variant="danger" loading={pending}>
            {confirmLabel}
          </Button>
          <Button variant="ghost" disabled={pending} onClick={onClose}>
            Quay lại
          </Button>
        </div>
      </form>
    </Dialog>
  )
}
