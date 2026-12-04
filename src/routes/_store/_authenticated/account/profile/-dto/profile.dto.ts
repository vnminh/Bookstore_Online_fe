/** Khớp ProfileView / AddressView của backend (module profile). */
export interface Address {
  id: string
  receiverName: string
  receiverPhone: string
  province: string
  district: string
  ward: string
  street: string
  isDefault: boolean
}

export interface Profile {
  id: string
  accountId: string
  fullName: string
  phone: string | null
  birthday: string | null // yyyy-MM-dd
  avatarUrl: string | null
  addresses: Address[] // địa chỉ mặc định đứng đầu
}

/** PUT /profile */
export interface UpdateProfileRequest {
  fullName: string
  phone: string | null
  birthday: string | null
  avatarUrl: string | null
}

/** POST/PUT /profile/addresses. `isDefault` chỉ có tác dụng khi thêm mới. */
export interface AddressRequest {
  receiverName: string
  receiverPhone: string
  province: string
  district: string
  ward: string
  street: string
  isDefault?: boolean
}

/** Sổ địa chỉ tối đa 10 địa chỉ (backend từ chối địa chỉ thứ 11). */
export const MAX_ADDRESSES = 10
