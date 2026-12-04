import { useState } from 'react'
import { Badge } from '@/shared/components/ui/Badge'
import { Button } from '@/shared/components/ui/Button'
import { Card } from '@/shared/components/ui/Card'
import { ConfirmDialog } from '@/shared/components/ui/Dialog'
import { EmptyState } from '@/shared/components/ui/EmptyState'
import { ErrorState } from '@/shared/components/ui/ErrorState'
import { cn } from '@/shared/lib/cn'
import { MAX_ADDRESSES, type Address } from '../-dto/profile.dto'
import { useDeleteAddress, useSetDefaultAddress } from '../-hooks/useProfile'
import { AddressFormDialog } from './AddressFormDialog'

/** undefined = đóng; 'new' = thêm; Address = đang sửa địa chỉ đó. */
type FormTarget = undefined | 'new' | Address

export function AddressBook({ addresses }: { addresses: Address[] }) {
  const [formTarget, setFormTarget] = useState<FormTarget>()
  const [toDelete, setToDelete] = useState<Address>()
  const setDefault = useSetDefaultAddress()
  const remove = useDeleteAddress()
  const full = addresses.length >= MAX_ADDRESSES

  return (
    <section className="grid gap-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div className="grid gap-1">
          <h2 className="text-xl">Sổ địa chỉ</h2>
          <p className="text-sm text-muted-foreground tabular-nums">
            {addresses.length} / {MAX_ADDRESSES} địa chỉ
          </p>
        </div>
        <Button onClick={() => setFormTarget('new')} disabled={full}>
          Thêm địa chỉ
        </Button>
      </div>

      {setDefault.isError && <ErrorState error={setDefault.error} />}

      {addresses.length === 0 ? (
        <EmptyState
          title="Chưa có địa chỉ nhận hàng"
          description="Thêm địa chỉ để chọn nhanh khi đặt hàng."
          action={<Button onClick={() => setFormTarget('new')}>Thêm địa chỉ đầu tiên</Button>}
        />
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2">
          {addresses.map((address) => (
            <li key={address.id}>
              <Card className={cn('grid h-full content-between gap-4 p-4', address.isDefault && 'border-primary')}>
                <div className="grid gap-1 text-sm">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="font-semibold">{address.receiverName}</p>
                    {address.isDefault && <Badge tone="info">Mặc định</Badge>}
                  </div>
                  <p className="text-muted-foreground tabular-nums">{address.receiverPhone}</p>
                  <p>
                    {address.street}, {address.ward}, {address.district}, {address.province}
                  </p>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border pt-3">
                  {address.isDefault ? (
                    <p className="text-xs text-muted-foreground">Địa chỉ mặc định</p>
                  ) : (
                    <Button
                      variant="ghost"
                      size="sm"
                      loading={setDefault.isPending && setDefault.variables === address.id}
                      onClick={() => setDefault.mutate(address.id)}
                    >
                      Đặt làm mặc định
                    </Button>
                  )}
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" onClick={() => setFormTarget(address)}>
                      Sửa
                    </Button>
                    <Button variant="danger" size="sm" onClick={() => setToDelete(address)}>
                      Xóa
                    </Button>
                  </div>
                </div>
              </Card>
            </li>
          ))}
        </ul>
      )}

      <AddressFormDialog
        open={formTarget !== undefined}
        onClose={() => setFormTarget(undefined)}
        address={typeof formTarget === 'object' ? formTarget : undefined}
        hasOtherAddresses={addresses.length > 0}
      />

      <ConfirmDialog
        open={toDelete !== undefined}
        onClose={() => {
          setToDelete(undefined)
          remove.reset()
        }}
        title="Xóa địa chỉ này?"
        description={
          toDelete
            ? `${toDelete.receiverName} · ${toDelete.street}, ${toDelete.district}. Đơn đã đặt không bị ảnh hưởng.`
            : undefined
        }
        confirmLabel="Xóa địa chỉ"
        tone="danger"
        pending={remove.isPending}
        error={remove.error ?? undefined}
        onConfirm={() => {
          if (toDelete) remove.mutate(toDelete.id, { onSuccess: () => setToDelete(undefined) })
        }}
      />
    </section>
  )
}
