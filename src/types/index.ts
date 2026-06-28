// 16가지 MBTI 코드 (이 외의 문자열 사용 금지)
export type MbtiCode =
  | 'INTJ'
  | 'INTP'
  | 'ENTJ'
  | 'ENTP'
  | 'INFJ'
  | 'INFP'
  | 'ENFJ'
  | 'ENFP'
  | 'ISTJ'
  | 'ISFJ'
  | 'ESTJ'
  | 'ESFJ'
  | 'ISTP'
  | 'ISFP'
  | 'ESTP'
  | 'ESFP'

/** MBTI 4축 중 하나 */
export type Axis = 'EI' | 'SN' | 'TF' | 'JP'

/** 각 축에서 선택 가능한 방향 글자 */
export type AxisLetter = 'E' | 'I' | 'S' | 'N' | 'T' | 'F' | 'J' | 'P'

/** 16개 MBTI 코드 전체 목록 (타입 가드·순회용) */
export const MBTI_CODES: readonly MbtiCode[] = [
  'INTJ',
  'INTP',
  'ENTJ',
  'ENTP',
  'INFJ',
  'INFP',
  'ENFJ',
  'ENFP',
  'ISTJ',
  'ISFJ',
  'ESTJ',
  'ESFJ',
  'ISTP',
  'ISFP',
  'ESTP',
  'ESFP',
] as const

/** 점수 계산 실패 시 반환할 기본 타입 */
export const FALLBACK_MBTI_CODE: MbtiCode = 'ISFP'

export interface MbtiTypeInfo {
  code: MbtiCode
  characterName: string
  swimStyle: string
  description: string
  strengths: string[]
  themeColor: string
  imageSrc: string
}

export interface QuizOption {
  label: string
  direction: AxisLetter
}

export interface QuizQuestion {
  id: number
  text: string
  axis: Axis
  options: [QuizOption, QuizOption]
}

/** 사용자가 선택한 퀴즈 응답 한 건 */
export interface QuizAnswer {
  questionId: number
  axis: Axis
  direction: AxisLetter
}

/** 축별 누적 점수 (양쪽 방향 모두 기록) */
export type AxisScoreMap = Record<AxisLetter, number>

/** 문자열이 유효한 MbtiCode인지 검사 */
export function isValidMbtiCode(code: string): code is MbtiCode {
  return (MBTI_CODES as readonly string[]).includes(code)
}
