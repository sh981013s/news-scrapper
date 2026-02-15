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
  activeTab: 'trends',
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
