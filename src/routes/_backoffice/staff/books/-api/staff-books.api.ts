import { http } from '@/shared/api/http'
import type { PageResponse } from '@/shared/api/types'
import type { CatalogLookup, ReferenceKind } from '@/shared/catalog/catalog-lookups'
import type { CatalogBook } from '@/shared/dto/catalog'
import type { BookInput, ReferenceInput, StaffBookSearch } from '../-dto/staff-books.dto'

const path = '/staff/books'

export async function listStaffBooks(params: StaffBookSearch) {
  return (await http.get<PageResponse<CatalogBook>>(path, { params })).data
}

export async function getStaffBook(id: string) {
  return (await http.get<CatalogBook>(`${path}/${id}`)).data
}

export async function saveStaffBook(input: BookInput, id?: string) {
  return id
    ? (await http.put<CatalogBook>(`${path}/${id}`, input)).data
    : (await http.post<CatalogBook>(path, input)).data
}

export async function setBookVisibility(id: string, visible: boolean) {
  return (await http.put<CatalogBook>(`${path}/${id}/visibility`, { visible })).data
}

export async function saveReference<K extends ReferenceKind>(kind: K, input: ReferenceInput, id?: string) {
  const path = `/staff/${kind}`
  return id
    ? (await http.put<CatalogLookup[K]>(`${path}/${id}`, input)).data
    : (await http.post<CatalogLookup[K]>(path, input)).data
}

export async function deleteReference(kind: ReferenceKind, id: string) {
  await http.delete(`/staff/${kind}/${id}`)
}
