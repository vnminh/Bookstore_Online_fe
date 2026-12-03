import { useState } from 'react'
import { getColorMode, setColorMode, type ColorMode } from '@/shared/lib/color-mode'
import { Button } from '@/shared/components/ui/Button'

export function ThemeToggle() {
  const [mode, setMode] = useState<ColorMode>(getColorMode)
  const next: ColorMode = mode === 'dark' ? 'light' : 'dark'
  return (
    <Button
      variant="ghost"
      size="sm"
      aria-label={next === 'dark' ? 'Chuyển sang giao diện tối' : 'Chuyển sang giao diện sáng'}
      onClick={() => {
        setColorMode(next)
        setMode(next)
      }}
    >
      {mode === 'dark' ? 'Sáng' : 'Tối'}
    </Button>
  )
}
