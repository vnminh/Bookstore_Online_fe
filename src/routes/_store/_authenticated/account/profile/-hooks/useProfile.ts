import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { isAxiosError } from 'axios'
import { authKeys } from '@/shared/auth/auth.api'
import { addAddress, deleteAddress, getProfile, setDefaultAddress, updateAddress, updateProfile } from '../-api/profile.api'
import type { AddressRequest, UpdateProfileRequest } from '../-dto/profile.dto'

export const profileKeys = {
  detail: ['profile'] as const,
}

export function useProfile() {
  return useQuery({
    queryKey: profileKeys.detail,
    queryFn: getProfile,
    // Vừa đăng ký xong, hồ sơ được tạo bất đồng bộ nên có thể chưa có (404): thử lại vài lần
    retry: (failureCount, error) => isAxiosError(error) && error.response?.status === 404 && failureCount < 3,
    retryDelay: 700,
  })
}

export function useUpdateProfile() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (request: UpdateProfileRequest) => updateProfile(request),
    onSuccess: async () => {
      // Họ tên hiện trên thanh đầu trang nên cũng phải tải lại thông tin người dùng
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: profileKeys.detail }),
        queryClient.invalidateQueries({ queryKey: authKeys.me }),
      ])
    },
  })
}

function useAddressMutation<TVariables>(mutationFn: (variables: TVariables) => Promise<unknown>) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: profileKeys.detail }),
  })
}

/** Thêm mới (không có id) hoặc sửa (có id). */
export function useSaveAddress() {
  return useAddressMutation(({ id, request }: { id?: string; request: AddressRequest }) =>
    id ? updateAddress(id, request) : addAddress(request),
  )
}

export function useSetDefaultAddress() {
  return useAddressMutation((id: string) => setDefaultAddress(id))
}

export function useDeleteAddress() {
  return useAddressMutation((id: string) => deleteAddress(id))
}
