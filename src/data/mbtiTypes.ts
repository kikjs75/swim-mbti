import type { MbtiCode, MbtiTypeInfo } from '../types'

/** 16개 수영 MBTI 캐릭터 메타데이터 (누락 시 컴파일 에러) */
export const mbtiTypes: Record<MbtiCode, MbtiTypeInfo> = {
  INTJ: {
    code: 'INTJ',
    characterName: '전략가 돌고래',
    swimStyle: '접영 스프린터',
    description:
      '수영장을 전장처럼 분석하며, 효율적인 스트로크와 정확한 타이밍으로 목표 기록을 향해 나아갑니다.',
    strengths: ['장기 전략 수립', '완벽한 폼 분석', '자기 주도 훈련'],
    themeColor: '#4F46E5',
    imageSrc: '/characters/placeholder.svg',
  },
  INTP: {
    code: 'INTP',
    characterName: '탐구하는 물개',
    swimStyle: '배영 기술자',
    description:
      '수영 이론과 기술을 끊임없이 탐구하며, 독창적인 연습법으로 자신만의 스타일을 완성합니다.',
    strengths: ['기술적 실험', '문제 해결력', '유연한 적응'],
    themeColor: '#7C3AED',
    imageSrc: '/characters/placeholder.svg',
  },
  ENTJ: {
    code: 'ENTJ',
    characterName: '리더십 상어',
    swimStyle: '자유형 페이스메이커',
    description:
      '레인을 장악하는 카리스마로 팀을 이끌며, 기록 단축을 위한 과감한 전략을 실행합니다.',
    strengths: ['목표 지향 리더십', '강한 추진력', '경쟁 전략'],
    themeColor: '#DC2626',
    imageSrc: '/characters/placeholder.svg',
  },
  ENTP: {
    code: 'ENTP',
    characterName: '아이디어 해마',
    swimStyle: '버터플라이 실험가',
    description:
      '정형화된 수영에 지루함을 느끼고, 새로운 드릴과 도전적인 종목으로 수영을 즐깁니다.',
    strengths: ['창의적 훈련', '빠른 학습', '도전 정신'],
    themeColor: '#EA580C',
    imageSrc: '/characters/placeholder.svg',
  },
  INFJ: {
    code: 'INFJ',
    characterName: '통찰력 문어',
    swimStyle: '접영 아티스트',
    description:
      '물의 흐름을 깊이 이해하며, 우아하고 조화로운 스트로크로 수영의 예술성을 추구합니다.',
    strengths: ['섬세한 감각', '집중력', '장기 비전'],
    themeColor: '#059669',
    imageSrc: '/characters/placeholder.svg',
  },
  INFP: {
    code: 'INFP',
    characterName: '꿈꾸는 인어',
    swimStyle: '배영 낭만주의자',
    description:
      '수영을 통해 내면의 평화를 찾으며, 감성적이고 유연한 움직임으로 물과 하나가 됩니다.',
    strengths: ['감성적 집중', '유연한 리듬', '자기 성찰'],
    themeColor: '#0D9488',
    imageSrc: '/characters/placeholder.svg',
  },
  ENFJ: {
    code: 'ENFJ',
    characterName: '격려자 돌고래',
    swimStyle: '단체 수영 코치',
    description:
      '동료들의 성장을 돕는 따뜻한 리더로, 함께하는 수영에서 가장 큰 보람을 느낍니다.',
    strengths: ['팀 격려', '소통 능력', '공감 리더십'],
    themeColor: '#2563EB',
    imageSrc: '/characters/placeholder.svg',
  },
  ENFP: {
    code: 'ENFP',
    characterName: '열정 펭귄',
    swimStyle: '자유형 탐험가',
    description:
      '수영장 어디서나 에너지를 발산하며, 새로운 친구와 종목을 만나는 것을 즐깁니다.',
    strengths: ['열정적 에너지', '사교성', '다재다능'],
    themeColor: '#D97706',
    imageSrc: '/characters/placeholder.svg',
  },
  ISTJ: {
    code: 'ISTJ',
    characterName: '규칙 수영 선수',
    swimStyle: '정형 백스타로크',
    description:
      '꾸준한 루틴과 정확한 폼으로 안정적인 기록을 유지하는 신뢰할 수 있는 수영인입니다.',
    strengths: ['꾸준한 훈련', '정확한 폼', '신뢰성'],
    themeColor: '#1E40AF',
    imageSrc: '/characters/placeholder.svg',
  },
  ISFJ: {
    code: 'ISFJ',
    characterName: '헌신 수호자',
    swimStyle: '부드러운 브레스트스트로크',
    description:
      '조용히 실력을 쌓아가며, 팀원들을 세심하게 챙기는 따뜻한 수영 동료입니다.',
    strengths: ['세심한 배려', '안정적 기술', '꾸준함'],
    themeColor: '#047857',
    imageSrc: '/characters/placeholder.svg',
  },
  ESTJ: {
    code: 'ESTJ',
    characterName: '효율 카이퍼',
    swimStyle: '기록 단축 스프린터',
    description:
      '체계적인 훈련 계획과 강한 실행력으로 목표 기록을 빠르게 달성하는 실용주의자입니다.',
    strengths: ['체계적 계획', '강한 실행력', '기록 관리'],
    themeColor: '#B91C1C',
    imageSrc: '/characters/placeholder.svg',
  },
  ESFJ: {
    code: 'ESFJ',
    characterName: '사교 물고기',
    swimStyle: '단체 수영 동호인',
    description:
      '수영을 통해 사람들과 어울리는 것을 좋아하며, 분위기 메이커 역할을 자처합니다.',
    strengths: ['친화력', '팀워크', '긍정 에너지'],
    themeColor: '#DB2777',
    imageSrc: '/characters/placeholder.svg',
  },
  ISTP: {
    code: 'ISTP',
    characterName: '장인 바다표범',
    swimStyle: '기계적 스트로크',
    description:
      '몸의 감각으로 최적의 스트로크를 찾아내며, 실용적이고 효율적인 수영을 추구합니다.',
    strengths: ['신체 감각', '실용적 기술', '침착함'],
    themeColor: '#475569',
    imageSrc: '/characters/placeholder.svg',
  },
  ISFP: {
    code: 'ISFP',
    characterName: '예술가 물갈퀴',
    swimStyle: '자유형 아티스트',
    description:
      '수영을 예술처럼 표현하며, 자유롭고 감각적인 움직임으로 물속에서 자신만의 세계를 만듭니다.',
    strengths: ['감각적 표현', '유연성', '개성'],
    themeColor: '#A855F7',
    imageSrc: '/characters/placeholder.svg',
  },
  ESTP: {
    code: 'ESTP',
    characterName: '액션 잭물범',
    swimStyle: '다이빙 스타터',
    description:
      '즉흥적이고 대담한 수영으로 스릴을 즐기며, 경쟁 상황에서 빛을 발합니다.',
    strengths: ['순발력', '대담함', '경쟁력'],
    themeColor: '#E11D48',
    imageSrc: '/characters/placeholder.svg',
  },
  ESFP: {
    code: 'ESFP',
    characterName: '파티 고래',
    swimStyle: '수중 쇼맨',
    description:
      '수영장의 분위기를 띄우는 엔터테이너로, 즐거움과 에너지를 나누는 것을 최우선으로 합니다.',
    strengths: ['엔터테인먼트', '에너지', '즉흥성'],
    themeColor: '#F59E0B',
    imageSrc: '/characters/placeholder.svg',
  },
}
