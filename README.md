# TravelCanvas Lite

> **"Write once. Let AI illustrate your journey."**

AI Agent 기반 여행 저널 웹앱 MVP — goorm 실습 프로젝트

---

## 프로젝트 개요

여행자가 300~500자의 여행 글을 작성하면, AI 에이전트가 여행지를 분석하고 이미지 검색어를 생성하여 Unsplash에서 관련 사진을 추천합니다. 사용자가 대표 이미지를 선택하면 하나의 아름다운 여행 일지가 생성됩니다.

이 프로젝트의 핵심은 **AI Agent가 여러 도구(GPT API, Unsplash API, Browser LocalStorage)를 오케스트레이션하는 흐름**을 이해하는 것입니다.

---

## AI Agent Workflow

```
사용자 입력 (여행 글)
  ↓
GPT API (gpt-4o-mini)
  ├─ Task 1: 여행지 분석 (국가, 도시, 장소)
  ├─ Task 2: 이미지 검색어 생성 (4개)
  ├─ Task 3: 해시태그 생성 (5개)
  └─ Task 4: 요약 (100자) + 한 줄 소개 (30자)
  ↓
Unsplash API
  └─ 키워드로 이미지 9장 검색
  ↓
사용자 이미지 선택
  ↓
Travel Story 생성 → LocalStorage 저장 → Timeline 표시
```

---

## 기술 스택

| 영역 | 기술 |
|------|------|
| Frontend | React 18 + Vite 6 |
| UI | Tailwind CSS v3 |
| AI | OpenAI GPT API (gpt-4o-mini, JSON mode) |
| Image Search | Unsplash API |
| Storage | Browser LocalStorage |
| 상태 관리 | React Hooks + Context API |
| 라우팅 | React Router v6 |
| 배포 | Vercel |

---

## 주요 기능

### MVP 8단계 구현

| 단계 | 기능 |
|------|------|
| Step 1 | 여행 글 작성 (제목 + 본문, 100자 이상 유효성 검사) |
| Step 2 | GPT가 여행 글 분석 (장소·키워드·태그·요약 한 번에 반환) |
| Step 3 | Unsplash 이미지 검색 키워드 생성 |
| Step 4 | Unsplash API로 이미지 9장 검색 |
| Step 5 | 3×3 그리드에서 대표 이미지 선택 |
| Step 6 | 여행 카드 자동 생성 (Hero 이미지 + 태그 + 요약) |
| Step 7 | LocalStorage 저장 (새로고침 후에도 유지) |
| Step 8 | Timeline 화면에서 전체 여행 목록 표시 |

### 추가 기능

#### 다국어 지원 (EN / KO / JP)
- Navbar 우측 상단 언어 스위처 (`EN | KO | JP`)
- 전체 UI 텍스트 3개국어 번역 (버튼, 라벨, 플레이스홀더, 에러 메시지, Agent 상태 메시지)
- 선택 언어는 `localStorage`에 저장되어 새로고침 후에도 유지
- 기본 언어: **영어(EN)**

#### 예시 불러오기
- WriteStory 페이지에서 현재 언어에 맞는 예시 글 자동 입력
- 리스본 여행 예시 텍스트 (한국어 / 영어 / 일본어)

---

## 프로젝트 구조

```
src/
├── contexts/
│   └── LangContext.jsx       # 다국어 Context + useLang 훅
├── lib/
│   ├── i18n.js               # 번역 텍스트 + 예시 콘텐츠
│   └── utils.js              # cn(), formatDate()
├── pages/
│   ├── Home.jsx              # 홈 (Hero + 최근 여행)
│   ├── WriteStory.jsx        # 여행 글 작성 + AI Agent 흐름
│   ├── Timeline.jsx          # 타임라인 전체 목록
│   └── Story.jsx             # 여행 카드 상세 페이지
├── components/
│   ├── Navbar.jsx            # 상단 네비게이션 + 언어 스위처
│   ├── StoryCard.jsx         # 홈 그리드용 카드
│   ├── ImagePicker.jsx       # 3×3 이미지 선택 그리드
│   ├── HeroImage.jsx         # Hero 이미지 + 오버레이
│   └── TimelineCard.jsx      # 타임라인 아이템
└── services/
    ├── openai.js             # GPT API 호출 (analyzeStory)
    ├── unsplash.js           # Unsplash API 호출 (searchImages)
    └── storage.js            # LocalStorage CRUD
```

---

## 시작 방법

### 1. API 키 발급

| 서비스 | 발급 URL |
|--------|----------|
| OpenAI | https://platform.openai.com/api-keys |
| Unsplash | https://unsplash.com/developers → New Application → Access Key |

### 2. 환경 변수 설정

```bash
cp .env.example .env.local
```

`.env.local` 파일에 발급받은 키를 입력합니다:

```env
VITE_OPENAI_API_KEY=sk-...
VITE_UNSPLASH_ACCESS_KEY=your_unsplash_access_key
```

### 3. 실행

```bash
npm install
npm run dev
```

브라우저에서 `http://localhost:5173` 접속

---

## 오류 수정 사항

### CSS `@import` 순서 오류
- **문제**: `@tailwind` 디렉티브 뒤에 `@import url(...)` 배치 시 PostCSS 경고 발생
- **수정**: `src/index.css`에서 Google Fonts `@import`를 `@tailwind` 디렉티브 앞으로 이동

```css
/* 수정 전 — PostCSS 경고 발생 */
@tailwind base;
@tailwind utilities;
@import url('https://fonts.googleapis.com/...');

/* 수정 후 */
@import url('https://fonts.googleapis.com/...');
@tailwind base;
@tailwind utilities;
```

---

## LocalStorage 데이터 구조

```json
[
  {
    "id": "uuid",
    "title": "노을 지는 리스본의 골목길",
    "content": "...",
    "city": "Lisbon",
    "country": "Portugal",
    "place": "Alfama",
    "summary": "...",
    "shortIntro": "리스본의 황금빛 노을",
    "hashtags": ["Lisbon", "Portugal", "Travel", "Sunset", "Café"],
    "heroImage": "https://images.unsplash.com/...",
    "photographer": "Sven Hornburg",
    "photographerUrl": "https://unsplash.com/@...",
    "searchKeywords": ["Lisbon tram", "Portuguese alley"],
    "createdAt": "2026-06-30"
  }
]
```

---

## 향후 확장 방향

| Lite (MVP) | Professional |
|------------|--------------|
| LocalStorage | Supabase / PostgreSQL |
| 단일 사용자 | 로그인 및 사용자별 데이터 |
| 단일 AI Agent | LangGraph 기반 멀티 에이전트 |
| GPT + Unsplash | GPT + 지도 API + 날씨 API + 환율 API |
| 개인 여행 기록 | 여행 커뮤니티 및 공유 기능 |

---

## 라이선스

MIT
