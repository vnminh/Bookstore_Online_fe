import { ConfirmDialog } from '@/shared/components/ui/Dialog'
import { formatVnd } from '@/shared/lib/format'
import type { CashPayment, RemittanceResult } from '../-dto/payments.dto'
import { useRemitPayments } from '../-hooks/usePayments'

interface RemitDialogProps {
  open: boolean
  payments: CashPayment[]
  onClose: () => void
  onDone: (result: RemittanceResult) => void
}

/** Xác nhận đã nhận đủ tiền mặt shipper nộp về. Tất cả hoặc không: một khoản lỗi thì không khoản nào đổi. */
export function RemitDialog({ open, payments, onClose, onDone }: RemitDialogProps) {
  const remit = useRemitPayments()
  const total = payments.reduce((sum, p) => sum + p.amount, 0)
  const shippers = new Set(payments.map((p) => p.collectedBy)).size
  const what =
    payments.length === 1
      ? `khoản của đơn ${payments[0].orderNo}`
      : `${payments.length} khoản${shippers > 1 ? ` từ ${shippers} shipper` : ''}`

  function close() {
    remit.reset()
    onClose()
  }

  return (
    <ConfirmDialog
      open={open}
      onClose={close}
      title="Xác nhận đã nhận tiền?"
      description={`Bạn xác nhận đã nhận đủ ${formatVnd(total)} tiền mặt cho ${what}. Thao tác được ghi lại và không hoàn tác được.`}
      confirmLabel={`Đã nhận ${formatVnd(total)}`}
      pending={remit.isPending}
      error={remit.error}
      onConfirm={() =>
        remit.mutate(
          payments.map((p) => p.id),
          {
            onSuccess: (result) => {
              remit.reset()
              onDone(result)
            },
          },
        )
      }
    />
  )
}
