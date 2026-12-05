import type { ReviewStatus } from '@/shared/dto/status'

export interface ReviewContent {
  rating: number
  comment: string | null
}

export interface PublicReview extends ReviewContent {
  id: string
  createdAt: string
}

export interface CustomerReview extends ReviewContent {
  id: string
  status: ReviewStatus
}

export interface StaffReview extends PublicReview {
  bookId: string
  userId: string
  orderLineId: string
  status: ReviewStatus
  hiddenBy: string | null
  hiddenReason: string | null
  hiddenAt: string | null
  updatedAt: string
}
