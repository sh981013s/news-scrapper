# Korean News App Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Build a React + TypeScript news aggregator app that displays top 100 Korean news from 3 sources (Naver, Google, NewsAPI) with stunning dark mode glassmorphism UI and smooth animations.

**Architecture:** Adapter pattern to normalize different API responses into a common interface, React Query for data fetching/caching, Zustand for UI state, 2-column layout with animated transitions.

**Tech Stack:** Vite, React 18, TypeScript, styled-components, Framer Motion, React Query, Zustand, react-window, react-hot-toast

---

## Task 1: Project Initialization

**Files:**
- Create: `package.json`
- Create: `tsconfig.json`
- Create: `vite.config.ts`
- Create: `.env.example`
- Create: `.gitignore`

**Step 1: Initialize Vite project**

Run:
```bash
npm create vite@latest . -- --template react-ts
```

Expected: Vite project scaffolded

**Step 2: Install dependencies**

Run:
```bash
npm install styled-components @tanstack/react-query zustand framer-motion react-window react-hot-toast axios
npm install -D @types/styled-components @types/react-window
```

Expected: All packages installed

**Step 3: Create .env.example**

Create `.env.example`:
```
VITE_NAVER_CLIENT_ID=your_naver_client_id
VITE_NAVER_CLIENT_SECRET=your_naver_client_secret
VITE_GOOGLE_NEWS_API_KEY=your_google_api_key
VITE_NEWSAPI_KEY=your_newsapi_key
```

**Step 4: Create .gitignore**

Create `.gitignore`:
```
# dependencies
node_modules
.pnp
.pnp.js

# testing
coverage

# production
build
dist

# misc
.DS_Store
.env
.env.local
.env.development.local
.env.test.local
.env.production.local

npm-debug.log*
yarn-debug.log*
yarn-error.log*
```

**Step 5: Update vite.config.ts**

Modify `vite.config.ts`:
```typescript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
  },
})
```

**Step 6: Commit**

```bash
git add .
git commit -m "chore: initialize Vite React TypeScript project

- Set up Vite with React and TypeScript
- Install core dependencies: styled-components, React Query, Zustand, Framer Motion
- Add animation libraries: react-window, react-hot-toast
- Configure environment variables template

Co-Authored-By: Claude Sonnet 4.5 <noreply@anthropic.com>"
```

---

## Task 2: Design System Foundation

**Files:**
- Create: `src/styles/theme.ts`
- Create: `src/styles/GlobalStyles.ts`

**Step 1: Create theme definition**

Create `src/styles/theme.ts`:
```typescript
export const theme = {
  colors: {
    background: '#0a0a0a',
    cardBackground: 'rgba(255, 255, 255, 0.05)',
    cardHover: 'rgba(255, 255, 255, 0.08)',
    textPrimary: '#E5E5E5',
    textSecondary: '#A3A3A3',
    accent: {
      purple: '#8B5CF6',
      blue: '#3B82F6',
    },
    border: 'rgba(255, 255, 255, 0.1)',
    error: '#EF4444',
    success: '#10B981',
  },
  spacing: {
    xs: '0.25rem',
    sm: '0.5rem',
    md: '1rem',
    lg: '1.5rem',
    xl: '2rem',
    xxl: '3rem',
  },
  borderRadius: {
    sm: '0.375rem',
    md: '0.5rem',
    lg: '0.75rem',
    xl: '1rem',
  },
  shadows: {
    sm: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
    md: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
    lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
    xl: '0 20px 25px -5px rgba(0, 0, 0, 0.1)',
    glow: '0 0 20px rgba(139, 92, 246, 0.3)',
  },
  transitions: {
    fast: '150ms ease-in-out',
    medium: '300ms ease-in-out',
    slow: '500ms ease-in-out',
  },
} as const

export type Theme = typeof theme
```

**Step 2: Create global styles**

Create `src/styles/GlobalStyles.ts`:
```typescript
import { createGlobalStyle } from 'styled-components'
import { Theme } from './theme'

export const GlobalStyles = createGlobalStyle<{ theme: Theme }>`
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  html, body, #root {
    height: 100%;
    width: 100%;
  }

  body {
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen',
      'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue',
      sans-serif;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    background: ${({ theme }) => theme.colors.background};
    color: ${({ theme }) => theme.colors.textPrimary};
    overflow: hidden;
  }

  * {
    scrollbar-width: thin;
    scrollbar-color: rgba(255, 255, 255, 0.2) transparent;
  }

  *::-webkit-scrollbar {
    width: 8px;
    height: 8px;
  }

  *::-webkit-scrollbar-track {
    background: transparent;
  }

  *::-webkit-scrollbar-thumb {
    background: rgba(255, 255, 255, 0.2);
    border-radius: 4px;
  }

  *::-webkit-scrollbar-thumb:hover {
    background: rgba(255, 255, 255, 0.3);
  }
`
```

**Step 3: Commit**

