import { http } from '@/shared/api/http'
import type { PageResponse } from '@/shared/api/types'
import type { ReviewStatus } from '@/shared/dto/status'
import type { CustomerReview, PublicReview, ReviewContent, StaffReview } from './review.dto'

const customerPath = (orderLineId: string) => `/account/reviews/order-items/${orderLineId}`

export async function listBookReviews(bookId: string, page: number) {
  const { data } = await http.get<PageResponse<PublicReview>>('/reviews', {
    params: { bookId, page, size: 10 },
  })
  return data
}

export async function getCustomerReview(orderLineId: string) {
  const response = await http.get<CustomerReview>(customerPath(orderLineId))
  return response.status === 204 ? null : response.data
}

export async function saveCustomerReview(orderLineId: string, content: ReviewContent, editing: boolean) {
  if (editing) {
    await http.put(customerPath(orderLineId), content)
  } else {
    await http.post(customerPath(orderLineId), content)
  }
}

export async function listStaffReviews(page: number, status?: ReviewStatus) {
  const { data } = await http.get<PageResponse<StaffReview>>('/staff/reviews', { params: { page, status } })
  return data
}

export async function moderateReview(id: string, action: 'hide' | 'show', reason: string) {
  await http.put(`/staff/reviews/${id}/${action}`, { reason })
}
