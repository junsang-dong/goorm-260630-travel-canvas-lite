# TravelCanvas Mobile

## React Native + Expo 기반 AI 여행 저널 앱

### 기술명세서 (MVP v1.0)

> **"Write your journey. AI paints the memory."**

---

# 1. 프로젝트 개요

## 프로젝트명

**TravelCanvas Mobile**

여행자가 여행 중 간단한 글을 작성하면 AI 에이전트가 내용을 분석하여 적절한 이미지를 추천하고, 하나의 감성적인 여행 일지를 완성하는 모바일 앱입니다.

이번 프로젝트의 목적은 **React Native 기반의 AI Agent 앱 개발**을 경험하는 것입니다.

복잡한 회원가입이나 서버 구축 없이

* GPT API
* Unsplash API
* AsyncStorage

만으로 동작하는 완전한 모바일 MVP를 구현합니다.

---

# 2. 개발 목표

사용자는 단 1분 안에 여행 기록을 남길 수 있습니다.

```text
여행 글 작성

↓

AI 분석

↓

Unsplash 이미지 추천

↓

이미지 선택

↓

여행 카드 생성

↓

Timeline 저장
```

복잡한 기능은 모두 제거하고

**"빠르게 기록하고 아름답게 남긴다."**

라는 경험에 집중합니다.

---

# 3. 핵심 기능

## ① 새 여행 기록

입력

* 제목
* 여행 이야기(300~500자)

예)

```
노을 지는 리스본의 골목길

...
```

---

## ② AI 여행 분석

GPT가 자동 생성

* 국가
* 도시
* 장소
* 분위기
* 검색 키워드
* 해시태그
* 한 줄 요약

예)

```
Portugal

Lisbon

Yellow Tram

Cafe

Sunset

Pastel de Nata
```

---

## ③ AI 이미지 추천

GPT가 만든 검색어

↓

Unsplash API 검색

↓

9장의 이미지 추천

```
□□□□□□□□□

□□□□□□□□□

□□□□□□□□□
```

사용자가 한 장 선택

---

## ④ 여행 카드 생성

```
Hero Image

노을 지는 리스본의 골목길

Portugal

Lisbon

본문

...

#Lisbon

#Portugal

#Travel
```

---

## ⑤ Timeline

Polarsteps 스타일

```
오늘

↓

리스본

↓

포르투

↓

도쿄
```

---

# 4. AI Agent Workflow

```text
사용자

↓

여행 글 입력

↓

Planner

↓

GPT API

↓

여행 분석

↓

검색어 생성

↓

Unsplash API

↓

이미지 추천

↓

사용자 선택

↓

Story Generator

↓

AsyncStorage 저장

↓

Timeline 업데이트
```

AI Agent는

* GPT
* Unsplash
* Storage

세 개의 Tool을 사용하는 구조입니다.

---

# 5. 화면 구성

## Splash

```
TravelCanvas

Write your journey.
```

---

## Home

```
TravelCanvas

＋ New Story

최근 여행

Timeline
```

---

## Write Story

```
제목

____________________

본문

____________________

____________________

____________________

[AI 이미지 찾기]
```

---

## Image Picker

```
□ □ □

□ □ □

□ □ □
```

---

## Story

```
대표 이미지

제목

날짜

본문

태그
```

---

## Timeline

```
오늘

↓

리스본

↓

도쿄

↓

부산
```

---

# 6. 모바일 UX

## Bottom Navigation

```
Home

Write

Timeline

Settings
```

---

## Floating Action Button

```
＋
```

새 여행 기록

---

## Swipe

좌우 스와이프

↓

이전 여행 보기

---

# 7. 데이터 저장

로그인 없음

DB 없음

AsyncStorage 사용

예)

```json
{
  "id":"uuid",
  "title":"노을 지는 리스본",
  "content":"...",
  "country":"Portugal",
  "city":"Lisbon",
  "summary":"...",
  "hashtags":[
      "Lisbon",
      "Travel"
  ],
  "heroImage":"...",
  "createdAt":"..."
}
```

---

# 8. 프로젝트 구조

```text
travelcanvas-mobile/

app/

    index.tsx

    write.tsx

    story.tsx

    timeline.tsx

components/

    StoryCard.tsx

    HeroImage.tsx

    ImagePicker.tsx

    BottomTab.tsx

services/

    openai.ts

    unsplash.ts

    storage.ts

hooks/

types/

utils/

assets/

constants/
```

---

# 9. 기술 스택

| 영역          | 기술                                 |
| ----------- | ---------------------------------- |
| Framework   | React Native + Expo                |
| Language    | TypeScript                         |
| Navigation  | Expo Router                        |
| UI          | NativeWind + Tailwind CSS          |
| Component   | React Native Paper 또는 Gluestack UI |
| AI          | GPT API                            |
| Image       | Unsplash API                       |
| Storage     | AsyncStorage                       |
| Image Cache | Expo Image                         |
| Icons       | Expo Vector Icons                  |
| Build       | Expo EAS                           |
| 배포          | App Store / Google Play            |

