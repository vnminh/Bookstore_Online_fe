import { createRouter } from '@tanstack/react-router'
import { PageSpinner } from '@/shared/components/ui/Spinner'
import { routeTree } from '@/routeTree.gen'
import { queryClient } from './query-client'

export const router = createRouter({
  routeTree,
  // auth được truyền thật ở <RouterProvider context> trong App.tsx
  context: { auth: undefined!, queryClient },
  defaultPreload: 'intent', // tải trước trang khi rê chuột vào link
  defaultPendingComponent: PageSpinner,
  scrollRestoration: true,
})

// Đăng ký để <Link to>, useNavigate, useParams... được kiểm tra kiểu theo cây route
declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router
  }
}
