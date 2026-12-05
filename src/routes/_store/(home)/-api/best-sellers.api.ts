import { http } from '@/shared/api/http'
import type { BestSeller } from '../-dto/best-seller.dto'

/** Công khai, không cần đăng nhập. {@code days} bỏ trống là tính mọi thời gian. */
export async function listBestSellers(params: { limit?: number; days?: number }) {
  return (await http.get<BestSeller[]>('/books/best-sellers', { params })).data
}
