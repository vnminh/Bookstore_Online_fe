import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { storeBooksKey } from '@/shared/catalog/store-books'
import type { ReviewStatus } from '@/shared/dto/status'
import {
  getCustomerReview,
  listBookReviews,
  listStaffReviews,
  moderateReview,
  saveCustomerReview,
} from './review.api'
import type { ReviewContent } from './review.dto'

const reviewsKey = ['reviews'] as const

export function useBookReviews(bookId: string, page: number) {
  return useQuery({
    queryKey: [...reviewsKey, 'book', bookId, page],
    queryFn: () => listBookReviews(bookId, page),
  })
}

export function useCustomerReview(accountId: string, orderLineId: string) {
  return useQuery({
    queryKey: [...reviewsKey, 'customer', accountId, orderLineId],
    queryFn: () => getCustomerReview(orderLineId),
  })
}

export function useSaveCustomerReview(orderLineId: string) {
  const client = useQueryClient()
  return useMutation({
    mutationFn: ({ content, editing }: { content: ReviewContent; editing: boolean }) =>
      saveCustomerReview(orderLineId, content, editing),
    onSuccess: () => Promise.all([
      client.invalidateQueries({ queryKey: reviewsKey }),
      client.invalidateQueries({ queryKey: storeBooksKey }),
    ]),
  })
}

export function useStaffReviews(page: number, status?: ReviewStatus) {
  return useQuery({
    queryKey: [...reviewsKey, 'staff', page, status],
    queryFn: () => listStaffReviews(page, status),
  })
}

export function useModerateReview() {
  const client = useQueryClient()
  return useMutation({
    mutationFn: ({ id, action, reason }: { id: string; action: 'hide' | 'show'; reason: string }) =>
      moderateReview(id, action, reason),
    onSuccess: () => Promise.all([
      client.invalidateQueries({ queryKey: reviewsKey }),
      client.invalidateQueries({ queryKey: storeBooksKey }),
    ]),
  })
}
