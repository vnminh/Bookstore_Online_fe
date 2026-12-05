import type { BookStatus } from '@/shared/dto/status'

export interface StaffBookSearch {
  q?: string
  status?: BookStatus
  page?: number
}

export interface BookInput {
  isbn: string
  title: string
  slug: string
  description: string | null
  price: number
  coverUrl: string | null
  publisherId: string | null
  publishYear: number | null
  pages: number | null
  authorIds: string[]
  categoryIds: string[]
}

export interface ReferenceInput {
  name: string
  bio?: string | null
  slug?: string
  parentId?: string | null
}
