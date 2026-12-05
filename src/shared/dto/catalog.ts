import type { BookStatus } from './status'

export interface NamedCatalogItem {
  id: string
  name: string
}

export interface CatalogAuthor extends NamedCatalogItem {
  bio: string | null
}

export interface CatalogCategory extends NamedCatalogItem {
  slug: string
  parentId: string | null
}

export interface CatalogBook {
  id: string
  isbn: string
  title: string
  slug: string
  description: string | null
  price: number
  coverUrl: string | null
  publisher: NamedCatalogItem | null
  publishYear: number | null
  pages: number | null
  status: BookStatus
  ratingAvg: number
  ratingCount: number
  createdAt: string
  updatedAt: string
  authors: NamedCatalogItem[]
  categories: NamedCatalogItem[]
}

export interface StoreBook extends CatalogBook {
  availableQuantity: number
}
