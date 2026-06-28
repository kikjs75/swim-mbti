import type { QuizQuestion } from '../types'

/** 수영 MBTI 퀴즈 질문 (4축 EI/SN/TF/JP, 축당 4문항) */
export const quizQuestions: QuizQuestion[] = [
  // EI 축 — 외향(E) vs 내향(I)
  {
    id: 1,
    text: '수영장에 도착하면 나는…',
    axis: 'EI',
    options: [
      { label: '먼저 친구들과 인사하고 함께 준비운동한다', direction: 'E' },
      { label: '조용히 자리를 잡고 혼자 몸을 푼다', direction: 'I' },
    ],
  },
  {
    id: 2,
    text: '레인에서 수영할 때 나는…',
    axis: 'EI',
    options: [
      { label: '옆 레인 사람과 눈인사하며 에너지를 나눈다', direction: 'E' },
      { label: '내 호흡과 스트로크에만 집중한다', direction: 'I' },
    ],
  },
  {
    id: 3,
    text: '수영 후 나는…',
    axis: 'EI',
    options: [
      { label: '샤워실에서 수영 이야기를 나눈다', direction: 'E' },
      { label: '빠르게 정리하고 혼자 쉰다', direction: 'I' },
    ],
  },
  {
    id: 4,
    text: '단체 수영 수업에서 나는…',
    axis: 'EI',
    options: [
      { label: '앞에서 분위기를 이끄는 편이다', direction: 'E' },
      { label: '뒤에서 조용히 따라 하는 편이다', direction: 'I' },
    ],
  },

  // SN 축 — 감각(S) vs 직관(N)
  {
    id: 5,
    text: '수영 기술을 배울 때 나는…',
    axis: 'SN',
    options: [
      { label: '코치의 구체적인 동작 지시를 따른다', direction: 'S' },
      { label: '전체적인 물의 느낌을 먼저 파악한다', direction: 'N' },
    ],
  },
  {
    id: 6,
    text: '훈련 계획을 세울 때 나는…',
    axis: 'SN',
    options: [
      { label: '거리·시간·횟수 등 수치를 정확히 기록한다', direction: 'S' },
      { label: '느낌과 컨디션에 따라 유연하게 조절한다', direction: 'N' },
    ],
  },
  {
    id: 7,
    text: '새로운 수영 종목에 도전할 때…',
    axis: 'SN',
    options: [
      { label: '기본 동작부터 차근차근 익힌다', direction: 'S' },
      { label: '상상한 스타일을 바로 시도해본다', direction: 'N' },
    ],
  },
  {
    id: 8,
    text: '수영 실력 향상에 대해 나는…',
    axis: 'SN',
    options: [
      { label: '반복 연습으로 근육 기억을 만든다', direction: 'S' },
      { label: '새로운 아이디어와 변화를 시도한다', direction: 'N' },
    ],
  },

  // TF 축 — 사고(T) vs 감정(F)
  {
    id: 9,
    text: '기록이 나오지 않을 때 나는…',
    axis: 'TF',
    options: [
      { label: '데이터를 분석해 원인을 찾는다', direction: 'T' },
      { label: '감정적으로 좌절하거나 동기를 되찾는다', direction: 'F' },
    ],
  },
  {
    id: 10,
    text: '팀 수영 대회에서 나는…',
    axis: 'TF',
    options: [
      { label: '승리 전략과 기록 단축에 집중한다', direction: 'T' },
      { label: '팀원들의 기분과 분위기를 챙긴다', direction: 'F' },
    ],
  },
  {
    id: 11,
    text: '코치의 피드백을 받을 때…',
    axis: 'TF',
    options: [
      { label: '객관적으로 받아들이고 개선한다', direction: 'T' },
      { label: '격려와 공감이 더 동기부여가 된다', direction: 'F' },
    ],
  },
  {
    id: 12,
    text: '수영을 계속하는 이유는…',
    axis: 'TF',
    options: [
      { label: '기록 향상과 기술 완성이 목표다', direction: 'T' },
      { label: '물속에서 느끼는 즐거움과 관계다', direction: 'F' },
    ],
  },

  // JP 축 — 판단(J) vs 인식(P)
  {
    id: 13,
    text: '수영 연습 일정은…',
    axis: 'JP',
    options: [
      { label: '미리 정해진 계획대로 진행한다', direction: 'J' },
      { label: '그날 기분과 컨디션에 맞춘다', direction: 'P' },
    ],
  },
  {
    id: 14,
    text: '수영장에 갈 준비물은…',
    axis: 'JP',
    options: [
      { label: '항상 같은 가방에 정리해 둔다', direction: 'J' },
      { label: '출발 직전에 챙기는 편이다', direction: 'P' },
    ],
  },
  {
    id: 15,
    text: '대회나 이벤트 전에 나는…',
    axis: 'JP',
    options: [
      { label: '시간표와 전략을 미리 확정한다', direction: 'J' },
      { label: '당일 상황을 보며 유연하게 대응한다', direction: 'P' },
    ],
  },
  {
    id: 16,
    text: '수영 목표 설정에 대해…',
    axis: 'JP',
    options: [
      { label: '분기·월 단위로 명확한 목표를 세운다', direction: 'J' },
      { label: '대략적인 방향만 정하고 흘러가게 둔다', direction: 'P' },
    ],
  },
]
