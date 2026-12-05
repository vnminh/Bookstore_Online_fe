import { useQuery } from '@tanstack/react-query'
import { useState, type FormEvent } from 'react'
import { getFieldErrors } from '@/shared/api/types'
import { catalogLookupOptions, type CatalogLookup, type ReferenceKind } from '@/shared/catalog/catalog-lookups'
import { Button } from '@/shared/components/ui/Button'
import { ConfirmDialog, Dialog } from '@/shared/components/ui/Dialog'
import { EmptyState } from '@/shared/components/ui/EmptyState'
import { ErrorState } from '@/shared/components/ui/ErrorState'
import { Input } from '@/shared/components/ui/Input'
import { Select } from '@/shared/components/ui/Select'
import { PageSpinner } from '@/shared/components/ui/Spinner'
import { Textarea } from '@/shared/components/ui/Textarea'
import type { ReferenceInput } from '../-dto/staff-books.dto'
import { useReferenceMutations } from '../-hooks/useStaffBooks'
import { toCatalogSlug } from './catalog-slug'

const labels = { authors: 'tác giả', publishers: 'nhà xuất bản', categories: 'danh mục' } as const
type Item = CatalogLookup[ReferenceKind]

export function ReferenceManager({ kind }: { kind: ReferenceKind }) {
  const query = useQuery(catalogLookupOptions(kind))
  const { save, remove } = useReferenceMutations(kind)
  const [editing, setEditing] = useState<Item | 'new' | null>(null)
  const [deleting, setDeleting] = useState<Item | null>(null)

  if (query.isPending) return <PageSpinner />
  if (query.isError) return <ErrorState error={query.error} onRetry={() => void query.refetch()} />
  const label = labels[kind]
  const categories = query.data.flatMap((item) => 'parentId' in item ? [item] : [])

  return <section className="grid gap-3" aria-label={label}>
    <Button className="justify-self-start" onClick={() => { save.reset(); setEditing('new') }}>Thêm {label}</Button>
    {query.data.length === 0 ? <EmptyState title={`Chưa có ${label}`} /> : (
      <ul className="divide-y divide-border rounded-xl border border-border bg-surface">
        {query.data.map((item) => <li key={item.id} className="flex flex-wrap items-center justify-between gap-3 px-4 py-3">
          <div className="min-w-0 break-words">
            <p className="font-medium">{item.name}</p>
            {'slug' in item && <p className="text-sm text-muted-foreground">/{item.slug}</p>}
          </div>
          <div className="flex gap-2">
            <Button size="sm" variant="outline" onClick={() => { save.reset(); setEditing(item) }}>Sửa</Button>
            <Button size="sm" variant="ghost" onClick={() => { remove.reset(); setDeleting(item) }}>Xóa</Button>
          </div>
        </li>)}
      </ul>
    )}
    {editing !== null && <Dialog
      open onClose={() => { if (!save.isPending) setEditing(null) }}
      title={editing === 'new' ? `Thêm ${label}` : `Sửa ${label}`}
    >
      <ReferenceForm kind={kind} item={editing === 'new' ? undefined : editing}
        categories={categories} pending={save.isPending} error={save.error}
        onSave={(input) => save.mutate({ input, id: editing === 'new' ? undefined : editing.id },
          { onSuccess: () => setEditing(null) })} />
    </Dialog>}
    {deleting && <ConfirmDialog open
      title={`Xóa ${label}`}
      description={`Bạn có muốn xóa “${deleting.name}”? Mục đang được sử dụng sẽ được giữ lại.`}
      confirmLabel="Xóa" tone="danger" pending={remove.isPending} error={remove.error}
      onClose={() => { if (!remove.isPending) setDeleting(null) }}
      onConfirm={() => remove.mutate(deleting.id, { onSuccess: () => setDeleting(null) })} />}
  </section>
}

function ReferenceForm({ kind, item, categories, pending, error, onSave }: {
  kind: ReferenceKind
  item?: Item
  categories: CatalogLookup['categories'][]
  pending: boolean
  error: unknown
  onSave: (input: ReferenceInput) => void
}) {
  const category = item && 'slug' in item ? item : undefined
  const [name, setName] = useState(item?.name ?? '')
  const [slug, setSlug] = useState(category?.slug ?? '')
  const [customSlug, setCustomSlug] = useState(Boolean(category))
  const fields = getFieldErrors(error)

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const input: ReferenceInput = { name: name.trim() }
    if (kind === 'authors') input.bio = String(form.get('bio') ?? '').trim() || null
    if (kind === 'categories') {
      input.slug = slug.trim()
      input.parentId = String(form.get('parentId') ?? '') || null
    }
    onSave(input)
  }

  return <form onSubmit={submit} className="grid gap-3">
    <Input id="lookup-name" label="Tên" required maxLength={kind === 'categories' ? 100 : 150}
      value={name} error={fields.name}
      onChange={(event) => {
        setName(event.target.value)
        if (!customSlug) setSlug(toCatalogSlug(event.target.value).slice(0, 120).replace(/-$/, ''))
      }} />
    {kind === 'authors' && <Textarea id="lookup-bio" name="bio" label="Tiểu sử"
      defaultValue={item && 'bio' in item ? item.bio ?? '' : ''} error={fields.bio} maxLength={20_000} />}
    {kind === 'categories' && <>
      <Input id="lookup-slug" label="Đường dẫn (slug)" required maxLength={120} pattern="[a-z0-9]+(-[a-z0-9]+)*"
        value={slug} error={fields.slug} onChange={(event) => { setCustomSlug(true); setSlug(event.target.value) }} />
      <Select id="lookup-parent" name="parentId" label="Danh mục cha" defaultValue={category?.parentId ?? ''}>
        <option value="">Không có</option>
        {categories.filter((entry) => entry.id !== category?.id)
          .map((entry) => <option key={entry.id} value={entry.id}>{entry.name}</option>)}
      </Select>
    </>}
    {error != null && <ErrorState error={error} />}
    <Button type="submit" loading={pending} className="justify-self-start">Lưu</Button>
  </form>
}
