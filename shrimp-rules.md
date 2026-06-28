# Development Guidelines

> AI Agent 전용 운영 규칙 문서. 본 프로젝트(수영 스타일 MBTI 분석 웹앱)에서 코드를 추가/수정할 때 **반드시** 준수한다.

## 프로젝트 개요

- **목적**: 사용자의 수영 스타일을 16가지 MBTI 타입으로 분석하여 캐릭터별 결과를 제공하는 웹앱
- **핵심 기능**: 퀴즈(질문 응답) → 점수 계산 → 16개 MBTI 캐릭터 중 1개 결과 도출 → 결과 페이지 표시 → 소셜 공유
- **기술 스택 (고정, 변경 금지)**:
  - 빌드: **Vite**
  - 프레임워크: **React 18+** (함수형 컴포넌트 + Hooks 전용)
  - 언어: **TypeScript** (strict 모드)
  - 스타일: **TailwindCSS**
  - 라우팅: **react-router-dom**
  - 애니메이션: **Framer Motion**

## 디렉토리 구조 및 책임

```
src/
├── components/   # 재사용 UI 컴포넌트 (PascalCase.tsx)
├── pages/        # 라우트 단위 페이지 (HomePage, QuizPage, ResultPage)
├── data/         # 정적 데이터 (mbtiTypes.ts, questions.ts)
├── types/        # 공용 TS 타입/인터페이스 (index.ts)
├── hooks/        # 커스텀 훅 (useXxx.ts)
├── utils/        # 순수 로직 (scoring.ts, share.ts)
├── assets/       # 캐릭터 이미지 등 정적 자산
├── App.tsx       # 라우터 정의
└── main.tsx      # 엔트리
```

- **퀴즈 질문 데이터**는 반드시 `src/data/questions.ts`에만 둔다. 컴포넌트 내부 하드코딩 **금지**.
- **16개 타입 메타데이터**는 반드시 `src/data/mbtiTypes.ts`에만 둔다.
- **점수 계산 로직**은 반드시 `src/utils/scoring.ts`에만 둔다. 컴포넌트/페이지에서 직접 계산 **금지**.
- **공유 로직**은 반드시 `src/utils/share.ts`에만 둔다.

## 명명 규칙

| 대상 | 규칙 | 예시 |
|------|------|------|
| 컴포넌트 파일/함수 | PascalCase, `.tsx` | `ResultCard.tsx` |
| 페이지 파일 | PascalCase + `Page`, `.tsx` | `ResultPage.tsx` |
| 훅 파일/함수 | camelCase + `use` 접두, `.ts` | `useQuizState.ts` |
| 유틸 파일/함수 | camelCase, `.ts` | `scoring.ts`, `calculateMbtiType` |
| 타입/인터페이스 | PascalCase | `interface MbtiTypeInfo` |
| 정적 데이터 객체 | camelCase | `mbtiTypes`, `quizQuestions` |
| MBTI 코드 상수 | 대문자 4글자 | `"INTJ"`, `"ESFP"` |

- 변수명은 **누가 봐도 의미를 알 수 있게** 명확히 짓는다. `data`, `temp`, `arr` 같은 모호한 이름 **금지**.
- 모든 주석은 **한글**로 작성한다.

## MBTI 데이터 구조 규칙

- `src/types/index.ts`에 16개 MBTI 코드를 union 타입으로 정의한다:

```typescript
// 16가지 MBTI 코드 (이 외의 문자열 사용 금지)
export type MbtiCode =
  | "INTJ" | "INTP" | "ENTJ" | "ENTP"
  | "INFJ" | "INFP" | "ENFJ" | "ENFP"
  | "ISTJ" | "ISFJ" | "ESTJ" | "ESFJ"
  | "ISTP" | "ISFP" | "ESTP" | "ESFP";
```

- 각 타입 메타데이터는 아래 인터페이스를 **반드시** 따른다:

```typescript
export interface MbtiTypeInfo {
  code: MbtiCode;          // MBTI 코드 (key)
  characterName: string;   // 수영 캐릭터 이름
  swimStyle: string;       // 대표 수영 종목/스타일 (예: 접영 스프린터)
  description: string;     // 캐릭터 설명
  strengths: string[];     // 강점 목록
  themeColor: string;      // Tailwind 색상 토큰 또는 hex (예: "#3B82F6")
  imageSrc: string;        // 캐릭터 이미지 경로
}
```

- `mbtiTypes`는 **반드시 16개 모두** 정의한다. 누락 금지.
- `mbtiTypes`는 `Record<MbtiCode, MbtiTypeInfo>` 형태로 작성하여 컴파일 타임에 누락을 강제한다.

## 퀴즈 / 점수 계산 규칙

