import { cn } from '@/shared/lib/cn'

/** Ảnh bìa tỉ lệ 2:3. Không có ảnh thì vẽ bìa giả bằng tên sách. */
export function BookCover({ title, coverUrl, className }: { title: string; coverUrl: string | null; className?: string }) {
  const base = cn('aspect-[2/3] w-full rounded-md', className)
  if (coverUrl) {
    return <img src={coverUrl} alt={`Bìa sách ${title}`} loading="lazy" className={cn(base, 'object-cover')} />
  }
  return (
    <div
      className={cn(
        base,
        'flex items-end bg-primary p-3 font-heading text-sm leading-tight font-bold text-primary-foreground',
        'shadow-[inset_6px_0_0_rgb(0_0_0/0.18)]',
      )}
      aria-label={`Bìa sách ${title}`}
    >
      {title}
    </div>
  )
}
