import { createFileRoute } from '@tanstack/react-router'
import { PageHeader } from '@/shared/components/layout/PageHeader'
import { ErrorState } from '@/shared/components/ui/ErrorState'
import { PageSpinner } from '@/shared/components/ui/Spinner'
import { AddressBook } from './-components/AddressBook'
import { ProfileForm } from './-components/ProfileForm'
import { useProfile } from './-hooks/useProfile'

export const Route = createFileRoute('/_store/_authenticated/account/profile/')({
  component: ProfilePage,
})

function ProfilePage() {
  const profile = useProfile()

  return (
    <div className="grid gap-6">
      <PageHeader title="Hồ sơ của tôi" description="Thông tin cá nhân và địa chỉ nhận hàng." />
      {profile.isPending ? (
        <PageSpinner />
      ) : profile.isError ? (
        <ErrorState error={profile.error} onRetry={() => void profile.refetch()} />
      ) : (
        <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
          <ProfileForm key={profile.data.id} profile={profile.data} />
          <AddressBook addresses={profile.data.addresses} />
        </div>
      )}
    </div>
  )
}
