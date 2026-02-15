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
