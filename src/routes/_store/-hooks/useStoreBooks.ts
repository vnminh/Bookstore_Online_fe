import { useQuery } from '@tanstack/react-query'
import { storeBooksKey } from '@/shared/catalog/store-books'
import { getStoreBook, listStoreBooks, type StoreBookSearch } from '../-api/store-books.api'

export function useStoreBooks(params: StoreBookSearch & { size?: number }) {
  return useQuery({ queryKey: [...storeBooksKey, 'list', params], queryFn: () => listStoreBooks(params) })
}

export function useStoreBook(slug: string) {
  return useQuery({ queryKey: [...storeBooksKey, 'detail', slug], queryFn: () => getStoreBook(slug) })
}