---

# 10. 사용 라이브러리

```bash
expo

expo-router

nativewind

expo-image

expo-status-bar

expo-font

expo-location

expo-image-picker

expo-camera

@react-native-async-storage/async-storage

react-native-safe-area-context

react-native-reanimated

react-native-gesture-handler
```

---

# 11. 서비스 계층

```
services/

openai.ts

unsplash.ts

storage.ts
```

### openai.ts

* 여행 분석
* 키워드 생성
* 태그 생성
* 요약 생성

---

### unsplash.ts

* 이미지 검색

---

### storage.ts

* 저장
* 삭제
* 수정
* 조회

---

# 12. AsyncStorage

```
saveStory()

loadStories()

deleteStory()

updateStory()
```

웹 버전의 LocalStorage와 동일한 인터페이스를 유지합니다.

---

# 13. AI Prompt

## Prompt 1

```
여행 글에서

국가

도시

장소

분위기

검색 키워드

JSON 생성
```

---

## Prompt 2

```
해시태그 10개 생성
```

---

## Prompt 3

```
100자 요약

30자 요약
```

---

# 14. 향후 모바일 기능

## Camera

사진 촬영

↓

대표 이미지 사용

---

## Gallery

앨범 선택

↓

대표 이미지 사용

---

## GPS

현재 위치 저장

```
Portugal

Lisbon

Alfama
```

---

## 지도

React Native Maps

```
📍

리스본

↓

포르투

↓

신트라
```

---

## 공유

SNS

* Instagram
* Threads
* Facebook
* 카카오톡

---

# 15. 개발 순서

| 단계 | 구현 내용                           |
| -- | ------------------------------- |
| 1  | Expo 프로젝트 생성                    |
| 2  | Expo Router 및 NativeWind 설정     |
| 3  | 공통 레이아웃 및 Bottom Navigation 구현  |
| 4  | 여행 글 작성 화면 개발                   |
| 5  | GPT API 연동(장소 분석·요약·태그 생성)      |
| 6  | Unsplash API 연동 및 이미지 추천        |
| 7  | 대표 이미지 선택 및 여행 카드 생성            |
| 8  | AsyncStorage 저장 및 Timeline 구현   |
| 9  | Expo Image 최적화 및 성능 개선          |
| 10 | Expo EAS Build 및 Android/iOS 배포 |

---

# 16. AI Agent 아키텍처

```text
                User

                  │

                  ▼

         Travel Planner Agent

                  │

     ┌────────────┼────────────┐

     ▼            ▼            ▼

 GPT Tool   Unsplash Tool   Storage Tool

     │            │            │

     └────────────┼────────────┘

                  ▼

         Story Composer

                  ▼

          Timeline Renderer
```

이 구조는 향후 LangGraph, MCP, 멀티 에이전트 구조로도 자연스럽게 확장할 수 있습니다.

---

# 17. 향후 확장 로드맵

### Phase 1 (MVP)

* 여행 글 작성
* GPT 분석
* Unsplash 추천
* AsyncStorage
* Timeline

---

### Phase 2

* 카메라
* GPS
* 지도
* SNS 공유
* 여행 통계

---

### Phase 3

* 로그인
* Supabase
* 클라우드 동기화
* 여러 기기 연동

---

### Phase 4

* 음성 입력
* AI 여행 에세이 생성
* AI 여행 일정 추천
* AI 여행 영상 스크립트 생성
* PDF·포토북 생성

---

# 18. NextPlatform 교육용 권장 아키텍처

이번 프로젝트는 단순한 모바일 앱이 아니라 **AI Agent 기반 크로스플랫폼 애플리케이션**의 출발점으로 설계하는 것을 권장합니다.

```text
                GPT API
                   │
            Unsplash API
                   │
        Shared AI Service Layer
                   │
        ┌──────────┴──────────┐
        │                     │
 React + Vite          React Native
   (Web)              (iOS / Android)
        │                     │
        └──────────┬──────────┘
                   │
      @nextplatform/multi-llm-sdk
                   │
            AI Gateway (향후)
                   │
 OpenAI · Gemini · Claude · Perplexity · Local LLM
```

이 구조를 적용하면 **웹과 모바일이 동일한 AI 서비스 계층을 공유**할 수 있으며, 향후 자체 **AI Gateway**와 멀티 LLM SDK를 연결하더라도 UI 코드 변경을 최소화할 수 있습니다. 이는 교육용 실습과 실제 서비스 개발 모두에 적합한 확장 가능한 아키텍처입니다.
