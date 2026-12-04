const POINTS = [
  { title: 'Trả tiền khi nhận hàng', text: 'Thanh toán tiền mặt cho shipper, không cần thẻ.' },
  { title: 'Theo dõi đơn hàng', text: 'Xem đơn đang ở bước nào, từ lúc đặt đến lúc giao.' },
  { title: 'Lưu địa chỉ nhận hàng', text: 'Thêm nhiều địa chỉ và chọn nhanh khi đặt sách.' },
]

/** Cột giới thiệu bên cạnh form đăng nhập / đăng ký. Ẩn trên màn hình nhỏ để form lên trước. */
export function AuthAside() {
  return (
    <aside className="hidden gap-5 lg:grid" aria-label="Lợi ích của tài khoản">
      <h2 className="text-xl">Vì sao nên có tài khoản</h2>
      <ul className="grid gap-4">
        {POINTS.map((point) => (
          <li key={point.title} className="grid gap-0.5 border-l-2 border-primary pl-4">
            <p className="font-semibold">{point.title}</p>
            <p className="text-sm text-muted-foreground">{point.text}</p>
          </li>
        ))}
      </ul>
    </aside>
  )
}
