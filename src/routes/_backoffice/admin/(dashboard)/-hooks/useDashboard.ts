import { keepPreviousData, useQuery } from '@tanstack/react-query'
import { getDashboard, listShippers } from '../-api/dashboard.api'
import type { DashboardParams } from '../-dto/dashboard.dto'

export const dashboardKeys = {
  overview: (params: DashboardParams) => ['admin-dashboard', params] as const,
  shippers: ['staff-shippers'] as const,
}

/** Giữ số liệu cũ khi đổi kỳ để màn hình không nháy trắng. */
export function useDashboard(params: DashboardParams) {
  return useQuery({
    queryKey: dashboardKeys.overview(params),
    queryFn: () => getDashboard(params),
    placeholderData: keepPreviousData,
  })
}

export function useShippers() {
  return useQuery({ queryKey: dashboardKeys.shippers, queryFn: listShippers, staleTime: 5 * 60_000 })
}
