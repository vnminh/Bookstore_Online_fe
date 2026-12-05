import { useState } from 'react'
import { getColorMode, setColorMode, type ColorMode } from '@/shared/lib/color-mode'

/** Công tắc sáng/tối: núm trượt mang icon mặt trời (sáng) hoặc mặt trăng (tối). */
export function ThemeToggle() {
  const [mode, setMode] = useState<ColorMode>(getColorMode)
  const dark = mode === 'dark'

  function toggle() {
    const next: ColorMode = dark ? 'light' : 'dark'
    setColorMode(next)
    setMode(next)
  }

  return (
    <button
      type="button"
      role="switch"
      aria-checked={dark}
      aria-label="Giao diện tối"
      title={dark ? 'Đang dùng giao diện tối' : 'Đang dùng giao diện sáng'}
      onClick={toggle}
      className="relative inline-flex h-8 w-14 shrink-0 cursor-pointer items-center rounded-full border border-border bg-surface-muted p-0.5 transition-colors hover:border-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
    >
      {/* Icon mờ ở phía còn trống của rãnh, gợi ý trạng thái còn lại */}
      <SunIcon className="absolute left-1.5 size-4 text-muted-foreground opacity-60" />
      <MoonIcon className="absolute right-1.5 size-4 text-muted-foreground opacity-60" />
      <span
        aria-hidden="true"
        className={`relative z-10 grid size-6 place-items-center rounded-full bg-surface ring-1 ring-border transition-transform duration-200 motion-reduce:transition-none ${dark ? 'translate-x-6' : 'translate-x-0'}`}
      >
        {dark ? <MoonIcon className="size-4 text-primary" /> : <SunIcon className="size-4 text-star" />}
      </span>
    </button>
  )
}

function SunIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"
      aria-hidden="true" className={className}>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
    </svg>
  )
}

function MoonIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"
      aria-hidden="true" className={className}>
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  )
}
