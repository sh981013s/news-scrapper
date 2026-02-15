# 🇰🇷 Korean News Top 100

React + TypeScript 기반의 한국 뉴스 애그리게이터 앱

## Features

- 📰 2개 뉴스 소스 (Naver, Google) 통합
- 🎨 다크모드 Glassmorphism 디자인
- ✨ Framer Motion 애니메이션
- ⚡ React Query 데이터 캐싱
- 🚀 가상 스크롤로 최적화된 성능

## Tech Stack

- **Vite** - Build tool
- **React 18** - UI library
- **TypeScript** - Type safety
- **styled-components** - CSS-in-JS
- **Framer Motion** - Animations
- **React Query** - Data fetching
- **Zustand** - State management
- **react-window** - Virtual scrolling

## Getting Started

### 1. Install dependencies

\`\`\`bash
npm install
\`\`\`

### 2. Set up environment variables

Copy \`.env.example\` to \`.env\` and fill in your API keys:

\`\`\`
VITE_NAVER_CLIENT_ID=your_naver_client_id
VITE_NAVER_CLIENT_SECRET=your_naver_client_secret
VITE_GOOGLE_NEWS_API_KEY=your_google_api_key
\`\`\`

#### Getting API Keys

- **Naver**: https://developers.naver.com/
- **Google News**: https://newsapi.org/ (NewsAPI.org를 Google News proxy로 사용)

### 3. Run development server

\`\`\`bash
npm run dev
\`\`\`

Open http://localhost:3000

### 4. Build for production

\`\`\`bash
npm run build
\`\`\`

## License

MIT
