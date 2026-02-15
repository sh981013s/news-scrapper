# 한국 뉴스 Top 100 앱 디자인

## 프로젝트 개요

React + TypeScript 기반의 한국 뉴스 애그리게이터 앱. 3개의 뉴스 소스(Naver, Google, NewsAPI)에서 각각 Top 100 뉴스를 가져와 탭별로 표시하고, 2-column 레이아웃으로 리스트와 상세 내용을 동시에 보여줍니다.

## 기술 스택

### 핵심 기술
- **Vite**: 빌드 툴
- **React 18**: UI 라이브러리
- **TypeScript**: 타입 안정성
- **styled-components**: CSS-in-JS 스타일링

### 상태 관리 & 데이터
- **Zustand**: 전역 상태 관리 (선택된 뉴스, 활성 탭)
- **React Query (TanStack Query)**: API 데이터 페칭, 캐싱, 에러 처리

### 애니메이션 & UI
- **Framer Motion**: 페이지 전환, 리스트 애니메이션, 마이크로 인터랙션
- **react-window**: 가상 스크롤로 100개 아이템 성능 최적화
- **react-hot-toast**: Toast 알림

### API
- **Naver 뉴스 검색 API**: Naver Developers
- **Google News API**: Google News
- **NewsAPI.org**: 한국 뉴스 지원

## 아키텍처

### 프로젝트 구조

```
src/
├── adapters/              # API 어댑터 레이어
│   ├── types.ts          # 공통 NewsArticle 인터페이스
│   ├── naverAdapter.ts   # Naver API → NewsArticle 변환
│   ├── googleAdapter.ts  # Google API → NewsArticle 변환
│   └── newsApiAdapter.ts # NewsAPI → NewsArticle 변환
├── components/
│   ├── Layout/           # 전체 레이아웃 컴포넌트
│   ├── Tabs/             # 탭 컴포넌트 (Naver/Google/NewsAPI)
│   ├── NewsList/         # 좌측 뉴스 리스트
│   ├── NewsDetail/       # 우측 뉴스 상세
│   ├── LoadingState/     # 스켈레톤 UI
│   └── ErrorState/       # 에러 UI
├── hooks/
│   └── useNews.ts        # React Query 훅
├── store/
│   └── newsStore.ts      # Zustand 스토어
├── services/
│   └── api.ts            # API 호출 로직
├── styles/
│   ├── theme.ts          # 다크모드 테마 정의
│   └── GlobalStyles.ts   # 전역 스타일
└── App.tsx
```

### 핵심 패턴: Adapter 패턴

각 뉴스 API는 응답 구조가 다르므로, Adapter 레이어에서 공통 `NewsArticle` 인터페이스로 정규화합니다.

```typescript
interface NewsArticle {
  id: string
  title: string
  description: string
  content: string
  imageUrl?: string
  source: string
  publishedAt: Date
  url: string
}
```

모든 컴포넌트는 `NewsArticle[]`만 다루므로, API 종류와 무관하게 동작합니다.

## 컴포넌트 설계

### App.tsx
- 전체 2-column 레이아웃 관리
- Tabs, NewsList, NewsDetail 배치
- Framer Motion으로 페이지 전환 애니메이션

### Tabs 컴포넌트
- 3개 탭: Naver / Google / NewsAPI
- 탭 클릭 시 Zustand store의 `activeTab` 업데이트
- 활성 탭 하이라이트 + 슬라이드 애니메이션
- 탭 전환 시 좌우 슬라이드 효과

### NewsList 컴포넌트
- react-window로 가상 스크롤 구현 (100개 아이템 성능 최적화)
- 각 뉴스 카드:
  - 썸네일 이미지 (있으면)
  - 제목
  - 출처 + 날짜
  - 요약/설명
- 카드 클릭 시 Zustand store에 `selectedNews` 저장
- Framer Motion으로 스크롤 시 순차적 fade-in 애니메이션
- 호버 시 scale(1.02) + 그림자 확대

### NewsDetail 컴포넌트
- 선택된 뉴스의 전체 정보 표시:
  - 큰 이미지
  - 제목
  - 출처 + 날짜
  - 전체 내용
  - "원문 보기" 버튼 (원본 링크)
- 뉴스 미선택 시 "뉴스를 선택해주세요" 플레이스홀더
- 뉴스 선택 시 크로스페이드 애니메이션

### LoadingState 컴포넌트
- 스켈레톤 UI + shimmer 그라데이션 애니메이션
- 펄스 효과로 로딩 중임을 표시

### ErrorState 컴포넌트
- 에러 메시지 + 재시도 버튼
- Fade-in 애니메이션
- 호버 시 그라데이션 버튼 효과

## 디자인 시스템

### 다크모드 차세대 디자인

**Glassmorphism 스타일:**
- 반투명 카드 배경
- backdrop-filter: blur() 효과
- 섬세한 테두리 (rgba border)

**컬러 팔레트:**
- 배경: `#0a0a0a` (깊은 검정)
- 카드: `rgba(255, 255, 255, 0.05)` + backdrop-blur
- 악센트: 보라-파랑 그라데이션 (`#8B5CF6` → `#3B82F6`)
- 텍스트 Primary: `#E5E5E5`
- 텍스트 Secondary: `#A3A3A3`

**애니메이션:**
- 뉴스 카드 호버: scale(1.02) + 그림자 확대
- 탭 전환: 좌우 슬라이드 + 페이드
- 뉴스 선택: 좌측→우측 크로스페이드
- 스크롤 시: 스티키 헤더 + blur backdrop
- 로딩: 펄스 + 스켈레톤 shimmer
- 리스트 아이템: 순차적 fade-in (stagger)

