import { useShippers } from '../-hooks/usePayments'

/** Email shipper theo id. Shipper đã bị khóa không còn trong danh sách thì hiện mã rút gọn. */
export function ShipperEmail({ shipperId }: { shipperId: string }) {
  const shippers = useShippers()
  const shipper = shippers.data?.find((s) => s.id === shipperId)
  return <>{shipper ? shipper.email : `Mã ${shipperId.slice(0, 8)}`}</>
}
