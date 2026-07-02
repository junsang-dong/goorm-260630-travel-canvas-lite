# TravelCanvas

> **"Write your journey. AI paints the memory."**

AI Agent 기반 여행 저널 프로젝트 — goorm 실습 프로젝트

웹(React + Vite)과 모바일(React Native + Expo) 두 플랫폼을 동일한 AI 서비스 계층으로 운영하는 크로스플랫폼 구조입니다.

---

## 프로젝트 구성

```
goorm-260630-travel-canvas-lite/
├── src/                    # 웹 앱 (React + Vite)
├── travelcanvas-mobile/    # 모바일 앱 (React Native + Expo)
└── ref/                    # 스펙 문서
```

---

## 공유 AI 서비스 아키텍처

```
        GPT API (gpt-4o-mini)
               │
        Unsplash API
               │
    Shared AI Service Layer
               │
    ┌──────────┴──────────┐
    │                     │
React + Vite         React Native
  (Web)             (iOS / Android)
```

---

# Part 1 — TravelCanvas Lite (Web)

## 프로젝트 개요

여행자가 300~500자의 여행 글을 작성하면, AI 에이전트가 여행지를 분석하고 이미지 검색어를 생성하여 Unsplash에서 관련 사진을 추천합니다. 사용자가 대표 이미지를 선택하면 하나의 아름다운 여행 일지가 생성됩니다.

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

## 기술 스택

| 영역 | 기술 |
|------|------|
| Frontend | React 18 + Vite 6 |
| UI | Tailwind CSS v3 |
| AI | OpenAI GPT API (gpt-4o-mini, JSON mode) |
| Image Search | Unsplash API |
| Auth | Firebase Authentication (Google 로그인) |
| Storage | Browser LocalStorage |
| 상태 관리 | React Hooks + Context API |
| 라우팅 | React Router v6 |

## 주요 기능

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
| Step 9 | Google 로그인 후 여행 글 작성 (`/write` 보호) |

### Firebase Google 로그인

- Navbar에 **Google 로그인 / 로그아웃** 버튼 및 프로필 사진 표시
- **홈, 타임라인, 스토리 상세** — 로그인 없이 열람 가능
- **여행 글 작성 (`/write`)** — Google 로그인 필수
- 여행 데이터는 기존과 동일하게 브라우저 `localStorage`에 저장 (사용자별 분리 없음)

### 여행 글 예시 불러오기

- `/write` 화면에서 **4개 여행지 예시** 선택 후 한 번에 불러오기
- 지원 여행지: 🇵🇹 리스본 · 🇯🇵 교토 · 🇪🇸 바르셀로나 · 🇲🇾 쿠알라룸푸르
- EN / KO / JP 언어별 번역 제공

### AI 여행 글 초안 생성 (1차 업데이트)

- 국가, 시간대(아침/정오/저녁), 계절, 날씨, 세부 장소, 특징 아이템을 선택
- GPT API(`generateStoryDraft`)가 **제목 + 본문 초안(300~500자)** 자동 작성
- 기존 예시 불러오기와 함께 사용 가능

### 데스크톱 UI (1차 업데이트)

- 홈 **최근 여행** 카드: 데스크톱 3열 × 최대 9개 (`lg:grid-cols-3`)
- 레이아웃 최대 너비 `max-w-6xl`로 확장
- 히어로 문구: `Let AI automate your journey.` + 언어별 서브 카피
- Navbar 순서: **TravelCanvas → 언어 → 타임라인 → 새 여행 → [이름] 로그아웃**
- 푸터: 개발년월, 개발팀, 개발스택, 개발도구 한 줄 표시

### 다국어 지원 (EN / KO / JP)

- Navbar 우측 상단 언어 스위처 (`EN | KO | JP`)
- 전체 UI 텍스트 3개국어 번역
- 선택 언어는 `localStorage`에 저장되어 새로고침 후에도 유지

## 웹 앱 실행

```bash
cp .env.example .env.local
# .env.local에 OpenAI, Unsplash, Firebase API 키 입력

npm install
npm run dev
# http://localhost:5173 접속 (포트 변경: npm run dev -- --port 5191)
```

### 웹 앱 환경 변수

```env
# .env.local
VITE_OPENAI_API_KEY=sk-...
VITE_UNSPLASH_ACCESS_KEY=your_unsplash_access_key

# Firebase — https://console.firebase.google.com/
VITE_FIREBASE_API_KEY=your_firebase_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.firebasestorage.app
VITE_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
VITE_FIREBASE_APP_ID=your_app_id
VITE_FIREBASE_MEASUREMENT_ID=your_measurement_id
```

