import axios from 'axios'
import { NewsArticle, NewsAdapter } from './types'

interface TrendsArticle {
  id: string
  title: string
  description: string
  content: string
  url: string
  imageUrl?: string
  source: string
  publishedAt: string
  keyword?: string
  traffic?: string
}

interface TrendsResponse {
  articles: TrendsArticle[]
}

class TrendsAdapter implements NewsAdapter<TrendsResponse> {
  transform(response: TrendsResponse): NewsArticle[] {
    return response.articles.map((article) => ({
      id: article.id,
      title: article.title,
      description: article.description,
      content: article.content || article.description,
      imageUrl: article.imageUrl,
      source: `🔥 ${article.keyword || article.source}`,
      publishedAt: new Date(article.publishedAt),
      url: article.url,
    }))
  }

  async fetchNews(query?: string, count: number = 100): Promise<TrendsResponse> {
    try {
      // Vercel 서버리스 함수를 통해 호출
      const response = await axios.get('/api/trends', {
        params: {
          geo: 'KR',
        },
      })
      return response.data
    } catch (error) {
      console.error('Google Trends API error:', error)
      throw error
    }
  }
}

export const trendsAdapter = new TrendsAdapter()
