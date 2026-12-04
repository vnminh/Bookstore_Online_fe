import { http } from '@/shared/api/http'
import type { PageResponse } from '@/shared/api/types'
import type { Role } from '@/shared/auth/auth.dto'
import type { AccountListParams, AccountSummary, CreateAccountRequest } from '../-dto/admin-accounts.dto'

export async function listAccounts(params: AccountListParams): Promise<PageResponse<AccountSummary>> {
  const { data } = await http.get<PageResponse<AccountSummary>>('/admin/accounts', { params })
  return data
}

export async function createAccount(request: CreateAccountRequest): Promise<AccountSummary> {
  const { data } = await http.post<AccountSummary>('/admin/accounts', request)
  return data
}

export async function lockAccount(id: string, reason: string): Promise<AccountSummary> {
  const { data } = await http.post<AccountSummary>(`/admin/accounts/${id}/lock`, { reason })
  return data
}

export async function unlockAccount(id: string): Promise<AccountSummary> {
  const { data } = await http.post<AccountSummary>(`/admin/accounts/${id}/unlock`)
  return data
}

export async function changeAccountRole(id: string, role: Role): Promise<AccountSummary> {
  const { data } = await http.put<AccountSummary>(`/admin/accounts/${id}/role`, { role })
  return data
}
