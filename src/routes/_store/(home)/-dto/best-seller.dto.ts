/** GET /api/books/best-sellers (ordering): sách bán chạy theo số cuốn đã giao, nhiều nhất trước. */
export interface BestSeller {
  bookId: string
  title: string
  slug: string
  coverUrl: string | null
  price: number // VND, giá hiện tại
  soldQuantity: number
  availableQuantity: number
}
