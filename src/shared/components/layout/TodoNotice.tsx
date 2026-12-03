interface TodoNoticeProps {
  owner: string
  tasks: string[]
}

/** Khung tạm cho trang chưa làm. Xóa khi trang đã có giao diện thật. */
export function TodoNotice({ owner, tasks }: TodoNoticeProps) {
  return (
    <section className="grid gap-3 rounded-xl border border-dashed border-border bg-surface p-5">
      <p className="text-sm">
        <span className="font-semibold">Chưa làm.</span>{' '}
        <span className="text-muted-foreground">Phụ trách: {owner}</span>
      </p>
      <ul className="list-disc space-y-1 pl-5 text-sm text-muted-foreground">
        {tasks.map((task) => (
          <li key={task}>{task}</li>
        ))}
      </ul>
    </section>
  )
}
