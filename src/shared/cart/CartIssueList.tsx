import type { CheckoutIssue } from './cart.dto'

/** Danh sách lý do chưa đặt được hàng (sách ngừng bán, hết hàng...). */
export function CartIssueList({ issues, title = 'Cần sửa giỏ hàng trước khi đặt' }: { issues: CheckoutIssue[]; title?: string }) {
  if (issues.length === 0) return null
  return (
    <div role="alert" className="grid gap-2 rounded-xl bg-danger-bg px-5 py-4 text-danger">
      <p className="text-sm font-semibold">{title}</p>
      <ul className="grid list-disc gap-1 pl-5 text-sm">
        {issues.map((issue, i) => (
          <li key={`${issue.bookId ?? 'cart'}-${issue.type}-${i}`}>{issue.message}</li>
        ))}
      </ul>
    </div>
  )
}
