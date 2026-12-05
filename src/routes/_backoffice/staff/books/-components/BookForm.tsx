import { useQuery } from '@tanstack/react-query'
import { useState, type FormEvent } from 'react'
import { getFieldErrors } from '@/shared/api/types'
import { catalogLookupOptions } from '@/shared/catalog/catalog-lookups'
import { Button } from '@/shared/components/ui/Button'
import { Card } from '@/shared/components/ui/Card'
import { ErrorState } from '@/shared/components/ui/ErrorState'
import { Input } from '@/shared/components/ui/Input'
import { Select } from '@/shared/components/ui/Select'
import { PageSpinner } from '@/shared/components/ui/Spinner'
import { Textarea } from '@/shared/components/ui/Textarea'
import type { CatalogBook, NamedCatalogItem } from '@/shared/dto/catalog'
import type { BookInput } from '../-dto/staff-books.dto'
import { toCatalogSlug } from './catalog-slug'

interface BookFormProps {
  book?: CatalogBook
  pending: boolean
  error: unknown
  onSave: (input: BookInput) => void
}

function Choices({
  label, name, options, selected,
}: { label: string; name: string; options: NamedCatalogItem[]; selected: NamedCatalogItem[] }) {
  const ids = new Set(selected.map((item) => item.id))
  return (
    <fieldset className="grid gap-2 rounded-lg border border-border p-3">
      <legend className="px-1 text-sm font-medium">{label}</legend>
      {options.length === 0 && <p className="text-sm text-muted-foreground">Chưa có dữ liệu để chọn.</p>}
      <div className="grid max-h-40 gap-2 overflow-auto text-sm">
        {options.map((item) => <label key={item.id} className="flex items-center gap-2">
          <input type="checkbox" name={name} value={item.id} defaultChecked={ids.has(item.id)} className="accent-primary" />
          {item.name}
        </label>)}
      </div>
    </fieldset>
  )
}

export function BookForm({ book, pending, error, onSave }: BookFormProps) {
  const authors = useQuery(catalogLookupOptions('authors'))
  const publishers = useQuery(catalogLookupOptions('publishers'))
  const categories = useQuery(catalogLookupOptions('categories'))
  const [title, setTitle] = useState(book?.title ?? '')
  const [slug, setSlug] = useState(book?.slug ?? '')
  const [customSlug, setCustomSlug] = useState(Boolean(book))
  const [priceError, setPriceError] = useState<string>()
  const fieldErrors = getFieldErrors(error)
  const lookupError = authors.error ?? publishers.error ?? categories.error

  if (lookupError) return <ErrorState error={lookupError} onRetry={() => {
    void Promise.all([authors.refetch(), publishers.refetch(), categories.refetch()])
  }} />
  if (!authors.data || !publishers.data || !categories.data) return <PageSpinner />

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const text = (key: string) => String(form.get(key) ?? '').trim()
    const number = (key: string) => text(key) === '' ? null : Number(text(key))
    const price = Number(text('price'))
    if (!Number.isSafeInteger(price) || price <= 0) {
      setPriceError('Nhập giá nguyên VND lớn hơn 0.')
      return
    }
    setPriceError(undefined)
    onSave({
      isbn: text('isbn'),
      title: title.trim(),
      slug: slug.trim(),
      price,
      description: text('description') || null,
      coverUrl: text('coverUrl') || null,
      publisherId: text('publisherId') || null,
      publishYear: number('publishYear'),
      pages: number('pages'),
      authorIds: form.getAll('authorIds').map(String),
      categoryIds: form.getAll('categoryIds').map(String),
    })
  }

  return <Card>
    <form onSubmit={handleSubmit} className="grid gap-4">
      <fieldset disabled={pending} className="grid min-w-0 gap-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <Input id="book-title" name="title" label="Tên sách" value={title} required maxLength={255} error={fieldErrors.title}
            onChange={(event) => {
              const title = event.target.value
              setTitle(title)
              if (!customSlug) setSlug(toCatalogSlug(title))
            }} />
          <Input id="book-slug" name="slug" label="Đường dẫn (slug)" value={slug} required pattern="[a-z0-9]+(-[a-z0-9]+)*"
            maxLength={280} error={fieldErrors.slug} onChange={(event) => { setCustomSlug(true); setSlug(event.target.value) }} />
          <Input id="book-isbn" name="isbn" label="ISBN" defaultValue={book?.isbn} required maxLength={20} error={fieldErrors.isbn} />
          <Input id="book-price" name="price" label="Giá bán (₫)" type="number" min={1} step={1} required
            defaultValue={book?.price} error={priceError ?? fieldErrors.price} />
          <Select id="book-publisher" name="publisherId" label="Nhà xuất bản" defaultValue={book?.publisher?.id ?? ''}>
            <option value="">Chưa xác định</option>
            {publishers.data.map((publisher) => <option key={publisher.id} value={publisher.id}>{publisher.name}</option>)}
          </Select>
          <Input id="book-cover" name="coverUrl" label="Đường dẫn ảnh bìa" defaultValue={book?.coverUrl ?? ''} maxLength={500} error={fieldErrors.coverUrl} />
          <Input id="book-year" name="publishYear" label="Năm xuất bản" type="number" min={1} max={32767} step={1}
            defaultValue={book?.publishYear ?? ''} error={fieldErrors.publishYear} />
          <Input id="book-pages" name="pages" label="Số trang" type="number" min={1} max={2147483647} step={1}
            defaultValue={book?.pages ?? ''} error={fieldErrors.pages} />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <Choices label="Tác giả" name="authorIds" options={authors.data} selected={book?.authors ?? []} />
          <Choices label="Danh mục" name="categoryIds" options={categories.data} selected={book?.categories ?? []} />
        </div>
        <Textarea id="book-description" name="description" label="Mô tả" defaultValue={book?.description ?? ''} maxLength={20_000}
          error={fieldErrors.description} rows={5} />
      </fieldset>
      {error != null && <ErrorState error={error} />}
      <Button type="submit" loading={pending} className="justify-self-start">{book ? 'Lưu thay đổi' : 'Thêm sách'}</Button>
    </form>
  </Card>
}
