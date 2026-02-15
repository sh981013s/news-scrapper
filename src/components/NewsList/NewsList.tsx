import styled from 'styled-components'
import { NewsArticle } from '../../adapters/types'
import { NewsCard } from './NewsCard'

const Container = styled.div`
  height: 100%;
  overflow-y: auto;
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

const ListContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.md};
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

  return (
    <Container>
      <ListContainer>
        {articles.map((article, index) => (
          <NewsCard
            key={article.id}
            article={article}
            isSelected={article.id === selectedId}
            onClick={() => onSelect(article)}
            rank={index + 1}
          />
        ))}
      </ListContainer>
    </Container>
  )
}
