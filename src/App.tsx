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
