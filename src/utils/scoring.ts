import {
  FALLBACK_MBTI_CODE,
  isValidMbtiCode,
  type Axis,
  type AxisLetter,
  type AxisScoreMap,
  type MbtiCode,
  type QuizAnswer,
} from '../types'

/** 축별 기본 방향 (동점 시 사용) */
const AXIS_DEFAULT_LETTERS: Record<Axis, [AxisLetter, AxisLetter]> = {
  EI: ['E', 'I'],
  SN: ['S', 'N'],
  TF: ['T', 'F'],
  JP: ['J', 'P'],
}

/** 축에 속하는 두 방향 글자 반환 */
function getAxisLetters(axis: Axis): [AxisLetter, AxisLetter] {
  return AXIS_DEFAULT_LETTERS[axis]
}

/** 빈 축별 점수 맵 생성 */
function createEmptyScoreMap(): AxisScoreMap {
  return { E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0 }
}

/** 응답 배열을 축별 점수로 변환 */
export function buildAxisScores(answers: QuizAnswer[]): AxisScoreMap {
  const scoreMap = createEmptyScoreMap()

  for (const answer of answers) {
    scoreMap[answer.direction] += 1
  }

  return scoreMap
}

/** 한 축에서 승리 방향 글자 결정 (동점 시 기본값) */
export function resolveAxis(axis: Axis, scoreMap: AxisScoreMap): AxisLetter {
  const [positiveLetter, negativeLetter] = getAxisLetters(axis)
  const positiveScore = scoreMap[positiveLetter]
  const negativeScore = scoreMap[negativeLetter]

  if (positiveScore >= negativeScore) {
    return positiveLetter
  }

  return negativeLetter
}

/** 4축 점수를 조합해 최종 MBTI 코드 도출 */
export function calculateMbtiType(answers: QuizAnswer[]): MbtiCode {
  if (answers.length === 0) {
    return FALLBACK_MBTI_CODE
  }

  try {
    const scoreMap = buildAxisScores(answers)
    const mbtiCode =
      resolveAxis('EI', scoreMap) +
      resolveAxis('SN', scoreMap) +
      resolveAxis('TF', scoreMap) +
      resolveAxis('JP', scoreMap)

    if (isValidMbtiCode(mbtiCode)) {
      return mbtiCode
    }

    return FALLBACK_MBTI_CODE
  } catch {
    return FALLBACK_MBTI_CODE
  }
}
