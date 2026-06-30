# 수영 스타일 MBTI

> 나의 수영 스타일은 어떤 캐릭터일까? 16개의 MBTI 타입으로 알아보는 수영 성격 분석 웹앱

## 📖 소개

16문항의 퀴즈를 통해 수영장에서의 나의 행동 패턴을 분석하고, EI·SN·TF·JP 4개 축 점수를 기반으로 16가지 수영 MBTI 캐릭터 중 하나를 도출합니다. 결과 페이지는 고유 URL로 공유할 수 있어, 친구에게 내 수영 스타일을 바로 전달할 수 있습니다.

## ✨ 주요 기능

- **16문항 퀴즈**: EI(외향/내향)·SN(감각/직관)·TF(사고/감정)·JP(판단/인식) 4축 각 4문항
- **16가지 수영 캐릭터**: 전략가 돌고래, 열정 펭귄, 파티 고래 등 개성 있는 캐릭터로 결과 표현
- **공유 가능한 결과 링크**: `/result/:code` URL로 언제든지 결과 재현 및 공유 가능
- **소셜 공유**: Web Share API 우선 사용, 미지원 브라우저는 클립보드 복사로 자동 폴백
- **페이지 전환 애니메이션**: Framer Motion 기반 부드러운 화면 전환
- **반응형 UI**: 모바일·데스크탑 대응, `prefers-reduced-motion` 지원

## 🛠 기술 스택

| 분류 | 기술 |
|------|------|
| UI 라이브러리 | React 19 |
| 언어 | TypeScript (strict) |
| 스타일링 | Tailwind CSS v4 |
| 애니메이션 | Framer Motion |
| 라우팅 | React Router DOM v7 |
| 빌드 도구 | Vite 8 |
| 린터 | oxlint |

## 📋 시작하기

### 사전 요구사항

- Node.js 18.0.0 이상
- npm

### 설치

```bash
# 저장소 클론
git clone https://github.com/kikjs75/swim-mbti.git
cd swim-mbti

# 의존성 설치
npm install
```

### 실행

```bash
# 개발 서버 실행 (http://localhost:5173)
npm run dev

# 프로덕션 빌드
npm run build

# 빌드 결과물 미리보기
npm run preview

# 코드 린트
npm run lint
```

## 📁 프로젝트 구조

```
swim-mbti/
├── src/
│   ├── components/         # 공용 UI 컴포넌트
│   │   ├── Button.tsx
│   │   ├── PageTransition.tsx
│   │   └── ProgressBar.tsx
│   ├── data/               # 정적 데이터
│   │   ├── mbtiTypes.ts    # 16개 수영 MBTI 캐릭터 정의
│   │   └── questions.ts    # 16문항 퀴즈 질문
│   ├── hooks/
│   │   └── useQuizState.ts # 퀴즈 진행 상태 관리 훅
│   ├── pages/              # 페이지 컴포넌트
│   │   ├── HomePage.tsx    # 소개 및 퀴즈 시작
│   │   ├── QuizPage.tsx    # 16문항 퀴즈
│   │   └── ResultPage.tsx  # MBTI 결과 및 공유
│   ├── types/
│   │   └── index.ts        # 공용 TypeScript 타입
│   ├── utils/
│   │   ├── scoring.ts      # 축별 점수 계산 및 MBTI 코드 도출
│   │   └── share.ts        # 소셜 공유 유틸리티
│   ├── App.tsx
│   └── main.tsx
└── public/
```

## 🗺 라우트

| 경로 | 페이지 | 설명 |
|------|--------|------|
| `/` | HomePage | 앱 소개 및 퀴즈 시작 |
| `/quiz` | QuizPage | 16문항 퀴즈 진행 |
| `/result/:code` | ResultPage | MBTI 결과 확인 및 공유 (공유 링크로 직접 접근 가능) |

## 🐬 수영 MBTI 캐릭터 목록

| MBTI | 캐릭터명 | 수영 스타일 |
|------|---------|-----------|
| INTJ | 전략가 돌고래 | 접영 스프린터 |
| INTP | 탐구하는 물개 | 배영 기술자 |
| ENTJ | 리더십 상어 | 자유형 페이스메이커 |
| ENTP | 아이디어 해마 | 버터플라이 실험가 |
| INFJ | 통찰력 문어 | 접영 아티스트 |
| INFP | 꿈꾸는 인어 | 배영 낭만주의자 |
| ENFJ | 격려자 돌고래 | 단체 수영 코치 |
| ENFP | 열정 펭귄 | 자유형 탐험가 |
| ISTJ | 규칙 수영 선수 | 정형 백스트로크 |
| ISFJ | 헌신 수호자 | 부드러운 브레스트스트로크 |
| ESTJ | 효율 카이퍼 | 기록 단축 스프린터 |
| ESFJ | 사교 물고기 | 단체 수영 동호인 |
| ISTP | 장인 바다표범 | 기계적 스트로크 |
| ISFP | 예술가 물갈퀴 | 자유형 아티스트 |
| ESTP | 액션 잭물범 | 다이빙 스타터 |
| ESFP | 파티 고래 | 수중 쇼맨 |
