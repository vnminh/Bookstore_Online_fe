import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import type { Role } from '@/shared/auth/auth.dto'
import { changeAccountRole, createAccount, listAccounts, lockAccount, unlockAccount } from '../-api/admin-accounts.api'
import type { AccountListParams, CreateAccountRequest } from '../-dto/admin-accounts.dto'

export const adminAccountKeys = {
  all: ['admin-accounts'] as const,
  list: (params: AccountListParams) => ['admin-accounts', params] as const,
}

export function useAdminAccounts(params: AccountListParams) {
  return useQuery({
    queryKey: adminAccountKeys.list(params),
    queryFn: () => listAccounts(params),
    placeholderData: keepPreviousData, // đổi trang/bộ lọc không bị nháy trống
  })
}

function useAccountMutation<TVariables>(mutationFn: (variables: TVariables) => Promise<unknown>) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: adminAccountKeys.all }),
  })
}

export function useCreateAccount() {
  return useAccountMutation((request: CreateAccountRequest) => createAccount(request))
}

export function useLockAccount() {
  return useAccountMutation(({ id, reason }: { id: string; reason: string }) => lockAccount(id, reason))
}

export function useUnlockAccount() {
  return useAccountMutation((id: string) => unlockAccount(id))
}

export function useChangeRole() {
  return useAccountMutation(({ id, role }: { id: string; role: Role }) => changeAccountRole(id, role))
}
