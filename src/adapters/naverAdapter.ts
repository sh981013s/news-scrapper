import axios from 'axios'
import { NewsArticle, NewsAdapter } from './types'

interface NaverNewsItem {
  title: string
  originallink: string
  link: string
  description: string
  pubDate: string
}

interface NaverNewsResponse {
  items: NaverNewsItem[]
}

class NaverNewsAdapter implements NewsAdapter<NaverNewsResponse> {
  private clientId: string
  private clientSecret: string

  constructor() {
    this.clientId = import.meta.env.VITE_NAVER_CLIENT_ID || ''
    this.clientSecret = import.meta.env.VITE_NAVER_CLIENT_SECRET || ''
  }

  transform(response: NaverNewsResponse): NewsArticle[] {
    return response.items.map((item, index) => ({
      id: `naver-${Date.now()}-${index}`,
      title: this.stripHtml(item.title),
      description: this.stripHtml(item.description),
      content: this.stripHtml(item.description),
      source: 'Naver',
      publishedAt: new Date(item.pubDate),
      url: item.originallink || item.link,
    }))
  }

  async fetchNews(query: string = '뉴스', count: number = 100): Promise<NaverNewsResponse> {
    try {
      // Vercel 서버리스 함수를 통해 호출 (CORS 우회)
      const response = await axios.get('/api/naver', {
        params: {
          query,
          display: count,
        },
      })
      return response.data
    } catch (error) {
      console.error('Naver API error:', error)
      throw error
    }
  }

  private stripHtml(html: string): string {
    return html.replace(/<[^>]*>/g, '').replace(/&quot;/g, '"').replace(/&amp;/g, '&')
  }
}

export const naverAdapter = new NaverNewsAdapter()
