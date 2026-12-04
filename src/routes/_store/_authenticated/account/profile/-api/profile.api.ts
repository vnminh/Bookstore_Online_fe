import { http } from '@/shared/api/http'
import type { Address, AddressRequest, Profile, UpdateProfileRequest } from '../-dto/profile.dto'

export async function getProfile(): Promise<Profile> {
  const { data } = await http.get<Profile>('/profile')
  return data
}

export async function updateProfile(request: UpdateProfileRequest): Promise<Profile> {
  const { data } = await http.put<Profile>('/profile', request)
  return data
}

export async function addAddress(request: AddressRequest): Promise<Address> {
  const { data } = await http.post<Address>('/profile/addresses', request)
  return data
}

export async function updateAddress(id: string, request: AddressRequest): Promise<Profile> {
  const { data } = await http.put<Profile>(`/profile/addresses/${id}`, request)
  return data
}

export async function setDefaultAddress(id: string): Promise<Profile> {
  const { data } = await http.put<Profile>(`/profile/addresses/${id}/default`)
  return data
}

export async function deleteAddress(id: string): Promise<void> {
  await http.delete(`/profile/addresses/${id}`)
}