> Firebase Console에서 **Authentication → Sign-in method → Google** 을 반드시 활성화해야 합니다. 활성화하지 않으면 `auth/operation-not-allowed` 오류가 발생합니다.

## 웹 앱 프로젝트 구조

```
src/
├── contexts/
│   ├── LangContext.jsx       # 다국어 Context + useLang 훅
│   └── AuthContext.jsx       # Firebase Auth + useAuth 훅
├── lib/
│   ├── firebase.js           # Firebase 초기화 (Auth, Google Provider)
│   ├── draftOptions.js       # AI 초안 생성 선택 옵션 (국가·시간대·계절 등)
│   ├── i18n.js               # 번역 텍스트 + 예시 콘텐츠
│   └── utils.js              # cn(), formatDate()
├── pages/
│   ├── Home.jsx              # 홈 (Hero + 최근 여행 3×3 그리드)
│   ├── WriteStory.jsx        # 여행 글 작성 + AI Agent 흐름
│   ├── Timeline.jsx          # 타임라인 전체 목록
│   └── Story.jsx             # 여행 카드 상세 페이지
├── components/
│   ├── Navbar.jsx            # 상단 네비게이션 + 언어 스위처 + 로그인 UI
│   ├── Footer.jsx            # 하단 개발 정보 푸터
│   ├── StoryDraftGenerator.jsx  # AI 여행 글 초안 생성 폼
│   ├── ProtectedRoute.jsx    # 로그인 필수 라우트 가드
│   ├── StoryCard.jsx         # 홈 그리드용 카드
│   ├── ImagePicker.jsx       # 3×3 이미지 선택 그리드
│   ├── HeroImage.jsx         # Hero 이미지 + 오버레이
│   └── TimelineCard.jsx      # 타임라인 아이템
└── services/
    ├── openai.js             # GPT API (analyzeStory, generateStoryDraft)
    ├── unsplash.js           # Unsplash API 호출 (searchImages)
    └── storage.js            # LocalStorage CRUD
```

---

# Part 2 — TravelCanvas Mobile (React Native + Expo)

## 프로젝트 개요

웹 버전과 동일한 AI 서비스 계층을 공유하는 React Native 모바일 앱입니다.  
로그인 없이 GPT API, Unsplash API, AsyncStorage만으로 동작하는 완전한 모바일 MVP입니다.

## 기술 스택

| 영역 | 기술 |
|------|------|
| Framework | React Native + Expo SDK 57 |
| Language | TypeScript |
| Navigation | Expo Router (파일 기반 라우팅) |
| UI | NativeWind v4 (Tailwind CSS v3) |
| AI | GPT-4o Mini |
| Image | Unsplash API |
| Storage | AsyncStorage |
| Image Cache | expo-image |
| Icons | @expo/vector-icons (Ionicons) |
| UUID | expo-crypto (randomUUID) |

## 화면 구성

| 화면 | 파일 | 설명 |
|------|------|------|
| Home | `app/(tabs)/index.tsx` | 스토리 목록 + New Story 버튼 |
| Timeline | `app/(tabs)/timeline.tsx` | Polarsteps 스타일 세로 타임라인 |
| Settings | `app/(tabs)/settings.tsx` | 앱 정보 + 전체 삭제 |
| Write | `app/write.tsx` | 3단계 글쓰기 플로우 |
| Story Detail | `app/story/[id].tsx` | 여행 카드 상세 + 삭제 |

## Write 화면 플로우

```
① 글 작성 (제목 + 본문)
  ↓
② [AI 이미지 찾기] 버튼 → GPT 분석 + Unsplash 9장
  ↓
③ 이미지 선택 (3×3 그리드)
  ↓
④ 미리보기 (Hero 이미지 + 본문 + 해시태그)
  ↓
⑤ 저장 → AsyncStorage → Home 화면
```

## 모바일 앱 실행

```bash
cd travelcanvas-mobile
cp .env.example .env.local
# .env.local에 API 키 입력

npm install --legacy-peer-deps
npx expo start
```

터미널에 QR 코드가 표시되면:
- **iPhone**: 기본 카메라 앱으로 QR 스캔 → Expo Go 앱으로 열기
- **Android**: Expo Go 앱 → "Scan QR code"

> Expo Go 앱이 없다면 App Store / Google Play에서 "Expo Go" 검색 후 설치

## 모바일 앱 환경 변수

