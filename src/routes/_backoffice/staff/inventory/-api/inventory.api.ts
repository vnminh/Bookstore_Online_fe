import { http } from '@/shared/api/http'
import type { PageResponse } from '@/shared/api/types'
import type { CatalogBook } from '@/shared/dto/catalog'
import type { Movement, MovementInput, StockLevel } from '../-dto/inventory.dto'

export async function findBooks(q: string, page: number) {
  return (await http.get<PageResponse<CatalogBook>>('/staff/books', { params: { q, page, size: 10 } })).data
}
export async function getStock(bookId: string) {
  return (await http.get<StockLevel>(`/staff/inventory/${bookId}`)).data
}
export async function getMovements(bookId: string, page: number) {
  return (await http.get<PageResponse<Movement>>(`/staff/inventory/${bookId}/movements`, { params: { page } })).data
}
export async function addMovement(bookId: string, input: MovementInput) {
  return (await http.post<StockLevel>(`/staff/inventory/${bookId}/movements`, input)).data
}
