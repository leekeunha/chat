# LLM 채팅 서비스

Next.js 15 App Router 기반 LLM 채팅 서비스 프로토타입

## 기술 스택

- **Framework**: Next.js 15 (App Router, Turbopack)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **상태/데이터**: TanStack React Query v5
- **폼 유효성**: React Hook Form + Zod v4
- **Storage**: 인메모리 (서버 재시작 시 초기화, 프로토타입 용도)

## 실행 방법

```bash
npm install
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000) 접속

## STEP 1

환경 구성 및 기본 프로젝트 설정

- TanStack React Query v5 `QueryClientProvider` 설정 (SSR/CSR 안전한 싱글턴 패턴)
- `NetworkStatus` 컴포넌트: `window online/offline` 이벤트 감지 → 상단 배너 표시
- `Logo` 컴포넌트: 클릭 시 채팅 홈(`/`)으로 이동
- Zod 스키마, 공통 타입, 유틸 함수(`formatTime`, `cn`) 기초 세팅
- `globals.css`에 순차 페이드인 CSS keyframe(`fadeIn`) 정의
- 루트 레이아웃에 Providers, NetworkStatus 통합
- `@/*` path alias 활용 (tsconfig.json 기존 설정)

## STEP 2

화면 설계 및 Mock API 구현

- 채팅 데이터 스키마 정의 (`Chat`, `Message`, `PaginatedMessages`)
- 인메모리 Store (`chatStore`): 채팅방 CRUD + 메시지 저장/조회
- Next.js Route Handlers로 Mock API 구현:
  - `GET /api/chats` — 채팅방 목록 (마지막 대화 시간 기준 내림차순)
  - `POST /api/chats` — 채팅방 생성 (첫 메시지로 제목 자동 생성)
  - `GET /api/chats/[chatId]` — 채팅방 단건 조회
  - `DELETE /api/chats/[chatId]` — 채팅방 삭제
  - `PATCH /api/chats/[chatId]` — 채팅방 제목 수정
  - `GET /api/chats/[chatId]/messages?page=N` — 메시지 목록 (50개씩 페이지네이션)
  - `POST /api/chats/[chatId]/messages` — 사용자 메시지 전송
  - `POST /api/chats/[chatId]/respond` — AI 응답 (서버에서 2초 지연 후 더미 응답)
- 클라이언트 API 함수 (`apiClient.ts`)
- 더미 AI 응답 10종 랜덤 반환

## STEP 3

채팅 홈페이지 구현

- 경로: `/`
- `(chat)` route group으로 사이드바 공통 레이아웃 구성
- **사이드바(Sidebar)**:
  - 채팅방 목록 표시 (제목, 마지막 대화 미리보기, 시간)
  - 마지막 대화 시간 기준 내림차순 정렬
  - 목록 클릭 → 해당 채팅방 이동
  - hover 시 삭제 버튼 노출 → 채팅방 삭제 (현재 채팅방 삭제 시 홈으로 이동)
  - 스켈레톤 로딩 UI
- **메시지 입력 폼(MessageForm)**:
  - React Hook Form + Zod 유효성 검사
  - Textarea + 전송 버튼, placeholder "메시지 입력"
  - 빈 입력 시 전송 버튼 비활성화
  - Enter 전송 (Shift+Enter 줄바꿈)
  - 채팅방/홈 공통 컴포넌트로 재사용
- **hard navigation 메시지 상태 유지**:
  - 홈에서 작성 중인 draft → `sessionStorage('homeDraft')`에 저장
  - 전송 시 `sessionStorage('pendingMessage')`에 저장 후 채팅방으로 이동
  - 페이지 리로드(hard navigation) 후에도 메시지 상태 유지

## STEP 4

채팅방 페이지 구현

- 경로: `/c/[chatId]`
- **초기 메시지 자동 전송**: 홈에서 진입 시 `sessionStorage('pendingMessage')` 확인 후 즉시 전송
- **메시지 목록 무한 스크롤**:
  - 최신 50개 먼저 로드 (page=1)
  - 스크롤 최상단 `IntersectionObserver`로 이전 50개 추가 로드
  - 이전 메시지 로드 시 스크롤 위치 보존 (scrollHeight 차이만큼 보정)
- **스크롤 동작**:
  - 초기 로드: 즉시 최하단 이동
  - 새 메시지 수신: `scrollTo({ behavior: 'smooth' })`로 부드럽게 최하단
- **AI 응답 처리**:
  - 사용자 메시지 전송 후 로딩 UI (bounce 점 애니메이션)
  - 2초 후 더미 AI 응답 수신 (서버 지연)
  - 에러 시 에러 메시지 + 재시도 버튼
- 사이드바, 메시지 입력 폼 컴포넌트 재사용

## STEP 5

순차 페이드인 텍스트 애니메이션 구현

- `FadeInText` 컴포넌트:
  - 텍스트를 단어(공백 포함) 단위로 분리
  - `setInterval` (60ms 간격)로 단어를 순차적으로 노출
  - 각 단어에 `word-fade-in` CSS 클래스 적용 (`opacity: 0 → 1`, `translateY(4px → 0)`)
  - `animate=false`이면 즉시 전체 텍스트 표시 (히스토리 메시지)
- `MessageItem`에 통합: AI 응답 메시지에만 `isNew=true` 전달
- 새 응답이 도착한 경우만 애니메이션 재생, 이전 메시지는 즉시 표시

## STEP N

자유 리팩토링 및 성능 최적화

- `LoadingDots` 서브 컴포넌트 추출: MessageList 내 중복 bounce 애니메이션 UI 통합
- `allMessages` 계산에 `useMemo` 적용: pages 역전 + flatMap 결과 메모이제이션
- 스크롤 `useEffect` 의존성 배열 개선: `allMessages.length`로 명확화

## 명시되지 않은 사항

- **데이터 영속성**: 인메모리 저장이므로 서버 재시작 시 초기화됨. 실서비스에서는 DB 연동 필요.
- **채팅방 제목 수정 UI**: API는 구현되어 있으나 UI는 미구현. 사이드바에서 추후 추가 가능.
- **Shift+Enter**: 줄바꿈 지원 (Enter만 전송)
- **시간 표기**: `YYYY-MM-DD HH:mm` 형식 (로컬 타임 기준)
- **반응형**: 데스크톱 기준 최적화 (모바일 웹뷰는 추후 대응 예정)