- 각 질문은 4개 축(`EI`, `SN`, `TF`, `JP`) 중 하나에 기여한다. 질문 데이터에 기여 축과 방향(예: `E` 또는 `I`)을 명시한다.
- `scoring.ts`의 `calculateMbtiType` 함수는 축별 점수를 합산하여 4글자 코드를 조합한다.
- 점수 계산 결과가 유효하지 않거나 16개에 매핑되지 않으면 **fallback 타입**을 반환하고, 절대 예외로 앱이 크래시되게 두지 않는다 (사용자 규칙: 에러 처리 필수).
- 긴 계산 로직은 축별 헬퍼 함수(`resolveAxis` 등)로 **분리**한다.

## 결과 페이지 / 라우팅 규칙

- 라우트 구조 (고정):
  - `/` → `HomePage`
  - `/quiz` → `QuizPage`
  - `/result/:code` → `ResultPage`
- `ResultPage`는 URL 파라미터 `:code`를 읽어 결과를 재현한다. 따라서 **공유 링크만으로 결과 재현이 가능**해야 한다.
- `:code`가 유효한 `MbtiCode`가 아니면 `HomePage`로 리다이렉트하거나 안내 메시지를 표시한다 (에러 처리 필수).
- 라우트를 추가/변경할 때는 `App.tsx`와 `src/pages/`를 **반드시 동시에** 수정한다.

## 소셜 공유 구현 규칙

- `src/utils/share.ts`에 공유 함수를 둔다.
- 우선순위: (1) `navigator.share` (Web Share API) 사용 → (2) 미지원 시 URL 클립보드 복사 폴백.
- 공유 URL은 항상 `/result/:code` 절대 경로를 포함한다.
- `navigator.share`, `navigator.clipboard`는 미지원/거부될 수 있으므로 **반드시 try/catch로 감싸고** 실패 시 사용자에게 안내한다.

## 애니메이션 / 트랜지션 규칙

- 모든 애니메이션은 **Framer Motion**으로 구현한다. CSS `@keyframes` 직접 작성은 단순 효과에 한해 허용하되, 페이지 전환/요소 등장 애니메이션은 Framer Motion을 사용한다.
- 페이지 전환은 `AnimatePresence` + `motion` 컴포넌트로 구현한다.
- 결과 페이지 캐릭터 등장은 `initial`/`animate`/`transition`을 사용한 등장 애니메이션을 적용한다.
- 인라인 `style` 속성으로 레이아웃 스타일을 지정하지 **않는다**. 시각 스타일은 Tailwind 클래스로 처리한다 (애니메이션 motion props 제외).

## 핵심 파일 동기화 규칙 (필수)

다음 변경 시 연관 파일을 **반드시 동시에** 수정한다:

| 변경 대상 | 동시 수정 필요 파일 |
|-----------|---------------------|
| `src/data/mbtiTypes.ts`에 타입 추가/수정 | `src/types/index.ts` (MbtiCode union), `src/assets/` (이미지) |
| `src/data/questions.ts` 축 매핑 변경 | `src/utils/scoring.ts` (계산 로직 검증) |
| 라우트 추가/변경 | `src/App.tsx`, `src/pages/` |
| `MbtiTypeInfo` 인터페이스 변경 | `src/data/mbtiTypes.ts` (전체 16개), 이를 소비하는 모든 컴포넌트 |

## AI 의사결정 기준

- **새 캐릭터 속성이 필요한가?** → `MbtiTypeInfo` 인터페이스 먼저 수정 → 16개 데이터 전부 갱신 → 소비 컴포넌트 갱신.
- **새 페이지가 필요한가?** → `src/pages/`에 PascalCase + `Page` 파일 생성 → `App.tsx` 라우트 등록.
- **재사용 가능한 UI인가?** → `src/components/`. **특정 페이지 전용인가?** → 해당 페이지 파일 또는 하위에 둔다.
- **로직인가 표현인가?** → 순수 로직은 `utils/`, 상태 로직은 `hooks/`, 표현은 컴포넌트.
- 요구사항이 모호하면 위 규칙과 기존 코드 구조를 우선 따르고, 불필요하게 사용자에게 되묻지 않는다.

## 금지사항

- **금지**: `any` 타입 사용. 불가피하면 `unknown` 후 타입 가드.
- **금지**: MBTI 코드를 문자열 리터럴로 산발적 하드코딩. 반드시 `MbtiCode` union/상수 사용.
- **금지**: 컴포넌트 내부에 퀴즈 질문/타입 데이터 하드코딩. `src/data/`에서 import.
- **금지**: 컴포넌트/페이지에서 직접 점수 계산. `scoring.ts` 사용.
- **금지**: 레이아웃 스타일을 인라인 `style`로 지정. Tailwind 클래스 사용.
- **금지**: 클래스형 컴포넌트 사용. 함수형 + Hooks 전용.
- **금지**: 영어 주석. 모든 주석은 한글.
- **금지**: `navigator.share`/`clipboard` 등 실패 가능 API를 try/catch 없이 호출.
- **금지**: 16개 MBTI 타입 중 일부만 정의하고 나머지 누락.
