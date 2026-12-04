import { http } from '@/shared/api/http'
import type { Dashboard, DashboardParams, ShipperOption } from '../-dto/dashboard.dto'

export async function getDashboard({ from, to }: DashboardParams): Promise<Dashboard> {
  const { data } = await http.get<Dashboard>('/admin/dashboard', { params: { from, to, top: 10 } })
  return data
}

export async function listShippers(): Promise<ShipperOption[]> {
  const { data } = await http.get<ShipperOption[]>('/staff/shippers')
  return data
}
