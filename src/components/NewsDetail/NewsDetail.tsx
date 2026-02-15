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
