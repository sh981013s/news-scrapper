import styled from 'styled-components'
import { motion } from 'framer-motion'
import { NewsArticle } from '../../adapters/types'

const Card = styled(motion.div)<{ $isSelected: boolean }>`
  position: relative;
  background: ${({ $isSelected, theme }) =>
    $isSelected ? theme.colors.cardHover : theme.colors.cardBackground};
  backdrop-filter: blur(10px);
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  padding: ${({ theme }) => theme.spacing.lg};
  padding-left: 4rem;
  cursor: pointer;
  transition: all ${({ theme }) => theme.transitions.medium};
  overflow: hidden;

  &:hover {
    background: ${({ theme }) => theme.colors.cardHover};
    transform: translateY(-2px);
    box-shadow: ${({ theme }) => theme.shadows.lg};
  }
`

const Ranking = styled.div<{ $rank: number }>`
  position: absolute;
  left: ${({ theme }) => theme.spacing.lg};
  top: ${({ theme }) => theme.spacing.lg};
  width: 2.5rem;
  height: 2.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  font-weight: 700;
  background: ${({ $rank }) =>
    $rank <= 3
      ? 'linear-gradient(135deg, #8B5CF6, #3B82F6)'
      : 'rgba(255, 255, 255, 0.1)'
  };
  color: ${({ $rank, theme }) =>
    $rank <= 3 ? 'white' : theme.colors.textSecondary};
  border-radius: 50%;
  box-shadow: ${({ $rank, theme }) =>
    $rank <= 3 ? theme.shadows.glow : 'none'};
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

const DateText = styled.span``

interface NewsCardProps {
  article: NewsArticle
  isSelected: boolean
  onClick: () => void
  rank: number
}

export const NewsCard: React.FC<NewsCardProps> = ({ article, isSelected, onClick, rank }) => {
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
      <Ranking $rank={rank}>{rank}</Ranking>
      {article.imageUrl && <Thumbnail src={article.imageUrl} alt={article.title} />}
      <Title>{article.title}</Title>
      <Description>{article.description}</Description>
      <Meta>
        <Source>{article.source}</Source>
        <DateText>{formatDate(article.publishedAt)}</DateText>
      </Meta>
    </Card>
  )
}