```bash
git add src/styles/
git commit -m "feat: add dark mode design system

- Define color palette with glassmorphism theme
- Set up spacing, shadows, and transitions
- Create global styles with custom scrollbar
- Configure smooth font rendering

Co-Authored-By: Claude Sonnet 4.5 <noreply@anthropic.com>"
```

---

## Task 3: Adapter Types & Interfaces

**Files:**
- Create: `src/adapters/types.ts`

**Step 1: Define NewsArticle interface**

Create `src/adapters/types.ts`:
```typescript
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

export type NewsSource = 'naver' | 'google' | 'newsapi'
```

**Step 2: Commit**

```bash
git add src/adapters/types.ts
git commit -m "feat: define common NewsArticle interface

- Create NewsArticle interface for normalized data
- Add NewsAdapter generic interface
- Define NewsSource union type

Co-Authored-By: Claude Sonnet 4.5 <noreply@anthropic.com>"
```

---

## Task 4: Naver Adapter

**Files:**
- Create: `src/adapters/naverAdapter.ts`

**Step 1: Implement Naver adapter**

Create `src/adapters/naverAdapter.ts`:
```typescript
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
      const response = await axios.get('https://openapi.naver.com/v1/search/news.json', {
        params: {
          query,
          display: count,
          sort: 'date',
        },
        headers: {
          'X-Naver-Client-Id': this.clientId,
          'X-Naver-Client-Secret': this.clientSecret,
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
```

**Step 2: Commit**

```bash
git add src/adapters/naverAdapter.ts
git commit -m "feat: implement Naver news adapter

- Create NaverNewsAdapter class
- Transform Naver API response to NewsArticle format
- Strip HTML tags from title and description
- Handle API authentication with client ID/secret

Co-Authored-By: Claude Sonnet 4.5 <noreply@anthropic.com>"
```

---

## Task 5: Google News Adapter

**Files:**
- Create: `src/adapters/googleAdapter.ts`

**Step 1: Implement Google adapter**

Create `src/adapters/googleAdapter.ts`:
```typescript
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
      // Note: Using NewsAPI.org's everything endpoint as Google News API proxy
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
```

**Step 2: Commit**

```bash
git add src/adapters/googleAdapter.ts
git commit -m "feat: implement Google news adapter

- Create GoogleNewsAdapter class
- Transform Google News API response to NewsArticle format
- Handle image URLs and source names
- Use NewsAPI.org as Google News proxy

Co-Authored-By: Claude Sonnet 4.5 <noreply@anthropic.com>"
```

---

## Task 6: NewsAPI Adapter

**Files:**
- Create: `src/adapters/newsApiAdapter.ts`

**Step 1: Implement NewsAPI adapter**

Create `src/adapters/newsApiAdapter.ts`:
```typescript
import axios from 'axios'
import { NewsArticle, NewsAdapter } from './types'

interface NewsAPIArticle {
  title: string
  description?: string
  url: string
  urlToImage?: string
  publishedAt: string
  source: {
    name: string
  }
  content?: string
  author?: string
}

interface NewsAPIResponse {
  articles: NewsAPIArticle[]
  status: string
  totalResults: number
}

class NewsAPIAdapter implements NewsAdapter<NewsAPIResponse> {
  private apiKey: string

  constructor() {
    this.apiKey = import.meta.env.VITE_NEWSAPI_KEY || ''
  }

  transform(response: NewsAPIResponse): NewsArticle[] {
    if (response.status !== 'ok' || !response.articles) {
      return []
    }

    return response.articles
      .filter((article) => article.title && article.title !== '[Removed]')
      .map((article, index) => ({
        id: `newsapi-${Date.now()}-${index}`,
        title: article.title,
        description: article.description || '',
        content: article.content || article.description || '',
        imageUrl: article.urlToImage,
        source: article.source?.name || 'NewsAPI',
        publishedAt: new Date(article.publishedAt),
        url: article.url,
      }))
  }

  async fetchNews(query: string = 'korea', count: number = 100): Promise<NewsAPIResponse> {
    try {
      const response = await axios.get('https://newsapi.org/v2/top-headlines', {
        params: {
          country: 'kr',
          pageSize: Math.min(count, 100),
          apiKey: this.apiKey,
        },
      })
      return response.data
    } catch (error) {
      console.error('NewsAPI error:', error)
      throw error
    }
  }
}

export const newsApiAdapter = new NewsAPIAdapter()
```

**Step 2: Commit**

```bash
git add src/adapters/newsApiAdapter.ts
git commit -m "feat: implement NewsAPI adapter

- Create NewsAPIAdapter class
- Transform NewsAPI response to NewsArticle format
- Filter out removed articles
- Fetch Korean top headlines

Co-Authored-By: Claude Sonnet 4.5 <noreply@anthropic.com>"
```

---

## Task 7: Adapter Barrel Export

**Files:**
- Create: `src/adapters/index.ts`

**Step 1: Create barrel export**

Create `src/adapters/index.ts`:
```typescript
export * from './types'
export { naverAdapter } from './naverAdapter'
export { googleAdapter } from './googleAdapter'
export { newsApiAdapter } from './newsApiAdapter'
```

