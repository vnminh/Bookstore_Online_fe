import { QueryClient } from '@tanstack/react-query'
import { isAxiosError } from 'axios'

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 30_000,
      refetchOnWindowFocus: false,
      // Không thử lại lỗi 4xx (sai quyền, không tìm thấy...)
      retry: (failureCount, error) =>
        failureCount < 2 && !(isAxiosError(error) && (error.response?.status ?? 500) < 500),
    },
  },
})
