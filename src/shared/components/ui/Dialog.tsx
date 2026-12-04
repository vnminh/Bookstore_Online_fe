import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { Button } from './Button'
import { ErrorState } from './ErrorState'
import { Textarea } from './Textarea'

interface DialogProps {
  open: boolean
  onClose: () => void
  title: string
  description?: string
  children: ReactNode
}

/**
 * Hộp thoại modal dùng thẻ <dialog> gốc của trình duyệt: có sẵn bẫy focus, đóng bằng phím Esc,
 * đọc được bằng trình đọc màn hình. Nội dung chỉ được dựng khi mở nên form bên trong luôn bắt đầu sạch.
 */
export function Dialog({ open, onClose, title, description, children }: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])

  return (
    <dialog
      ref={ref}
      aria-labelledby="dialog-title"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === ref.current) onClose() // bấm ra vùng nền mờ
      }}
      className="m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-lg overflow-y-auto rounded-xl border border-border bg-surface p-0 text-foreground shadow-lg backdrop:bg-foreground/40"
    >
      {open && (
        <div className="grid gap-4 p-5">
          <header className="grid gap-1">
            <h2 id="dialog-title" className="text-xl">
              {title}
            </h2>
            {description && <p className="text-sm text-muted-foreground">{description}</p>}
          </header>
          {children}
        </div>
      )}
    </dialog>
  )
}

interface ConfirmDialogProps {
  open: boolean
  onClose: () => void
  title: string
  description?: string
  confirmLabel: string
  /** `danger` cho hành động nguy hiểm (khóa, hủy, từ chối...). */
  tone?: 'primary' | 'danger'
  /** Bắt buộc nhập lý do trước khi xác nhận (theo UI_THEME: hành động nguy hiểm). */
  requireReason?: boolean
  reasonLabel?: string
  /** Lý do gợi ý (bấm để điền nhanh, vẫn sửa được), vd lý do hủy đơn thường gặp. */
  reasonSuggestions?: string[]
  pending?: boolean
  error?: unknown
  onConfirm: (reason: string) => void
}

/** Hộp xác nhận. Hành động nguy hiểm: nút `danger` và ô lý do bắt buộc. */
export function ConfirmDialog({
  open,
  onClose,
  title,
  description,
  confirmLabel,
  tone = 'primary',
  requireReason = false,
  reasonLabel = 'Lý do',
  reasonSuggestions = [],
  pending = false,
  error,
  onConfirm,
}: ConfirmDialogProps) {
  return (
    <Dialog open={open} onClose={onClose} title={title} description={description}>
      <ConfirmBody
        confirmLabel={confirmLabel}
        tone={tone}
        requireReason={requireReason}
        reasonLabel={reasonLabel}
        reasonSuggestions={reasonSuggestions}
        pending={pending}
        error={error}
        onConfirm={onConfirm}
        onCancel={onClose}
      />
    </Dialog>
  )
}

interface ConfirmBodyProps
  extends Pick<ConfirmDialogProps, 'confirmLabel' | 'reasonLabel' | 'reasonSuggestions' | 'pending' | 'error' | 'onConfirm'> {
  tone: 'primary' | 'danger'
  requireReason: boolean
  onCancel: () => void
}

function ConfirmBody({
  confirmLabel,
  tone,
  requireReason,
  reasonLabel = 'Lý do',
  reasonSuggestions = [],
  pending,
  error,
  onConfirm,
  onCancel,
}: ConfirmBodyProps) {
  const [reason, setReason] = useState('')
  const [touched, setTouched] = useState(false)
  const missingReason = requireReason && reason.trim() === ''

  function handleSubmit(event: FormEvent) {
    event.preventDefault()
    setTouched(true)
    if (missingReason) return
    onConfirm(reason.trim())
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-4" noValidate>
      {requireReason && reasonSuggestions.length > 0 && (
        <div className="flex flex-wrap gap-2" role="group" aria-label="Lý do gợi ý">
          {reasonSuggestions.map((suggestion) => (
            <Button
              key={suggestion}
              size="sm"
              variant={reason === suggestion ? 'primary' : 'outline'}
              aria-pressed={reason === suggestion}
              onClick={() => setReason(suggestion)}
            >
              {suggestion}
            </Button>
          ))}
        </div>
      )}
      {requireReason && (
        <Textarea
          id="confirm-reason"
          label={reasonLabel}
          value={reason}
          onChange={(event) => setReason(event.target.value)}
          maxLength={500}
          error={touched && missingReason ? 'Vui lòng nhập lý do.' : undefined}
        />
      )}
      {error != null && <ErrorState error={error} />}
      <div className="flex flex-wrap justify-end gap-2">
        <Button variant="outline" onClick={onCancel} disabled={pending}>
          Hủy bỏ
        </Button>
        <Button type="submit" variant={tone === 'danger' ? 'danger' : 'primary'} loading={pending}>
          {confirmLabel}
        </Button>
      </div>
    </form>
  )
}
