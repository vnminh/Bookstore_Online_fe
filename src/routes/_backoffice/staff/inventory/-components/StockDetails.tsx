import { useState, type FormEvent } from 'react'
import { getFieldErrors } from '@/shared/api/types'
import { Button } from '@/shared/components/ui/Button'
import { Card } from '@/shared/components/ui/Card'
import { EmptyState } from '@/shared/components/ui/EmptyState'
import { ErrorState } from '@/shared/components/ui/ErrorState'
import { Input } from '@/shared/components/ui/Input'
import { Pagination } from '@/shared/components/ui/Pagination'
import { Select } from '@/shared/components/ui/Select'
import { PageSpinner } from '@/shared/components/ui/Spinner'
import { Textarea } from '@/shared/components/ui/Textarea'
import type { CatalogBook } from '@/shared/dto/catalog'
import { formatDateTime } from '@/shared/lib/format'
import { manualMovements, movementLabels, type ManualMovement } from '../-dto/inventory.dto'
import { useAddMovement, useMovements, useStock } from '../-hooks/useInventory'

export function StockDetails({ book }: { book: CatalogBook }) {
  const [page, setPage] = useState(0)
  const [saved, setSaved] = useState(false)
  const stock = useStock(book.id)
  const movements = useMovements(book.id, page)
  const add = useAddMovement(book.id)
  const errors = getFieldErrors(add.error)

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSaved(false)
    const form = event.currentTarget
    const data = new FormData(form)
    const type = String(data.get('type')) as ManualMovement
    const quantity = Number(data.get('quantity'))
    const note = String(data.get('note') ?? '').trim() || null
    add.mutate({ type, quantity, note }, { onSuccess: () => {
      form.reset()
      setPage(0)
      setSaved(true)
    } })
  }

  return <section className="grid min-w-0 content-start gap-4" aria-label="Tồn kho của sách">
    <Card className="grid gap-3">
      <h2 className="text-xl font-semibold">{book.title}</h2>
      {stock.isPending ? <PageSpinner /> : stock.isError ? <ErrorState error={stock.error} onRetry={() => void stock.refetch()} /> : (
        <dl className="grid grid-cols-3 gap-2 text-sm">
          <div><dt>Tồn thực tế</dt><dd className="text-xl font-semibold tabular-nums">{stock.data.onHand}</dd></div>
          <div><dt>Đang giữ</dt><dd className="text-xl font-semibold tabular-nums">{stock.data.reserved}</dd></div>
          <div><dt>Có thể bán</dt><dd className="text-xl font-semibold tabular-nums">{stock.data.available}</dd></div>
        </dl>
      )}
    </Card>
    <Card className="grid gap-3">
      <h3 className="font-semibold">Ghi biến động kho</h3>
      <form onSubmit={submit} className="grid gap-3">
        <div className="grid gap-3 sm:grid-cols-2">
          <Select id="stock-type" name="type" label="Thao tác" error={errors.type}>
            {Object.entries(manualMovements).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
          </Select>
          <Input id="stock-quantity" name="quantity" label="Số lượng" type="number" min={1} max={2147483647}
            step={1} required error={errors.quantity} />
        </div>
        <Textarea id="stock-note" name="note" label="Ghi chú" maxLength={255} rows={2} error={errors.note} />
        {add.isError && <ErrorState error={add.error} />}
        {saved && <p role="status" className="text-sm text-success">Đã ghi biến động kho.</p>}
        <Button className="justify-self-start" type="submit" loading={add.isPending}>Lưu biến động</Button>
      </form>
    </Card>
    <div className="grid gap-3">
      <h3 className="text-lg font-semibold">Lịch sử biến động</h3>
      {movements.isPending ? <PageSpinner /> : movements.isError ? <ErrorState error={movements.error} onRetry={() => void movements.refetch()} />
        : movements.data.content.length === 0 ? <EmptyState title="Chưa có biến động kho" /> : <>
          <div className="overflow-x-auto rounded-xl border border-border bg-surface">
            <table className="w-full min-w-[26rem] text-left text-sm">
              <thead className="border-b border-border">
                <tr><th scope="col" className="p-3">Thao tác</th><th scope="col" className="p-3">Số lượng</th>
                  <th scope="col" className="p-3">Thời điểm</th><th scope="col" className="p-3">Ghi chú</th></tr>
              </thead>
              <tbody className="divide-y divide-border">
                {movements.data.content.map((item) => <tr key={item.id}>
                  <td className="p-3">{movementLabels[item.type]}</td>
                  <td className="p-3 tabular-nums">{item.quantity}</td>
                  <td className="p-3 whitespace-nowrap">{formatDateTime(item.createdAt)}</td>
                  <td className="p-3 break-words">{item.note ?? item.referenceId ?? '—'}</td>
                </tr>)}
              </tbody>
            </table>
          </div>
          <Pagination page={movements.data.page.number} totalPages={movements.data.page.totalPages} onChange={setPage} />
        </>}
    </div>
  </section>
}
