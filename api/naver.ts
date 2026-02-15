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
    const { query = '뉴스', display = '100' } = req.query

    const clientId = process.env.VITE_NAVER_CLIENT_ID
    const clientSecret = process.env.VITE_NAVER_CLIENT_SECRET

    if (!clientId || !clientSecret) {
      return res.status(500).json({ error: 'Naver API credentials not configured' })
    }

    const response = await axios.get('https://openapi.naver.com/v1/search/news.json', {
      params: {
        query,
        display,
        sort: 'date',
      },
      headers: {
        'X-Naver-Client-Id': clientId,
        'X-Naver-Client-Secret': clientSecret,
      },
    })

    return res.status(200).json(response.data)
  } catch (error: any) {
    console.error('Naver API error:', error.message)
    return res.status(500).json({
      error: 'Failed to fetch news from Naver',
      message: error.message
    })
  }
}
