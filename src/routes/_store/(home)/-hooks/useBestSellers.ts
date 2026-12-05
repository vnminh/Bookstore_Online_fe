import { useQuery } from '@tanstack/react-query'
import { storeBooksKey } from '@/shared/catalog/store-books'
import { listBestSellers } from '../-api/best-sellers.api'

/** Nằm dưới storeBooksKey để được làm mới cùng danh sách sách (vd sau khi NVBH ẩn sách). */
export function useBestSellers(limit: number) {
  return useQuery({ queryKey: [...storeBooksKey, 'best-sellers', limit], queryFn: () => listBestSellers({ limit }) })
}
