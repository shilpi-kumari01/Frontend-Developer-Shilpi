import { useQuery } from '@tanstack/react-query';
import { mockApi } from '@/lib/mockApi';

export function useDashboardStats() {
  return useQuery({
    queryKey: ['dashboard-stats'],
    queryFn: mockApi.getDashboardStats,
  });
}
