# TravelCanvas Lite

## AI Agent 기반 여행 저널 웹앱 (실습용 MVP)

> **"Write once. Let AI illustrate your journey."**

---

# 1. 프로젝트 목표

여행자가 **300~500자의 여행 글**을 작성하면,

AI 에이전트가

* 여행지를 분석하고
* 이미지 검색어를 생성하고
* Unsplash에서 관련 사진을 추천하며
* 사용자가 대표 이미지를 선택하면
* 하나의 아름다운 여행 일지를 생성하는 웹앱을 구현한다.

오늘 실습의 핵심은 **AI Agent가 여러 도구(GPT API, Unsplash API, Browser LocalStorage)를 오케스트레이션하는 흐름을 이해하는 것**이다.

---

# 2. MVP 핵심 기능

### Step 1

여행 글 작성

↓

### Step 2

GPT가 글 분석

↓

### Step 3

검색 키워드 생성

↓

### Step 4

Unsplash 검색

↓

### Step 5

사용자 이미지 선택

↓

### Step 6

여행 카드 생성

↓

### Step 7

LocalStorage 저장

↓

### Step 8

Timeline 표시

---

# 3. AI Agent Workflow

```text
사용자

↓

여행 글 입력

↓

AI Agent

↓

GPT API

↓

여행지 분석

↓

검색 키워드 생성

↓

Unsplash API 호출

↓

이미지 목록 반환

↓

사용자 선택

↓

Story Generator

↓

Travel Story 생성

↓

LocalStorage 저장

↓

Timeline 업데이트
```

이 구조는 **하나의 AI 에이전트가 GPT와 Unsplash를 순차적으로 사용하는 전형적인 Tool Use 예제**입니다.

---

# 4. 화면 구성

## Home

```text
----------------------------------

TravelCanvas Lite

+ New Story

최근 여행

Timeline

----------------------------------
```

---

## Write Story

```text
제목

___________________

본문

___________________

___________________

___________________

[AI 이미지 찾기]
```

300~500자 권장

---

## AI Image Picker

```text
□□□□□□□□

□□□□□□□□

□□□□□□□□
```

Unsplash 이미지 9장

클릭

↓

대표 이미지 선택

---

## Travel Story

```text
Hero Image

제목

날짜

도시

본문

AI Tags

#Kyoto

#Rain

#Temple
```

---

## Timeline

```text
오늘

↓

교토

↓

오사카

↓

부산
```

---

# 5. AI Agent 역할

AI는 단순한 채팅이 아니라 여러 작업을 수행하는 **작업 오케스트레이터** 역할을 담당한다.

### Agent Task 1

여행 글 분석

출력

* 국가
* 도시
* 장소

---

### Agent Task 2

검색어 생성

예

```text
Kyoto alley

Japanese temple

Rain street

Matcha
```

---

### Agent Task 3

해시태그 생성

```text
#Kyoto

#Japan

#Travel

#Rain

#Tea
```

---

### Agent Task 4

여행 요약

100자

30자

한 줄 소개

---

# 6. Tool 구성

| Tool                 | 역할                      |
| -------------------- | ----------------------- |
| GPT API              | 글 분석, 키워드 생성, 태그 생성, 요약 |
| Unsplash API         | 이미지 검색                  |
| Browser LocalStorage | 여행 일지 저장                |
| Vercel               | 웹앱 배포                   |

백엔드 서버 없이 브라우저와 외부 API만으로 동작하는 구조입니다.

---

# 7. LocalStorage 구조

```json
[
  {
    "id": "uuid",
    "title": "비 오는 교토",
    "content": "...",
    "city": "Kyoto",
    "country": "Japan",
    "summary": "...",
    "hashtags": [
      "Kyoto",
      "Japan"
    ],
    "heroImage": "...",
    "createdAt": "2026-06-30"
  }
]
```

페이지를 새로고침해도 기록이 유지됩니다.

---

# 8. 프로젝트 구조

```text
travelcanvas-lite/

src/

├── pages/
│   ├── Home.jsx
│   ├── WriteStory.jsx
│   ├── Timeline.jsx
│   ├── Story.jsx
│
├── components/
│   ├── StoryCard.jsx
│   ├── ImagePicker.jsx
│   ├── HeroImage.jsx
│   ├── TimelineCard.jsx
│
├── services/
│   ├── openai.js
│   ├── unsplash.js
│   ├── storage.js
│
├── hooks/
│
├── utils/
│
└── assets/
```

---

# 9. 기술 스택

| 영역           | 기술                                |
| ------------ | --------------------------------- |
| Frontend     | React + Vite                      |
| UI           | Tailwind CSS + shadcn/ui          |
| AI           | GPT API                           |
| Image Search | Unsplash API                      |
| Storage      | Browser LocalStorage              |
| 상태 관리        | React Hooks (useState, useEffect) |
| 배포           | Vercel                            |

---

# 10. 개발 순서

| 단계 | 구현 내용                       |
| -- | --------------------------- |
| 1  | React + Vite 프로젝트 생성        |
| 2  | Tailwind CSS 및 shadcn/ui 적용 |
| 3  | 여행 글 입력 화면 구현               |
| 4  | GPT API 연동(장소 분석·검색어·태그 생성) |
| 5  | Unsplash API 연동 및 이미지 추천    |
| 6  | 대표 이미지 선택 기능 구현             |
| 7  | 여행 카드 자동 생성                 |
| 8  | LocalStorage 저장 및 불러오기      |
| 9  | Timeline 화면 구현              |
| 10 | Vercel 배포                   |

---

# 11. AI 에이전트 관점의 설계 포인트

이번 실습에서는 **AI Agent 패턴**을 명확하게 경험할 수 있도록 설계합니다.

```text
User

↓

Planner
(무엇을 해야 하는가?)

↓

GPT Tool
(여행 글 분석)

↓

Unsplash Tool
(이미지 검색)

↓

Story Generator
(결과 조합)

↓

Local Storage Tool
(저장)

↓

UI Renderer
(Timeline 표시)
```

이는 **ReAct(Reason + Act)** 패턴과 Tool Calling의 가장 기본적인 형태를 학습하기에 적합합니다.

---

# 12. 향후 확장 방향

오늘은 실습을 위해 구조를 단순화하지만, 이후에는 다음과 같이 자연스럽게 확장할 수 있습니다.

| Lite(MVP)      | Professional                   |
| -------------- | ------------------------------ |
| LocalStorage   | Supabase/PostgreSQL            |
| 단일 사용자         | 로그인 및 사용자별 데이터                 |
| 단일 AI Agent    | LangGraph 기반 멀티 에이전트           |
| GPT + Unsplash | GPT + 지도 API + 날씨 API + 환율 API |
| 개인 여행 기록       | 여행 커뮤니티 및 공유 기능                |

이 구조는 **"AI Agent → Tool Use → 결과 생성"**이라는 핵심 흐름을 유지하면서도, 향후 실제 서비스 수준의 아키텍처로 무리 없이 확장할 수 있는 기반이 됩니다.
