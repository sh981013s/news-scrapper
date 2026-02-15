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
    return response.articles.map((article, index) => {
      // NewsAPI free tier는 콘텐츠를 잘라서 제공하므로 정리
      let content = article.content || article.description || ''
      // "[+4054 chars]" 같은 부분 제거
      content = content.replace(/\[\+\d+\s+chars\]$/i, '').trim()

      return {
        id: `google-${Date.now()}-${index}`,
        title: article.title || 'No title',
        description: article.description || '',
        content: content || '전체 내용을 보려면 원문 링크를 클릭하세요.',
        imageUrl: article.urlToImage,
        source: article.source?.name || 'NewsAPI',
        publishedAt: new Date(article.publishedAt),
        url: article.url,
      }
    })
  }

  async fetchNews(query: string = '', count: number = 100): Promise<GoogleNewsResponse> {
    try {
      // top-headlines 엔드포인트로 한국의 인기 뉴스 가져오기
      const response = await axios.get('https://newsapi.org/v2/top-headlines', {
        params: {
          country: 'kr',
          pageSize: Math.min(count, 100),
          apiKey: this.apiKey,
        },
      })
      return { articles: response.data.articles || [] }
    } catch (error) {
      console.error('NewsAPI error:', error)
      throw error
    }
  }
}

export const googleAdapter = new GoogleNewsAdapter()
