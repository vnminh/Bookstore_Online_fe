import { useState, type FormEvent } from 'react'
import { getFieldErrors } from '@/shared/api/types'
import { ROLE_LABEL } from '@/shared/auth/auth.dto'
import { useAuth } from '@/shared/auth/useAuth'
import { Badge } from '@/shared/components/ui/Badge'
import { Button } from '@/shared/components/ui/Button'
import { Card } from '@/shared/components/ui/Card'
import { ErrorState } from '@/shared/components/ui/ErrorState'
import { Input } from '@/shared/components/ui/Input'
import type { Profile } from '../-dto/profile.dto'
import { useUpdateProfile } from '../-hooks/useProfile'

/** Ngày hôm qua ở dạng yyyy-MM-dd: ngày sinh phải ở quá khứ. */
function yesterday(): string {
  const date = new Date(Date.now() - 24 * 60 * 60 * 1000)
  return date.toISOString().slice(0, 10)
}

export function ProfileForm({ profile }: { profile: Profile }) {
  const { user } = useAuth()
  const update = useUpdateProfile()
  const [fullName, setFullName] = useState(profile.fullName)
  const [phone, setPhone] = useState(profile.phone ?? '')
  const [birthday, setBirthday] = useState(profile.birthday ?? '')
  const [avatarUrl, setAvatarUrl] = useState(profile.avatarUrl ?? '')
  const fieldErrors = getFieldErrors(update.error)

  function handleSubmit(event: FormEvent) {
    event.preventDefault()
    update.mutate({
      fullName: fullName.trim(),
      phone: phone.trim() || null,
      birthday: birthday || null,
      avatarUrl: avatarUrl.trim() || null,
    })
  }

  return (
    <Card className="grid gap-4">
      {user && (
        <div className="flex items-center gap-3 border-b border-border pb-4">
          <span
            aria-hidden="true"
            className="grid size-12 shrink-0 place-items-center rounded-full bg-primary font-heading text-lg font-semibold text-primary-foreground"
          >
            {(profile.fullName.trim().charAt(0) || user.email.charAt(0)).toUpperCase()}
          </span>
          <div className="grid min-w-0 gap-1">
            <p className="truncate font-semibold">{profile.fullName}</p>
            <p className="truncate text-sm text-muted-foreground">{user.email}</p>
            <div>
              <Badge tone="neutral">{ROLE_LABEL[user.role]}</Badge>
            </div>
          </div>
        </div>
      )}
      <h2 className="text-xl">Thông tin cá nhân</h2>
      <form onSubmit={handleSubmit} className="grid gap-4">
        <Input
          id="profile-name"
          label="Họ và tên"
          autoComplete="name"
          required
          maxLength={150}
          value={fullName}
          onChange={(event) => setFullName(event.target.value)}
          error={fieldErrors.fullName}
        />
        <Input
          id="profile-phone"
          label="Số điện thoại"
          type="tel"
          autoComplete="tel"
          value={phone}
          onChange={(event) => setPhone(event.target.value)}
          error={fieldErrors.phone}
        />
        <Input
          id="profile-birthday"
          label="Ngày sinh"
          type="date"
          max={yesterday()}
          value={birthday}
          onChange={(event) => setBirthday(event.target.value)}
          error={fieldErrors.birthday}
        />
        <Input
          id="profile-avatar"
          label="Ảnh đại diện (đường dẫn)"
          type="url"
          placeholder="https://"
          value={avatarUrl}
          onChange={(event) => setAvatarUrl(event.target.value)}
          error={fieldErrors.avatarUrl}
        />
        {update.isError && Object.keys(fieldErrors).length === 0 && <ErrorState error={update.error} />}
        <div className="flex flex-wrap items-center gap-3">
          <Button type="submit" loading={update.isPending}>
            Lưu thay đổi
          </Button>
          {update.isSuccess && (
            <p role="status" className="text-sm text-success">
              Đã lưu.
            </p>
          )}
        </div>
      </form>
    </Card>
  )
}
