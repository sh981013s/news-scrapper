import axios from 'axios'
import { NewsArticle, NewsAdapter } from './types'

interface GoogleNewsArticle {
  title: string
  description?: string
  url: string
  urlToImage?: string
  publishedAt: string
  source: {
    name: string
  }
  content?: string
}

interface GoogleNewsResponse {
  articles: GoogleNewsArticle[]
}

class GoogleNewsAdapter implements NewsAdapter<GoogleNewsResponse> {
  private apiKey: string

  constructor() {
    this.apiKey = import.meta.env.VITE_GOOGLE_NEWS_API_KEY || ''
  }

  transform(response: GoogleNewsResponse): NewsArticle[] {
    return response.articles.map((article, index) => ({
      id: `google-${Date.now()}-${index}`,
      title: article.title || 'No title',
      description: article.description || '',
      content: article.content || article.description || '',
      imageUrl: article.urlToImage,
      source: article.source?.name || 'Google News',
      publishedAt: new Date(article.publishedAt),
      url: article.url,
    }))
  }

  async fetchNews(query: string = 'korea', count: number = 100): Promise<GoogleNewsResponse> {
    try {
      const response = await axios.get('https://newsapi.org/v2/everything', {
        params: {
          q: query,
          language: 'ko',
          pageSize: Math.min(count, 100),
          sortBy: 'publishedAt',
          apiKey: this.apiKey,
        },
      })
      return { articles: response.data.articles || [] }
    } catch (error) {
      console.error('Google News API error:', error)
      throw error
    }
  }
}

export const googleAdapter = new GoogleNewsAdapter()