**Step 2: Commit**

```bash
git add src/adapters/index.ts
git commit -m "feat: add adapter barrel export

- Export all adapters and types from single entry point

Co-Authored-By: Claude Sonnet 4.5 <noreply@anthropic.com>"
```

---

## Task 8: Zustand Store

**Files:**
- Create: `src/store/newsStore.ts`

**Step 1: Implement Zustand store**

Create `src/store/newsStore.ts`:
```typescript
import { create } from 'zustand'
import { NewsArticle, NewsSource } from '../adapters/types'

interface NewsStore {
  activeTab: NewsSource
  selectedNews: NewsArticle | null
  bookmarkedNews: NewsArticle[]
  searchQuery: string
  setActiveTab: (tab: NewsSource) => void
  setSelectedNews: (news: NewsArticle | null) => void
  toggleBookmark: (news: NewsArticle) => void
  setSearchQuery: (query: string) => void
}

export const useNewsStore = create<NewsStore>((set) => ({
  activeTab: 'naver',
  selectedNews: null,
  bookmarkedNews: [],
  searchQuery: '',

  setActiveTab: (tab) => set({ activeTab: tab, selectedNews: null }),

  setSelectedNews: (news) => set({ selectedNews: news }),

  toggleBookmark: (news) =>
    set((state) => {
      const isBookmarked = state.bookmarkedNews.some((item) => item.id === news.id)
      if (isBookmarked) {
        return {
          bookmarkedNews: state.bookmarkedNews.filter((item) => item.id !== news.id),
        }
      } else {
        return {
          bookmarkedNews: [...state.bookmarkedNews, news],
        }
      }
    }),

  setSearchQuery: (query) => set({ searchQuery: query }),
}))
```

**Step 2: Commit**

```bash
git add src/store/newsStore.ts
git commit -m "feat: implement Zustand store for app state

- Create newsStore with active tab, selected news, bookmarks
- Add setters for tab switching and news selection
- Implement bookmark toggle logic
- Add search query state

Co-Authored-By: Claude Sonnet 4.5 <noreply@anthropic.com>"
```

---

## Task 9: React Query Hook

**Files:**
- Create: `src/hooks/useNews.ts`

**Step 1: Implement useNews hook**

Create `src/hooks/useNews.ts`:
```typescript
import { useQuery } from '@tanstack/react-query'
import { NewsArticle, NewsSource } from '../adapters/types'
import { naverAdapter, googleAdapter, newsApiAdapter } from '../adapters'

const adapters = {
  naver: naverAdapter,
  google: googleAdapter,
  newsapi: newsApiAdapter,
}

export const useNews = (source: NewsSource) => {
  return useQuery<NewsArticle[]>({
    queryKey: ['news', source],
    queryFn: async () => {
      const adapter = adapters[source]
      const response = await adapter.fetchNews()
      return adapter.transform(response)
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 30 * 60 * 1000, // 30 minutes (formerly cacheTime)
    refetchOnWindowFocus: false,
    retry: 3,
  })
}
```

**Step 2: Commit**

```bash
git add src/hooks/useNews.ts
git commit -m "feat: add useNews React Query hook

- Create hook to fetch news from different sources
- Configure caching with 5min stale time, 30min cache time
- Add retry logic (3 attempts)
- Disable refetch on window focus

Co-Authored-By: Claude Sonnet 4.5 <noreply@anthropic.com>"
```

---

## Task 10: Loading State Component

**Files:**
- Create: `src/components/LoadingState/LoadingState.tsx`
- Create: `src/components/LoadingState/index.ts`

**Step 1: Implement LoadingState component**

Create `src/components/LoadingState/LoadingState.tsx`:
```typescript
import styled, { keyframes } from 'styled-components'

const shimmer = keyframes`
  0% {
    background-position: -1000px 0;
  }
  100% {
    background-position: 1000px 0;
  }
`

const pulse = keyframes`
  0%, 100% {
    opacity: 1;
  }
  50% {
    opacity: 0.5;
  }
`

const Container = styled.div`
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.md};
  padding: ${({ theme }) => theme.spacing.lg};
`

const SkeletonCard = styled.div`
  background: ${({ theme }) => theme.colors.cardBackground};
  backdrop-filter: blur(10px);
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  padding: ${({ theme }) => theme.spacing.lg};
  animation: ${pulse} 2s ease-in-out infinite;
`

const SkeletonImage = styled.div`
  width: 100%;
  height: 120px;
  border-radius: ${({ theme }) => theme.borderRadius.md};
  background: linear-gradient(
    90deg,
    rgba(255, 255, 255, 0.05) 0px,
    rgba(255, 255, 255, 0.1) 40px,
    rgba(255, 255, 255, 0.05) 80px
  );
  background-size: 1000px 100%;
  animation: ${shimmer} 2s infinite linear;
  margin-bottom: ${({ theme }) => theme.spacing.md};
