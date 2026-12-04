import { useEffect, useRef, type ReactNode } from 'react'

interface DialogProps {
  title: string
  description?: string
  children: ReactNode
  /** Esc hoặc nút đóng. Không gọi khi `busy` để không đóng giữa lúc đang gửi. */
  onClose: () => void
  busy?: boolean
}

/**
 * Hộp thoại dùng <dialog> gốc (có sẵn khóa focus, Esc, lớp nền).
 * Mở bằng cách render, đóng bằng cách bỏ render: {open && <Dialog ... />}.
 */
export function Dialog({ title, description, children, onClose, busy = false }: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = ref.current
    if (dialog && !dialog.open) dialog.showModal()
    return () => dialog?.close()
  }, [])

  return (
    <dialog
      ref={ref}
      aria-labelledby="dialog-title"
      onCancel={(e) => {
        e.preventDefault()
        if (!busy) onClose()
      }}
      className="m-auto w-[calc(100%-2rem)] max-w-md rounded-xl border border-border bg-surface p-0 text-foreground shadow-lg backdrop:bg-foreground/40"
    >
      <div className="grid gap-4 p-5">
        <div className="grid gap-1">
          <h2 id="dialog-title" className="text-xl">
            {title}
          </h2>
          {description && <p className="text-sm text-muted-foreground">{description}</p>}
        </div>
        {children}
      </div>
    </dialog>
  )
}