```env
# travelcanvas-mobile/.env.local
EXPO_PUBLIC_OPENAI_API_KEY=sk-...
EXPO_PUBLIC_UNSPLASH_ACCESS_KEY=your_unsplash_access_key
```

> 웹 앱의 `VITE_` 접두사 대신 `EXPO_PUBLIC_` 접두사를 사용합니다.

## 모바일 앱 프로젝트 구조

```
travelcanvas-mobile/
├── app/
│   ├── _layout.tsx              # 루트 레이아웃 (GestureHandler, SafeArea)
│   ├── (tabs)/
│   │   ├── _layout.tsx          # Bottom Tab 네비게이션
│   │   ├── index.tsx            # Home 화면
│   │   ├── timeline.tsx         # Timeline 화면
│   │   └── settings.tsx         # Settings 화면
│   ├── write.tsx                # 여행 글 작성 (3단계 플로우)
│   └── story/[id].tsx           # 스토리 상세 화면
├── components/
│   ├── HeroImage.tsx            # 대표 이미지 컴포넌트
│   ├── StoryCard.tsx            # 홈 스토리 카드
│   └── ImagePicker.tsx          # 3×3 이미지 선택 그리드
├── services/
│   ├── openai.ts                # GPT-4o Mini API 호출
│   ├── unsplash.ts              # Unsplash 이미지 검색
│   └── storage.ts               # AsyncStorage CRUD
├── types/index.ts               # Story, AIAnalysis, UnsplashPhoto 타입
├── constants/index.ts           # 컬러 팔레트, 스토리지 키
├── tailwind.config.js           # NativeWind 설정
├── metro.config.js              # Metro + withNativeWind
├── babel.config.js              # babel-preset-expo + nativewind/babel
└── global.css                   # Tailwind 디렉티브
```

---

# 오류 수정 사항

## 웹 앱 — TravelCanvas 1차 업데이트 (2026-07)

### 1. 데스크톱 카드 2열 제한
- **문제**: 홈 최근 여행 카드가 `sm:grid-cols-2` + 최대 4개로 제한되어 데스크톱에서 공간 활용이 부족
- **수정**: `lg:grid-cols-3` + 최대 9개 표시, 컨테이너 `max-w-6xl`로 확장

### 2. Navbar 메뉴 순서
- **문제**: 로그인 UI가 언어 스위처 앞에 배치되어 주요 네비게이션 흐름이 끊김
- **수정**: **TravelCanvas → 언어 → 타임라인 → 새 여행 → [이름] 로그아웃** 순서로 재배치

### 3. AI 초안 생성 시 국가 미선택
- **문제**: 국가 없이 AI 초안 생성 시 GPT 요청이 불완전한 결과를 반환할 수 있음
- **수정**: `StoryDraftGenerator`에서 국가 필수 검증 및 `draftSelectCountry` 오류 메시지 표시

### 4. 히어로 섹션 카피 중복
- **문제**: `tagline1` / `tagline2` / `description` 3줄 구조로 메시지가 분산됨
- **수정**: 2줄 히어로 구조로 통합 (`Let AI automate your journey.` + 언어별 서브 카피)

---

## 웹 앱 — Firebase Google 로그인 (2026-07)

### 1. `auth/operation-not-allowed` 오류
- **문제**: Firebase 앱 등록만 하고 Google Sign-in 제공업체를 활성화하지 않으면 로그인 팝업이 실패
- **수정**: Firebase Console → **Authentication → Sign-in method → Google → 사용 설정**

### 2. 승인된 도메인 누락
- **문제**: 로컬 개발 또는 배포 도메인이 승인 목록에 없으면 인증 요청이 차단됨
- **수정**: **Authentication → Settings → Authorized domains**에 `localhost` 및 배포 도메인 추가

### 3. Firebase 환경 변수 미설정
- **문제**: `VITE_FIREBASE_*` 변수 없이 앱 실행 시 Firebase 초기화 실패
- **수정**: `.env.example` 참고하여 `.env.local`에 7개 Firebase config 값 입력 후 dev 서버 재시작

### 4. 예시 불러오기 단일 예시 제한
- **문제**: 언어별 예시가 리스본 1개뿐이라 다양한 여행지 체험이 어려움
- **수정**: `ref/story_examples.txt` 기반으로 교토·바르셀로나·쿠알라룸푸르 예시 추가, 드롭다운으로 선택 가능하도록 `WriteStory.jsx` 개선

---

## 웹 앱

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

## 모바일 앱 빌드 과정 오류 수정