`

const SkeletonLine = styled.div<{ width?: string }>`
  height: 16px;
  border-radius: ${({ theme }) => theme.borderRadius.sm};
  background: linear-gradient(
    90deg,
    rgba(255, 255, 255, 0.05) 0px,
    rgba(255, 255, 255, 0.1) 40px,
    rgba(255, 255, 255, 0.05) 80px
  );
  background-size: 1000px 100%;
  animation: ${shimmer} 2s infinite linear;
  width: ${({ width }) => width || '100%'};
  margin-bottom: ${({ theme }) => theme.spacing.sm};
`

export const LoadingState: React.FC = () => {
  return (
    <Container>
      {Array.from({ length: 5 }).map((_, index) => (
        <SkeletonCard key={index}>
          <SkeletonImage />
          <SkeletonLine width="80%" />
          <SkeletonLine width="60%" />
          <SkeletonLine width="40%" />
        </SkeletonCard>
      ))}
    </Container>
  )
}
```

**Step 2: Create barrel export**

Create `src/components/LoadingState/index.ts`:
```typescript
export { LoadingState } from './LoadingState'
```

**Step 3: Commit**

```bash
git add src/components/LoadingState/
git commit -m "feat: add LoadingState skeleton component

- Create skeleton cards with shimmer animation
- Add pulse effect for loading state
- Use glassmorphism styling
- Display 5 skeleton items

Co-Authored-By: Claude Sonnet 4.5 <noreply@anthropic.com>"
```

---

## Task 11: Error State Component

**Files:**
- Create: `src/components/ErrorState/ErrorState.tsx`
- Create: `src/components/ErrorState/index.ts`

**Step 1: Implement ErrorState component**

Create `src/components/ErrorState/ErrorState.tsx`:
```typescript
import styled from 'styled-components'
import { motion } from 'framer-motion'

const Container = styled(motion.div)`
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: ${({ theme }) => theme.spacing.xxl};
  text-align: center;
`

const Icon = styled.div`
  font-size: 64px;
  margin-bottom: ${({ theme }) => theme.spacing.lg};
  opacity: 0.5;
`

const Title = styled.h2`
  font-size: 24px;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.textPrimary};
  margin-bottom: ${({ theme }) => theme.spacing.md};
`

const Message = styled.p`
  font-size: 16px;
  color: ${({ theme }) => theme.colors.textSecondary};
  margin-bottom: ${({ theme }) => theme.spacing.xl};
  max-width: 400px;
`

const RetryButton = styled(motion.button)`
  padding: ${({ theme }) => theme.spacing.md} ${({ theme }) => theme.spacing.xl};
  background: linear-gradient(
    135deg,
    ${({ theme }) => theme.colors.accent.purple},
    ${({ theme }) => theme.colors.accent.blue}
  );
  color: white;
  border: none;
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: transform ${({ theme }) => theme.transitions.fast};

  &:hover {
    transform: translateY(-2px);
    box-shadow: ${({ theme }) => theme.shadows.glow};
  }

  &:active {
    transform: translateY(0);
  }
`

interface ErrorStateProps {
  error: Error
  onRetry?: () => void
}

export const ErrorState: React.FC<ErrorStateProps> = ({ error, onRetry }) => {
  return (
    <Container
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <Icon>⚠️</Icon>
      <Title>문제가 발생했습니다</Title>
      <Message>{error.message || '뉴스를 불러오는 중 오류가 발생했습니다.'}</Message>
      {onRetry && (
        <RetryButton
          onClick={onRetry}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          다시 시도
        </RetryButton>
      )}
    </Container>
  )
}
```

**Step 2: Create barrel export**

Create `src/components/ErrorState/index.ts`:
```typescript
export { ErrorState } from './ErrorState'
```

**Step 3: Commit**

```bash
git add src/components/ErrorState/
git commit -m "feat: add ErrorState component with retry button

- Create error display with icon and message
- Add gradient retry button with hover effect
- Use Framer Motion for fade-in animation
- Support custom error messages

Co-Authored-By: Claude Sonnet 4.5 <noreply@anthropic.com>"
```

---

## Task 12: Tabs Component

**Files:**
- Create: `src/components/Tabs/Tabs.tsx`
- Create: `src/components/Tabs/index.ts`

**Step 1: Implement Tabs component**

Create `src/components/Tabs/Tabs.tsx`:
```typescript
import styled from 'styled-components'
import { motion } from 'framer-motion'
import { NewsSource } from '../../adapters/types'

const Container = styled.div`
  display: flex;
  gap: ${({ theme }) => theme.spacing.md};
  padding: ${({ theme }) => theme.spacing.lg};
  background: ${({ theme }) => theme.colors.cardBackground};
  backdrop-filter: blur(20px);
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
`

const Tab = styled(motion.button)<{ $isActive: boolean }>`
  position: relative;
  padding: ${({ theme }) => theme.spacing.md} ${({ theme }) => theme.spacing.lg};
  background: ${({ $isActive, theme }) =>
    $isActive ? theme.colors.cardHover : 'transparent'};
  color: ${({ $isActive, theme }) =>
    $isActive ? theme.colors.textPrimary : theme.colors.textSecondary};
  border: none;
  border-radius: ${({ theme }) => theme.borderRadius.md};
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: all ${({ theme }) => theme.transitions.medium};

  &:hover {
    background: ${({ theme }) => theme.colors.cardHover};
    color: ${({ theme }) => theme.colors.textPrimary};
  }
