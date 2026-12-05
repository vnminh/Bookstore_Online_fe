import { http } from '@/shared/api/http'
import type { PageResponse } from '@/shared/api/types'
import type { StoreBook } from '@/shared/dto/catalog'

export interface StoreBookSearch {
  q?: string
  categoryId?: string
  minPrice?: number
  maxPrice?: number
  inStock?: boolean
  page?: number
}

export async function listStoreBooks(params: StoreBookSearch & { size?: number }) {
  return (await http.get<PageResponse<StoreBook>>('/books', { params })).data
}

export async function getStoreBook(slug: string) {
  return (await http.get<StoreBook>(`/books/${encodeURIComponent(slug)}`)).data
}