**마이크로 인터랙션:**
- 버튼 호버: 리플 효과
- 카드 선택: 부드러운 highlight
- 탭 전환: 밑줄 애니메이션

## 데이터 플로우

### 뉴스 데이터 흐름

1. **사용자가 탭 클릭**
   - Zustand: `setActiveTab('naver' | 'google' | 'newsapi')`

2. **React Query 자동 트리거**
   - `useNews(activeTab)` 훅이 해당 API 호출
   - 캐시 확인 → 있으면 즉시 반환, 없으면 fetch

3. **API 호출 & Adapter 변환**
   - `api.fetchNaverNews()` → Naver 응답
   - `naverAdapter.transform(response)` → `NewsArticle[]`
   - (Google, NewsAPI도 동일)

4. **React Query 캐싱**
   - staleTime: 5분 (5분간 캐시 신선)
   - cacheTime: 30분 (30분간 보관)
   - refetchOnWindowFocus: false

5. **NewsList 렌더링**
   - `NewsArticle[]` → react-window로 가상 스크롤
   - Framer Motion으로 순차 fade-in

6. **뉴스 클릭**
   - Zustand: `setSelectedNews(article)`

7. **NewsDetail 렌더링**
   - 크로스페이드 애니메이션과 함께 상세 내용 표시

### Zustand Store

```typescript
interface NewsStore {
  activeTab: 'naver' | 'google' | 'newsapi'
  selectedNews: NewsArticle | null
  setActiveTab: (tab: 'naver' | 'google' | 'newsapi') => void
  setSelectedNews: (news: NewsArticle | null) => void
}
```

### React Query 설정

```typescript
{
  staleTime: 5 * 60 * 1000,        // 5분
  cacheTime: 30 * 60 * 1000,       // 30분
  refetchOnWindowFocus: false,
  retry: 3                          // 실패 시 3회 재시도
}
```

## 에러 처리

### API 에러 시나리오

1. **API 키 누락/잘못됨**
   - 환경변수 검증 로직
   - 에러 메시지: "API 키를 확인해주세요"

2. **네트워크 에러**
   - React Query retry: 3회
   - 실패 시 ErrorState 컴포넌트 + 재시도 버튼

3. **API Rate Limit 초과**
   - 429 에러 감지
   - "요청 한도 초과. 잠시 후 다시 시도해주세요"

4. **데이터 파싱 에러**
   - Adapter에서 안전한 파싱 (optional chaining, nullish coalescing)
   - 잘못된 데이터는 필터링, 유효한 데이터만 표시

### UI 에러 표시

- **로딩 중**: LoadingState (스켈레톤 + shimmer)
- **에러 발생**: ErrorState (fade-in 애니메이션)
- **빈 결과**: "뉴스를 찾을 수 없습니다" 메시지
- **Toast 알림**: react-hot-toast (성공/에러 메시지)

## 추가 기능

### 1. 검색 기능
- 각 탭별로 뉴스 제목/내용 검색
- 실시간 필터링 with 디바운싱 (300ms)
- 검색어 하이라이트 효과

### 2. 북마크/즐겨찾기
- localStorage에 저장
- 별 아이콘 + 애니메이션
- 별도 "즐겨찾기" 탭 추가 가능

### 3. 다크모드 토글
- 기본: 다크모드
- 라이트모드 옵션 제공
- 부드러운 테마 전환 애니메이션

### 4. 무한 스크롤
- 처음 100개 로드
- 스크롤 시 추가 로드
- React Query의 useInfiniteQuery 활용

### 5. 반응형 디자인
- **모바일**: 리스트/상세 전환 (하단 시트)
- **태블릿**: 2-column 유지
- **데스크톱**: 넓은 레이아웃

## 환경 설정

### .env 파일

```
VITE_NAVER_CLIENT_ID=your_naver_client_id
VITE_NAVER_CLIENT_SECRET=your_naver_client_secret
VITE_GOOGLE_NEWS_API_KEY=your_google_api_key
VITE_NEWSAPI_KEY=your_newsapi_key
```

### package.json 주요 의존성

```json
{
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "styled-components": "^6.1.0",
    "@tanstack/react-query": "^5.0.0",
    "zustand": "^4.5.0",
    "framer-motion": "^11.0.0",
    "react-window": "^1.8.10",
    "react-hot-toast": "^2.4.1",
    "axios": "^1.6.0"
  },
  "devDependencies": {
    "@types/react": "^18.2.0",
    "@types/react-dom": "^18.2.0",
    "@types/styled-components": "^5.1.0",
    "typescript": "^5.3.0",
    "vite": "^5.0.0"
  }
}
```

## 개발 플로우

1. **프로젝트 초기화**: Vite + React + TypeScript 설정
2. **디자인 시스템**: 테마, GlobalStyles 정의
3. **Adapter 레이어**: 공통 인터페이스 + 3개 어댑터 구현
4. **Store & Hooks**: Zustand store + React Query 훅
5. **컴포넌트 구현**: Layout → Tabs → NewsList → NewsDetail
6. **애니메이션 적용**: Framer Motion 마이크로 인터랙션
7. **에러 처리**: ErrorState, Toast, 재시도 로직
8. **추가 기능**: 검색, 북마크, 무한 스크롤, 반응형
9. **최적화**: 가상 스크롤, 이미지 lazy loading, 메모이제이션

## 성공 기준

- 3개 API에서 각각 뉴스 100개 정상 로드
- 탭 전환 시 부드러운 애니메이션
- 뉴스 선택 시 우측에 상세 내용 즉시 표시
- 로딩/에러 상태 명확하게 표시
- 다크모드 디자인으로 시각적으로 매력적인 UI
- 100개 아이템도 부드러운 스크롤 (가상 스크롤)
