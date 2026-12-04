import type { SelectHTMLAttributes } from 'react'
import { fieldClass } from './field-styles'

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  id: string
  label: string
  error?: string
  /** Ẩn nhãn (vẫn đọc được bằng trình đọc màn hình), dùng cho bộ lọc trên thanh công cụ. */
  hideLabel?: boolean
}

export function Select({ id, label, error, hideLabel, className, children, ...rest }: SelectProps) {
  return (
    <div className="grid gap-1.5">
      <label htmlFor={id} className={hideLabel ? 'sr-only' : 'text-sm font-medium'}>
        {label}
      </label>
      <select
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        className={fieldClass(Boolean(error), `h-10 ${className ?? ''}`)}
        {...rest}
      >
        {children}
      </select>
      {error && (
        <p id={`${id}-error`} className="text-[13px] text-danger">
          {error}
        </p>
      )}
    </div>
  )
}
