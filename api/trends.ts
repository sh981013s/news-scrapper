import type { VercelRequest, VercelResponse } from '@vercel/node'
import axios from 'axios'

export default async function handler(req: VercelRequest, res: VercelResponse) {
  // CORS 헤더 설정
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS')
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type')

  if (req.method === 'OPTIONS') {
    return res.status(200).end()
  }

  try {
    const { geo = 'KR' } = req.query

    const response = await axios.get('https://trends.google.com/trends/api/dailytrends', {
      params: { geo },
    })

    // Google Trends API는 응답에 )]}', prefix가 붙어있음
    let data = response.data
    if (typeof data === 'string') {
      data = data.replace(/^\)\]\}',?\n/, '')
      data = JSON.parse(data)
    }

    // 트렌드 데이터를 뉴스 기사 형식으로 변환
    const articles: any[] = []

    if (data.default?.trendingSearchesDays?.[0]?.trendingSearches) {
      const trends = data.default.trendingSearchesDays[0].trendingSearches

      trends.forEach((trend: any, index: number) => {
        const keyword = trend.title?.query || ''
        const traffic = trend.formattedTraffic || ''

        // 각 트렌드의 관련 뉴스 기사들 추가
        if (trend.articles && trend.articles.length > 0) {
          trend.articles.forEach((article: any, articleIndex: number) => {
            articles.push({
              id: `trend-${index}-${articleIndex}`,
              title: article.title || keyword,
              description: article.snippet || `실시간 검색어: ${keyword} (${traffic})`,
              content: article.snippet || '',
              url: article.url || '',
              imageUrl: article.image?.imageUrl || '',
              source: article.source || 'Google Trends',
              publishedAt: article.time || new Date().toISOString(),
              keyword: keyword,
              traffic: traffic,
            })
          })
        }
      })
    }

    return res.status(200).json({ articles })
  } catch (error: any) {
    console.error('Google Trends API error:', error.message)
    return res.status(500).json({
      error: 'Failed to fetch trends from Google',
      message: error.message
    })
  }
}