`

const ActiveIndicator = styled(motion.div)`
  position: absolute;
  bottom: -1px;
  left: 0;
  right: 0;
  height: 3px;
  background: linear-gradient(
    90deg,
    ${({ theme }) => theme.colors.accent.purple},
    ${({ theme }) => theme.colors.accent.blue}
  );
  border-radius: 2px 2px 0 0;
`

interface TabsProps {
  activeTab: NewsSource
  onTabChange: (tab: NewsSource) => void
}

const tabs: { value: NewsSource; label: string }[] = [
  { value: 'naver', label: 'Naver' },
  { value: 'google', label: 'Google' },
  { value: 'newsapi', label: 'NewsAPI' },
]

export const Tabs: React.FC<TabsProps> = ({ activeTab, onTabChange }) => {
  return (
    <Container>
      {tabs.map((tab) => (
        <Tab
          key={tab.value}
          $isActive={activeTab === tab.value}
          onClick={() => onTabChange(tab.value)}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          {tab.label}
          {activeTab === tab.value && (
            <ActiveIndicator layoutId="activeTab" transition={{ duration: 0.3 }} />
          )}
        </Tab>
      ))}
    </Container>
  )
}
```

**Step 2: Create barrel export**

Create `src/components/Tabs/index.ts`:
```typescript
export { Tabs } from './Tabs'
```

**Step 3: Commit**

```bash
git add src/components/Tabs/
git commit -m "feat: add Tabs component with smooth transitions

- Create tab switcher for Naver/Google/NewsAPI
- Add animated active indicator with layoutId
- Implement hover and tap animations
- Use glassmorphism styling with backdrop blur

Co-Authored-By: Claude Sonnet 4.5 <noreply@anthropic.com>"
```

---

## Task 13: NewsList Component

**Files:**
- Create: `src/components/NewsList/NewsList.tsx`
- Create: `src/components/NewsList/NewsCard.tsx`
- Create: `src/components/NewsList/index.ts`

**Step 1: Create NewsCard component**

Create `src/components/NewsList/NewsCard.tsx`:
```typescript
import styled from 'styled-components'
import { motion } from 'framer-motion'
import { NewsArticle } from '../../adapters/types'

const Card = styled(motion.div)<{ $isSelected: boolean }>`
  background: ${({ $isSelected, theme }) =>
    $isSelected ? theme.colors.cardHover : theme.colors.cardBackground};
  backdrop-filter: blur(10px);
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  padding: ${({ theme }) => theme.spacing.lg};
  cursor: pointer;
  transition: all ${({ theme }) => theme.transitions.medium};
  overflow: hidden;

  &:hover {
    background: ${({ theme }) => theme.colors.cardHover};
    transform: translateY(-2px);
    box-shadow: ${({ theme }) => theme.shadows.lg};
  }
`

const Thumbnail = styled.img`
  width: 100%;
  height: 120px;
  object-fit: cover;
  border-radius: ${({ theme }) => theme.borderRadius.md};
  margin-bottom: ${({ theme }) => theme.spacing.md};
  background: ${({ theme }) => theme.colors.cardHover};
`

const Title = styled.h3`
  font-size: 16px;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.textPrimary};
  margin-bottom: ${({ theme }) => theme.spacing.sm};
  line-height: 1.4;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
`

const Description = styled.p`
  font-size: 14px;
  color: ${({ theme }) => theme.colors.textSecondary};
  margin-bottom: ${({ theme }) => theme.spacing.md};
  line-height: 1.6;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
`

const Meta = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 12px;
  color: ${({ theme }) => theme.colors.textSecondary};
`

const Source = styled.span`
  font-weight: 600;
`

const Date = styled.span``

interface NewsCardProps {
  article: NewsArticle
  isSelected: boolean
  onClick: () => void
}

export const NewsCard: React.FC<NewsCardProps> = ({ article, isSelected, onClick }) => {
  const formatDate = (date: Date) => {
    const now = new Date()
    const diff = now.getTime() - date.getTime()
    const hours = Math.floor(diff / (1000 * 60 * 60))

    if (hours < 1) return '방금 전'
    if (hours < 24) return `${hours}시간 전`
    return date.toLocaleDateString('ko-KR')
  }

  return (
    <Card
      $isSelected={isSelected}
      onClick={onClick}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      {article.imageUrl && <Thumbnail src={article.imageUrl} alt={article.title} />}
      <Title>{article.title}</Title>
      <Description>{article.description}</Description>
      <Meta>
        <Source>{article.source}</Source>
        <Date>{formatDate(article.publishedAt)}</Date>
      </Meta>
    </Card>
  )
}
```

**Step 2: Create NewsList component**

Create `src/components/NewsList/NewsList.tsx`:
```typescript
import styled from 'styled-components'
import { FixedSizeList as List } from 'react-window'
import { NewsArticle } from '../../adapters/types'
import { NewsCard } from './NewsCard'

