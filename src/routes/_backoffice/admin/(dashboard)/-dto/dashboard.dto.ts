import type { OrderStatus } from '@/shared/dto/status'

/** GET /admin/dashboard. Tiền là VND. */
export interface Dashboard {
  /** Kỳ áp dụng cho doanh thu, sách bán chạy, tiền đã nộp; ngày theo giờ Việt Nam, tính cả hai đầu. */
  range: { from: string; to: string; start: string; end: string; zone: string }
  /** Đơn đã giao trong kỳ. `subtotal` là tiền sách, `total` gồm phí giao (tiền thu COD). */
  revenue: { orderCount: number; subtotal: number; total: number }
  /** Số đơn hiện có theo trạng thái (toàn bộ, không theo kỳ). */
  ordersByStatus: Record<OrderStatus, number>
  bestSellers: BestSeller[]
  cash: {
    /** Shipper đã thu nhưng chưa nộp về (hiện tại). */
    outstandingCount: number
    outstandingAmount: number
    /** Đã nộp về trong kỳ. */
    remittedCount: number
    remittedAmount: number
    outstandingByShipper: ShipperCash[]
  }
  generatedAt: string
}

export interface BestSeller {
  bookId: string
  /** Tên sách lúc đặt. */
  title: string
  quantity: number
  revenue: number
}

export interface ShipperCash {
  shipperId: string
  count: number
  amount: number
}

/** GET /staff/shippers (ordering): shipper đang hoạt động, chỉ có email. */
export interface ShipperOption {
  id: string
  email: string
}

/** Ngày dạng yyyy-MM-dd, tính cả hai đầu. Bỏ trống = 30 ngày gần nhất (backend tự tính). */
export interface DashboardParams {
  from?: string
  to?: string
}
