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
  { value: 'trends', label: '🔥 실시간 트렌드' },
  { value: 'naver', label: 'Naver 뉴스' },
  { value: 'google', label: 'NewsAPI' },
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
