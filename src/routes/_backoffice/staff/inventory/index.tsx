import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import { PageHeader } from '@/shared/components/layout/PageHeader'
import { Card } from '@/shared/components/ui/Card'
import { EmptyState } from '@/shared/components/ui/EmptyState'
import type { CatalogBook } from '@/shared/dto/catalog'
import { InventoryBooks } from './-components/InventoryBooks'
import { StockDetails } from './-components/StockDetails'

export const Route = createFileRoute('/_backoffice/staff/inventory/')({
  component: InventoryPage,
})

function InventoryPage() {
  const [book, setBook] = useState<CatalogBook>()
  return (
    <div className="grid gap-6">
      <PageHeader title="Tồn kho" />
      <div className="grid items-start gap-4 lg:grid-cols-[minmax(15rem,1fr)_minmax(0,2fr)]">
        <Card><InventoryBooks selected={book?.id} onSelect={setBook} /></Card>
        {book ? <StockDetails key={book.id} book={book} />
          : <EmptyState title="Chọn một cuốn sách để xem tồn kho" />}
      </div>
    </div>
  )
}