const Container = styled.div`
  height: 100%;
  padding: ${({ theme }) => theme.spacing.lg};
`

const EmptyState = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100%;
  color: ${({ theme }) => theme.colors.textSecondary};
  font-size: 16px;
`

interface NewsListProps {
  articles: NewsArticle[]
  selectedId: string | null
  onSelect: (article: NewsArticle) => void
}

export const NewsList: React.FC<NewsListProps> = ({ articles, selectedId, onSelect }) => {
  if (articles.length === 0) {
    return (
      <Container>
        <EmptyState>뉴스를 찾을 수 없습니다</EmptyState>
      </Container>
    )
  }

  const Row = ({ index, style }: { index: number; style: React.CSSProperties }) => {
    const article = articles[index]
    return (
      <div style={{ ...style, padding: '8px' }}>
        <NewsCard
          article={article}
          isSelected={article.id === selectedId}
          onClick={() => onSelect(article)}
        />
      </div>
    )
  }

  return (
    <Container>
      <List
        height={window.innerHeight - 100}
        itemCount={articles.length}
        itemSize={280}
        width="100%"
      >
        {Row}
      </List>
    </Container>
  )
}
```

**Step 3: Create barrel export**

Create `src/components/NewsList/index.ts`:
```typescript
export { NewsList } from './NewsList'
```

**Step 4: Commit**

```bash
git add src/components/NewsList/
git commit -m "feat: add NewsList with virtual scrolling

- Create NewsCard with thumbnail, title, description, meta
- Implement virtual scrolling with react-window
- Add hover and tap animations
- Format relative dates (방금 전, N시간 전)
- Highlight selected card

Co-Authored-By: Claude Sonnet 4.5 <noreply@anthropic.com>"
```

---

## Task 14: NewsDetail Component

**Files:**
- Create: `src/components/NewsDetail/NewsDetail.tsx`
- Create: `src/components/NewsDetail/index.ts`

**Step 1: Implement NewsDetail component**

Create `src/components/NewsDetail/NewsDetail.tsx`:
```typescript
import styled from 'styled-components'
import { motion, AnimatePresence } from 'framer-motion'
import { NewsArticle } from '../../adapters/types'

const Container = styled(motion.div)`
  height: 100%;
  overflow-y: auto;
  padding: ${({ theme }) => theme.spacing.xxl};
  background: ${({ theme }) => theme.colors.cardBackground};
  backdrop-filter: blur(20px);
  border-left: 1px solid ${({ theme }) => theme.colors.border};
`

const Placeholder = styled.div`
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: ${({ theme }) => theme.colors.textSecondary};
  font-size: 18px;
`

const Icon = styled.div`
  font-size: 64px;
  margin-bottom: ${({ theme }) => theme.spacing.lg};
  opacity: 0.5;
`

const Image = styled.img`
  width: 100%;
  max-height: 400px;
  object-fit: cover;
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  margin-bottom: ${({ theme }) => theme.spacing.xl};
`

const Title = styled.h1`
  font-size: 32px;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.textPrimary};
  margin-bottom: ${({ theme }) => theme.spacing.lg};
  line-height: 1.3;
`

const Meta = styled.div`
  display: flex;
  gap: ${({ theme }) => theme.spacing.lg};
  margin-bottom: ${({ theme }) => theme.spacing.xl};
  padding-bottom: ${({ theme }) => theme.spacing.lg};
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
`

const MetaItem = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.xs};
`

const MetaLabel = styled.span`
  font-size: 12px;
  color: ${({ theme }) => theme.colors.textSecondary};
  text-transform: uppercase;
  letter-spacing: 0.5px;
`

const MetaValue = styled.span`
  font-size: 14px;
  color: ${({ theme }) => theme.colors.textPrimary};
  font-weight: 600;
`

const Content = styled.div`
  font-size: 16px;
  line-height: 1.8;
  color: ${({ theme }) => theme.colors.textPrimary};
  margin-bottom: ${({ theme }) => theme.spacing.xl};
`

const LinkButton = styled(motion.a)`
  display: inline-flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.sm};
  padding: ${({ theme }) => theme.spacing.md} ${({ theme }) => theme.spacing.xl};
  background: linear-gradient(
    135deg,
    ${({ theme }) => theme.colors.accent.purple},
    ${({ theme }) => theme.colors.accent.blue}
  );
  color: white;
  text-decoration: none;
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  font-size: 16px;
  font-weight: 600;
  transition: transform ${({ theme }) => theme.transitions.fast};

  &:hover {
    transform: translateY(-2px);
    box-shadow: ${({ theme }) => theme.shadows.glow};
  }

  &:active {
    transform: translateY(0);
  }
`

interface NewsDetailProps {
  article: NewsArticle | null
}

