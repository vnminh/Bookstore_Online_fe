import { queryOptions } from '@tanstack/react-query'
import { http } from '@/shared/api/http'
import type { CatalogAuthor, CatalogCategory, NamedCatalogItem } from '@/shared/dto/catalog'

export type ReferenceKind = 'authors' | 'publishers' | 'categories'

export interface CatalogLookup {
  authors: CatalogAuthor
  publishers: NamedCatalogItem
  categories: CatalogCategory
}

export const lookupKeys = {
  list: (kind: ReferenceKind) => ['catalog-lookups', kind] as const,
}

export function catalogLookupOptions<K extends ReferenceKind>(kind: K) {
  return queryOptions({
    queryKey: lookupKeys.list(kind),
    queryFn: async () => (await http.get<CatalogLookup[K][]>(`/${kind}`)).data,
  })
}
