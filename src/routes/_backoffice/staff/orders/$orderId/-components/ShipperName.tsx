import { useShippers } from '../../-hooks/useStaffOrders'

/** Email shipper theo id (lấy từ danh sách shipper đang hoạt động). */
export function ShipperName({ shipperId }: { shipperId: string }) {
  const shippers = useShippers()
  const shipper = shippers.data?.find((s) => s.id === shipperId)
  return <>{shipper ? shipper.email : `Mã ${shipperId.slice(0, 8)}`}</>
}
