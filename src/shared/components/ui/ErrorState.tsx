import { getErrorMessage } from '@/shared/api/types'
import { Button } from './Button'

export function ErrorState({ error, onRetry }: { error: unknown; onRetry?: () => void }) {
  return (
    <div role="alert" className="grid justify-items-start gap-3 rounded-xl bg-danger-bg px-5 py-4 text-danger">
      <p className="text-sm font-medium">{getErrorMessage(error)}</p>
      {onRetry && (
        <Button variant="outline" size="sm" onClick={onRetry}>
          Thử lại
        </Button>
      )}
    </div>
  )
}
