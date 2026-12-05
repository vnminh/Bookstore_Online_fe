import { useQuery } from '@tanstack/react-query'
import { useState, type FormEvent } from 'react'
import { catalogLookupOptions } from '@/shared/catalog/catalog-lookups'
import { Button } from '@/shared/components/ui/Button'
import { Card } from '@/shared/components/ui/Card'
import { Input } from '@/shared/components/ui/Input'
import { Select } from '@/shared/components/ui/Select'
import type { StoreBookSearch } from '../../-api/store-books.api'

export function BookFilters({
  search,
  onChange,
}: {
  search: StoreBookSearch
  onChange: (search: StoreBookSearch) => void
}) {
  const categories = useQuery(catalogLookupOptions('categories'))
  const [categoryId, setCategoryId] = useState(search.categoryId ?? '')
  const [rangeError, setRangeError] = useState<string>()

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const min = String(form.get('minPrice') ?? '')
    const max = String(form.get('maxPrice') ?? '')
    const minPrice = min === '' ? undefined : Number(min)
    const maxPrice = max === '' ? undefined : Number(max)
    if ((minPrice !== undefined && !Number.isSafeInteger(minPrice)) ||
        (maxPrice !== undefined && !Number.isSafeInteger(maxPrice)) ||
        (minPrice !== undefined && maxPrice !== undefined && minPrice > maxPrice)) {
      setRangeError('Giá tối đa phải lớn hơn hoặc bằng giá tối thiểu. Nhập giá theo VND nguyên.')
      return
    }
    setRangeError(undefined)
    onChange({
      q: String(form.get('q') ?? '').trim() || undefined,
      categoryId: categoryId || undefined,
      minPrice,
      maxPrice,
      inStock: form.has('inStock') || undefined,
    })
  }

  return (
    <Card>
      <form onSubmit={submit} className="grid gap-3" aria-label="Lọc sách">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <Input id="books-q" name="q" label="Tìm sách" defaultValue={search.q} placeholder="Tên sách, tác giả, ISBN" />
          <Select id="books-category" label="Danh mục" value={categoryId}
            disabled={categories.isPending || categories.isError} onChange={(event) => setCategoryId(event.target.value)}>
            <option value="">Tất cả danh mục</option>
            {categoryId && !categories.data?.some((category) => category.id === categoryId) && (
              <option value={categoryId}>{categories.isPending ? 'Đang tải danh mục' : 'Danh mục đã chọn'}</option>
            )}
            {categories.data?.map((category) => <option key={category.id} value={category.id}>{category.name}</option>)}
          </Select>
          <Input id="books-min-price" name="minPrice" label="Giá từ (₫)" type="number" min={0} step={1} defaultValue={search.minPrice} />
          <Input id="books-max-price" name="maxPrice" label="Giá đến (₫)" type="number" min={0} step={1} defaultValue={search.maxPrice} error={rangeError} />
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <label className="flex cursor-pointer items-center gap-2 text-sm">
            <input type="checkbox" name="inStock" defaultChecked={search.inStock}
              className="size-4 accent-primary focus-visible:outline-2 focus-visible:outline-ring" />
            Chỉ xem sách còn hàng
          </label>
          <Button type="submit">Áp dụng</Button>
          <Button variant="outline" onClick={(event) => {
            event.currentTarget.form?.reset()
            setCategoryId('')
            setRangeError(undefined)
            onChange({})
          }}>Xóa bộ lọc</Button>
          {categories.isError && (
            <Button variant="ghost" onClick={() => void categories.refetch()}>Tải lại danh mục</Button>
          )}
        </div>
      </form>
    </Card>
  )
}
