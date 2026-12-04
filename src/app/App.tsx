import { QueryClientProvider } from '@tanstack/react-query'
import { RouterProvider } from '@tanstack/react-router'
import { useEffect } from 'react'
import { AuthProvider } from '@/shared/auth/AuthProvider'
import { useAuth } from '@/shared/auth/useAuth'
import { PageSpinner } from '@/shared/components/ui/Spinner'
import { queryClient } from './query-client'
import { router } from './router'

function RouterWithAuth() {
  const auth = useAuth()

  // Đăng nhập / đăng xuất thì chạy lại beforeLoad (kiểm tra quyền) của các route
  // Không chạy khi còn 'loading': lúc đó RouterProvider chưa được gắn context nên beforeLoad sẽ không thấy `auth`.
  const ready = auth.status !== 'loading'
  useEffect(() => {
    if (ready) void router.invalidate()
  }, [auth.user, ready])

  if (auth.status === 'loading') return <PageSpinner />
  return <RouterProvider router={router} context={{ auth }} />
}

export function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <RouterWithAuth />
      </AuthProvider>
    </QueryClientProvider>
  )
}
