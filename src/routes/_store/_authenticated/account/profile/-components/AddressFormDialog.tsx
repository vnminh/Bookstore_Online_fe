import { useState, type FormEvent } from 'react'
import { getFieldErrors } from '@/shared/api/types'
import { Button } from '@/shared/components/ui/Button'
import { Dialog } from '@/shared/components/ui/Dialog'
import { ErrorState } from '@/shared/components/ui/ErrorState'
import { Input } from '@/shared/components/ui/Input'
import type { Address } from '../-dto/profile.dto'
import { useSaveAddress } from '../-hooks/useProfile'

interface AddressFormDialogProps {
  open: boolean
  onClose: () => void
  /** Có = sửa địa chỉ này; không = thêm mới. */
  address?: Address
  /** Đã có địa chỉ khác chưa: địa chỉ đầu tiên luôn tự là mặc định nên không cần hỏi. */
  hasOtherAddresses: boolean
}

export function AddressFormDialog({ open, onClose, address, hasOtherAddresses }: AddressFormDialogProps) {
  return (
    <Dialog
      open={open}
      onClose={onClose}
      title={address ? 'Sửa địa chỉ' : 'Thêm địa chỉ'}
      description="Địa chỉ dùng để giao hàng. Đơn đã đặt giữ nguyên địa chỉ lúc đặt."
    >
      <AddressForm address={address} hasOtherAddresses={hasOtherAddresses} onDone={onClose} />
    </Dialog>
  )
}

function AddressForm({ address, hasOtherAddresses, onDone }: { address?: Address; hasOtherAddresses: boolean; onDone: () => void }) {
  const save = useSaveAddress()
  const [receiverName, setReceiverName] = useState(address?.receiverName ?? '')
  const [receiverPhone, setReceiverPhone] = useState(address?.receiverPhone ?? '')
  const [province, setProvince] = useState(address?.province ?? '')
  const [district, setDistrict] = useState(address?.district ?? '')
  const [ward, setWard] = useState(address?.ward ?? '')
  const [street, setStreet] = useState(address?.street ?? '')
  const [makeDefault, setMakeDefault] = useState(false)
  const fieldErrors = getFieldErrors(save.error)

  function handleSubmit(event: FormEvent) {
    event.preventDefault()
    save.mutate(
      {
        id: address?.id,
        request: {
          receiverName: receiverName.trim(),
          receiverPhone: receiverPhone.trim(),
          province: province.trim(),
          district: district.trim(),
          ward: ward.trim(),
          street: street.trim(),
          isDefault: address ? undefined : makeDefault,
        },
      },
      { onSuccess: onDone },
    )
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-4">
      <Input
        id="address-name"
        label="Tên người nhận"
        required
        maxLength={150}
        value={receiverName}
        onChange={(event) => setReceiverName(event.target.value)}
        error={fieldErrors.receiverName}
      />
      <Input
        id="address-phone"
        label="Số điện thoại người nhận"
        type="tel"
        required
        value={receiverPhone}
        onChange={(event) => setReceiverPhone(event.target.value)}
        error={fieldErrors.receiverPhone}
      />
      <div className="grid gap-4 sm:grid-cols-2">
        <Input
          id="address-province"
          label="Tỉnh / thành phố"
          required
          maxLength={100}
          value={province}
          onChange={(event) => setProvince(event.target.value)}
          error={fieldErrors.province}
        />
        <Input
          id="address-district"
          label="Quận / huyện"
          required
          maxLength={100}
          value={district}
          onChange={(event) => setDistrict(event.target.value)}
          error={fieldErrors.district}
        />
      </div>
      <Input
        id="address-ward"
        label="Phường / xã"
        required
        maxLength={100}
        value={ward}
        onChange={(event) => setWard(event.target.value)}
        error={fieldErrors.ward}
      />
      <Input
        id="address-street"
        label="Số nhà, tên đường"
        required
        maxLength={255}
        value={street}
        onChange={(event) => setStreet(event.target.value)}
        error={fieldErrors.street}
      />
      {!address && hasOtherAddresses && (
        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={makeDefault}
            onChange={(event) => setMakeDefault(event.target.checked)}
            className="size-4 accent-primary"
          />
          Đặt làm địa chỉ mặc định
        </label>
      )}
      {save.isError && Object.keys(fieldErrors).length === 0 && <ErrorState error={save.error} />}
      <div className="flex flex-wrap justify-end gap-2">
        <Button variant="outline" onClick={onDone} disabled={save.isPending}>
          Hủy bỏ
        </Button>
        <Button type="submit" loading={save.isPending}>
          {address ? 'Lưu địa chỉ' : 'Thêm địa chỉ'}
        </Button>
      </div>
    </form>
  )
}