export const NewsDetail: React.FC<NewsDetailProps> = ({ article }) => {
  if (!article) {
    return (
      <Container
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        <Placeholder>
          <Icon>📰</Icon>
          뉴스를 선택해주세요
        </Placeholder>
      </Container>
    )
  }

  return (
    <AnimatePresence mode="wait">
      <Container
        key={article.id}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -20 }}
        transition={{ duration: 0.3 }}
      >
        {article.imageUrl && <Image src={article.imageUrl} alt={article.title} />}
        <Title>{article.title}</Title>
        <Meta>
          <MetaItem>
            <MetaLabel>출처</MetaLabel>
            <MetaValue>{article.source}</MetaValue>
          </MetaItem>
          <MetaItem>
            <MetaLabel>발행일</MetaLabel>
            <MetaValue>{article.publishedAt.toLocaleDateString('ko-KR')}</MetaValue>
          </MetaItem>
        </Meta>
        <Content>{article.content}</Content>
        <LinkButton
          href={article.url}
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          원문 보기 →
        </LinkButton>
      </Container>
    </AnimatePresence>
  )
}
```

**Step 2: Create barrel export**

Create `src/components/NewsDetail/index.ts`:
```typescript
export { NewsDetail } from './NewsDetail'
```

**Step 3: Commit**

```bash
git add src/components/NewsDetail/
git commit -m "feat: add NewsDetail component with animations

- Create detail view with image, title, meta, content
- Add placeholder for no selection state
- Implement crossfade animation with AnimatePresence
- Add gradient 'Read Original' button with hover effect

Co-Authored-By: Claude Sonnet 4.5 <noreply@anthropic.com>"
```

---

## Task 15: Main App Component

**Files:**
- Modify: `src/App.tsx`
- Create: `src/main.tsx`

**Step 1: Update App.tsx**

Create `src/App.tsx`:
```typescript
import { ThemeProvider } from 'styled-components'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { Toaster } from 'react-hot-toast'
import styled from 'styled-components'
import { theme } from './styles/theme'
import { GlobalStyles } from './styles/GlobalStyles'
import { useNewsStore } from './store/newsStore'
import { useNews } from './hooks/useNews'
import { Tabs } from './components/Tabs'
import { NewsList } from './components/NewsList'
import { NewsDetail } from './components/NewsDetail'
import { LoadingState } from './components/LoadingState'
import { ErrorState } from './components/ErrorState'

const queryClient = new QueryClient()

const AppContainer = styled.div`
  height: 100vh;
  display: flex;
  flex-direction: column;
  overflow: hidden;
`

const Header = styled.header`
  background: ${({ theme }) => theme.colors.cardBackground};
  backdrop-filter: blur(20px);
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
  padding: ${({ theme }) => theme.spacing.lg} ${({ theme }) => theme.spacing.xl};
`

const Title = styled.h1`
  font-size: 28px;
  font-weight: 700;
  background: linear-gradient(
    135deg,
    ${({ theme }) => theme.colors.accent.purple},
    ${({ theme }) => theme.colors.accent.blue}
  );
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
`

const MainContent = styled.main`
  flex: 1;
  display: grid;
  grid-template-columns: 1fr 1.5fr;
  overflow: hidden;
`

const LeftPanel = styled.div`
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border-right: 1px solid ${({ theme }) => theme.colors.border};
`

const RightPanel = styled.div`
  overflow: hidden;
`

const AppContent: React.FC = () => {
  const { activeTab, selectedNews, setActiveTab, setSelectedNews } = useNewsStore()
  const { data: articles, isLoading, error, refetch } = useNews(activeTab)

  return (
    <>
      <Header>
        <Title>🇰🇷 Korean News Top 100</Title>
      </Header>
      <MainContent>
        <LeftPanel>
          <Tabs activeTab={activeTab} onTabChange={setActiveTab} />
          {isLoading && <LoadingState />}
          {error && <ErrorState error={error as Error} onRetry={() => refetch()} />}
          {articles && (
            <NewsList
              articles={articles}
              selectedId={selectedNews?.id || null}
              onSelect={setSelectedNews}
            />
          )}
        </LeftPanel>
        <RightPanel>
          <NewsDetail article={selectedNews} />
        </RightPanel>
      </MainContent>
    </>
  )
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider theme={theme}>
        <GlobalStyles />
        <AppContainer>
          <AppContent />
        </AppContainer>
        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              background: theme.colors.cardBackground,
              color: theme.colors.textPrimary,
              border: `1px solid ${theme.colors.border}`,
              backdropFilter: 'blur(10px)',
            },
          }}
        />
      </ThemeProvider>
    </QueryClientProvider>
  )
}

export default App
```

**Step 2: Update main.tsx**

Create `src/main.tsx`:
```typescript
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.tsx'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
```

**Step 3: Commit**

```bash
git add src/App.tsx src/main.tsx
git commit -m "feat: implement main App component with 2-column layout

- Create AppContainer with header and 2-column grid
- Integrate all components: Tabs, NewsList, NewsDetail
- Set up React Query and Theme providers
- Add Toaster for notifications
- Handle loading and error states

