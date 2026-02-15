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
