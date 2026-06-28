import { motion, useReducedMotion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { Button } from '../components/Button'

/** 홈 페이지 — 소개 및 퀴즈 시작 */
export function HomePage() {
  const navigate = useNavigate()
  const shouldReduceMotion = useReducedMotion()

  return (
    <main className="flex min-h-svh flex-col items-center justify-center bg-gradient-to-b from-sky-100 to-white px-6 py-12 text-center">
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: shouldReduceMotion ? 0 : 0.5 }}
        className="mx-auto flex w-full max-w-lg flex-col items-center gap-6"
      >
        <span className="text-6xl" aria-hidden="true">
          🏊
        </span>
        <h1 className="text-3xl font-bold text-sky-900 sm:text-4xl">
          수영 스타일 MBTI
        </h1>
        <p className="text-base leading-relaxed text-sky-700 sm:text-lg">
          16가지 질문으로 나만의 수영 캐릭터를 찾아보세요.
          <br />
          당신의 수영 스타일은 어떤 MBTI 타입일까요?
        </p>
        <Button
          fullWidth
          className="max-w-xs"
          onClick={() => navigate('/quiz')}
        >
          테스트 시작하기
        </Button>
      </motion.div>
    </main>
  )
}
