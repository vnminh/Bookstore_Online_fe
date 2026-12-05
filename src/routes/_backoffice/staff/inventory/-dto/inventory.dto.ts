export const manualMovements = {
  IMPORT: 'Nhập kho',
  MANUAL_OUT: 'Xuất thủ công',
  ADJUST_IN: 'Điều chỉnh tăng',
  ADJUST_OUT: 'Điều chỉnh giảm',
} as const

export const movementLabels = {
  ...manualMovements,
  SALE_OUT: 'Xuất theo đơn',
  RETURN_IN: 'Hoàn kho theo đơn',
}

export type ManualMovement = keyof typeof manualMovements
export interface MovementInput {
  type: ManualMovement
  quantity: number
  note: string | null
}
export interface StockLevel {
  bookId: string
  onHand: number
  reserved: number
  available: number
}
export interface Movement {
  id: string
  type: keyof typeof movementLabels
  quantity: number
  referenceType: string | null
  referenceId: string | null
  note: string | null
  createdBy: string | null
  createdAt: string
}
