import { useQuery } from '@tanstack/react-query'
import { NewsArticle, NewsSource } from '../adapters/types'
import { naverAdapter, googleAdapter, trendsAdapter } from '../adapters'

const adapters = {
  naver: naverAdapter,
  google: googleAdapter,
  trends: trendsAdapter,
}

export const useNews = (source: NewsSource) => {
  return useQuery<NewsArticle[]>({
    queryKey: ['news', source],
    queryFn: async () => {
      const adapter = adapters[source]
      const response = await adapter.fetchNews()
      return adapter.transform(response)
    },
    staleTime: 5 * 60 * 1000,
    gcTime: 30 * 60 * 1000,
    refetchOnWindowFocus: false,
    retry: 3,
  })
}
