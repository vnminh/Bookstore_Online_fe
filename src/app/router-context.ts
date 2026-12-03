import type { QueryClient } from '@tanstack/react-query'
import type { AuthContextValue } from '@/shared/auth/auth-context'

/** Dữ liệu mọi route đọc được trong beforeLoad / loader qua `context`. */
export interface RouterContext {
  auth: AuthContextValue
  queryClient: QueryClient
}
