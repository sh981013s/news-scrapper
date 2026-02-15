export interface NewsArticle {
  id: string
  title: string
  description: string
  content: string
  imageUrl?: string
  source: string
  publishedAt: Date
  url: string
}

export interface NewsAdapter<T> {
  transform(response: T): NewsArticle[]
  fetchNews(query?: string, count?: number): Promise<T>
}

export type NewsSource = 'naver' | 'google' | 'trends'