Co-Authored-By: Claude Sonnet 4.5 <noreply@anthropic.com>"
```

---

## Task 16: Environment Setup

**Files:**
- Create: `.env`
- Create: `README.md`

**Step 1: Create .env file**

Create `.env`:
```
VITE_NAVER_CLIENT_ID=
VITE_NAVER_CLIENT_SECRET=
VITE_GOOGLE_NEWS_API_KEY=
VITE_NEWSAPI_KEY=
```

**Step 2: Create README**

Create `README.md`:
```markdown
# 🇰🇷 Korean News Top 100

React + TypeScript 기반의 한국 뉴스 애그리게이터 앱

## Features

- 📰 3개 뉴스 소스 (Naver, Google, NewsAPI) 통합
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
VITE_NEWSAPI_KEY=your_newsapi_key
\`\`\`

#### Getting API Keys

- **Naver**: https://developers.naver.com/
- **Google News**: Use NewsAPI.org
- **NewsAPI**: https://newsapi.org/

### 3. Run development server

\`\`\`bash
npm run dev
\`\`\`

Open http://localhost:3000

### 4. Build for production

\`\`\`bash
npm run build
\`\`\`

## Project Structure

\`\`\`
src/
├── adapters/       # API adapters
├── components/     # React components
├── hooks/          # Custom hooks
├── store/          # Zustand store
├── styles/         # Theme and global styles
└── App.tsx         # Main app
\`\`\`

## License

MIT
```

**Step 3: Commit**

```bash
git add .env README.md
git commit -m "docs: add environment setup and README

- Create .env file template
- Add comprehensive README with setup instructions
- Document API key requirements
- Include project structure overview

Co-Authored-By: Claude Sonnet 4.5 <noreply@anthropic.com>"
```

---

## Task 17: Index HTML Update

**Files:**
- Modify: `index.html`

**Step 1: Update index.html**

Modify `index.html`:
```html
<!doctype html>
<html lang="ko">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/vite.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>🇰🇷 Korean News Top 100</title>
    <meta name="description" content="한국 뉴스 상위 100개를 한눈에 - Naver, Google, NewsAPI 통합" />
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
```

**Step 2: Commit**

```bash
git add index.html
git commit -m "feat: update HTML meta tags

- Set Korean language
- Add descriptive title and meta description
- Update module script path

Co-Authored-By: Claude Sonnet 4.5 <noreply@anthropic.com>"
```

---

## Task 18: Final Testing

**Step 1: Run development server**

Run:
```bash
npm run dev
```

Expected: Server starts at http://localhost:3000

**Step 2: Verify functionality**

Manual testing checklist:
- [ ] App loads without errors
- [ ] All 3 tabs (Naver, Google, NewsAPI) are visible
- [ ] Clicking tabs switches news sources
- [ ] News list displays with thumbnails and content
- [ ] Clicking news item shows detail on right panel
- [ ] Animations are smooth (tab transitions, card hovers)
- [ ] Loading skeleton appears during fetch
- [ ] Error state shows if API fails
- [ ] Virtual scroll works smoothly with 100 items

**Step 3: Build for production**

Run:
```bash
npm run build
```

Expected: Build completes successfully in `dist/` folder

**Step 4: Final commit**

```bash
git add .
git commit -m "chore: verify app functionality and production build

- Test all features and interactions
- Confirm smooth animations
- Verify error handling
- Validate production build

Co-Authored-By: Claude Sonnet 4.5 <noreply@anthropic.com>"
```

---

## Optional Enhancements (Future Tasks)

### Search Feature
- Add search input in header
- Filter articles by title/description
- Debounce search input (300ms)
- Highlight search terms

### Bookmarks
- Add star icon to NewsCard
- Save bookmarks to localStorage
- Create "Bookmarks" tab
- Persist across sessions

### Dark/Light Mode Toggle
- Add theme toggle button
- Create light theme colors
- Animate theme transitions
- Save preference to localStorage

### Infinite Scroll
- Use React Query's useInfiniteQuery
- Load more on scroll bottom
- Show loading indicator
- Implement pagination logic

### Responsive Design
- Add mobile breakpoints
- Convert to single column on mobile
- Use bottom sheet for detail view
- Touch-optimized interactions

---

## Completion Criteria

- [x] Project initialized with all dependencies
- [x] Design system with dark mode theme
- [x] All 3 API adapters implemented
- [x] Zustand store for state management
- [x] React Query hook for data fetching
- [x] All components built with animations
- [x] 2-column layout working
- [x] Loading and error states handled
- [x] Production build successful
- [ ] API keys configured (user action)
- [ ] Manual testing passed

## Notes

- **API Keys Required**: User must obtain and configure API keys in `.env` file
- **CORS Issues**: If CORS errors occur, consider using a proxy server or backend API
- **Rate Limits**: Be aware of API rate limits (especially NewsAPI free tier)
- **Image Loading**: Some news sources may not provide images
- **Content Length**: API content may be truncated, full content requires visiting original URL
