import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { lookupKeys, type ReferenceKind } from '@/shared/catalog/catalog-lookups'
import { storeBooksKey } from '@/shared/catalog/store-books'
import { deleteReference, getStaffBook, listStaffBooks, saveReference, saveStaffBook, setBookVisibility } from '../-api/staff-books.api'
import type { BookInput, ReferenceInput, StaffBookSearch } from '../-dto/staff-books.dto'

export const staffBookKeys = {
  all: ['staff-books'] as const,
  list: (search: StaffBookSearch) => ['staff-books', 'list', search] as const,
  detail: (id: string) => ['staff-books', 'detail', id] as const,
}

export function useStaffBooks(search: StaffBookSearch) {
  return useQuery({ queryKey: staffBookKeys.list(search), queryFn: () => listStaffBooks(search) })
}

export function useStaffBook(id: string) {
  return useQuery({ queryKey: staffBookKeys.detail(id), queryFn: () => getStaffBook(id) })
}

function useCatalogRefresh() {
  const client = useQueryClient()
  return () => Promise.all([
    client.invalidateQueries({ queryKey: staffBookKeys.all }),
    client.invalidateQueries({ queryKey: storeBooksKey }),
  ])
}

export function useSaveStaffBook(id?: string) {
  const refresh = useCatalogRefresh()
  return useMutation({ mutationFn: (input: BookInput) => saveStaffBook(input, id), onSuccess: refresh })
}

export function useBookVisibility() {
  const refresh = useCatalogRefresh()
  return useMutation({
    mutationFn: ({ id, visible }: { id: string; visible: boolean }) => setBookVisibility(id, visible),
    onSuccess: refresh,
  })
}

export function useReferenceMutations(kind: ReferenceKind) {
  const client = useQueryClient()
  const refresh = useCatalogRefresh()
  const onSuccess = () => Promise.all([
    client.invalidateQueries({ queryKey: lookupKeys.list(kind) }),
    refresh(),
  ])
  const save = useMutation({
    mutationFn: ({ input, id }: { input: ReferenceInput; id?: string }) => saveReference(kind, input, id),
    onSuccess,
  })
  const remove = useMutation({ mutationFn: (id: string) => deleteReference(kind, id), onSuccess })
  return { save, remove }
}