### 1. NativeWind가 Tailwind CSS v4를 지원하지 않음
- **문제**: `npm install tailwindcss` 시 v4가 설치되어 NativeWind에서 `Error: NativeWind only supports Tailwind CSS v3` 발생
- **수정**: `npm install tailwindcss@3`으로 다운그레이드

### 2. peer dependency 충돌
- **문제**: `react@19.2.3` vs `react-dom@19.2.7` 버전 불일치로 `npm install` ERESOLVE 오류 발생
- **수정**: `npm install --legacy-peer-deps` 플래그 사용

### 3. `uuid` v14 ESM-only 호환성 문제
- **문제**: `uuid` v14는 `"type": "module"` ESM-only 패키지라 Metro 번들러와 호환되지 않음
- **수정**: `uuid` 제거 후 `expo-crypto`의 `Crypto.randomUUID()`로 교체

```ts
// 수정 전 — ESM 호환 불가
import { v4 as uuidv4 } from "uuid";
id: uuidv4()

// 수정 후
import * as Crypto from "expo-crypto";
id: Crypto.randomUUID()
```

### 4. `babel-preset-expo` 미설치
- **문제**: `babel.config.js`에서 `babel-preset-expo` 프리셋을 참조하지만 `create-expo-app` 기본 템플릿에 미포함
- **수정**: `npm install babel-preset-expo --legacy-peer-deps`

### 5. `react-native-worklets` 미설치
- **문제**: `react-native-reanimated` v4가 내부적으로 `react-native-worklets/plugin`을 참조하지만 별도 설치 필요
- **수정**: `npm install react-native-worklets --legacy-peer-deps`

### 6. `StyleSheet.absoluteFillObject` TypeScript 타입 오류
- **문제**: React Native TypeScript 정의에서 `StyleSheet.absoluteFillObject`가 인식되지 않음
- **수정**: `StyleSheet.absoluteFill`로 교체 (동일 기능, 정확한 타입)

```ts
// 수정 전
...StyleSheet.absoluteFillObject

// 수정 후
...StyleSheet.absoluteFill
```

### 7. React Native 0.86 web 번들링 — `ReactDevToolsSettingsManager` 미존재
- **문제**: RN 0.86의 `setUpReactDevTools.js`가 web 플랫폼 전용 stub 없이 `ReactDevToolsSettingsManager`를 require → 웹 번들링 실패
- **원인**: 해당 파일이 `.android.js`, `.ios.js`만 존재하고 `.js` (web fallback)가 없음
- **수정**: 빈 stub 파일 직접 생성

```
node_modules/react-native/src/private/devsupport/rndevtools/ReactDevToolsSettingsManager.js
```

> **참고**: 웹 번들링은 RN 0.86 + Expo SDK 57 조합의 알려진 호환성 이슈입니다. 실제 실행은 Expo Go 앱(QR 코드 스캔) 또는 iOS Simulator(`npx expo start --ios`)를 사용합니다.

---

## API 키 발급

| 서비스 | 발급 URL |
|--------|----------|
| OpenAI | https://platform.openai.com/api-keys |
| Unsplash | https://unsplash.com/developers → New Application → Access Key |
| Firebase | https://console.firebase.google.com/ → 프로젝트 생성 → 웹 앱 등록 |

---

## 데이터 구조 (AsyncStorage / LocalStorage 공통)

```json
{
  "id": "uuid",
  "title": "노을 지는 리스본의 골목길",
  "content": "...",
  "country": "Portugal",
  "city": "Lisbon",
  "place": "Alfama",
  "mood": "romantic",
  "summary": "황금빛 노을이 물드는 리스본의 골목길...",
  "hashtags": ["Lisbon", "Portugal", "Travel", "Sunset"],
  "heroImage": "https://images.unsplash.com/...",
  "heroImageThumb": "https://images.unsplash.com/...&w=200",
  "heroImageAlt": "Lisbon alley at sunset",
  "createdAt": "2026-07-01T10:00:00.000Z"
}
```

---

## 향후 확장 로드맵

| Phase | 내용 |
|-------|------|
| MVP (현재) | GPT 분석 + Unsplash 추천 + LocalStorage + Firebase Google 로그인 + AI 초안 생성 + 데스크톱 3열 UI |
| Phase 2 | 카메라, GPS, 지도, SNS 공유 |
| Phase 3 | Firestore 사용자별 클라우드 동기화 |
| Phase 4 | 음성 입력, AI 에세이 생성, PDF 포토북 |

---

## 라이선스

MIT
