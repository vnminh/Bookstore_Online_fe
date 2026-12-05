import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { storeBooksKey } from '@/shared/catalog/store-books'
import { addMovement, findBooks, getMovements, getStock } from '../-api/inventory.api'
import type { MovementInput } from '../-dto/inventory.dto'

export function useInventoryBooks(q: string, page: number) {
  return useQuery({ queryKey: ['inventory-books', q, page], queryFn: () => findBooks(q, page) })
}
export function useStock(bookId: string) {
  return useQuery({ queryKey: ['inventory', bookId, 'stock'], queryFn: () => getStock(bookId) })
}
export function useMovements(bookId: string, page: number) {
  return useQuery({ queryKey: ['inventory', bookId, 'movements', page], queryFn: () => getMovements(bookId, page) })
}
export function useAddMovement(bookId: string) {
  const client = useQueryClient()
  return useMutation({
    mutationFn: (input: MovementInput) => addMovement(bookId, input),
    onSuccess: (level) => {
      client.setQueryData(['inventory', bookId, 'stock'], level)
      return Promise.all([
        client.invalidateQueries({ queryKey: ['inventory', bookId, 'movements'] }),
        client.invalidateQueries({ queryKey: storeBooksKey }),
      ])
    },
  })
}
