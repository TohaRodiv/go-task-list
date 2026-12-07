import { useQuery } from '@tanstack/react-query'
import { healthCheck } from '../api/client'

export function useHealth() {
  return useQuery({
    queryKey: ['health'],
    queryFn: async () => {
      const { data } = await healthCheck()
      return data
    },
    refetchInterval: 30_000,
    retry: 1,
  })
}