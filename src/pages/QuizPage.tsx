import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button } from '../components/Button'
import { ProgressBar } from '../components/ProgressBar'
import { useQuizState } from '../hooks/useQuizState'
import { calculateMbtiType } from '../utils/scoring'

/** 퀴즈 페이지 — 질문 순차 표시 및 응답 수집 */
export function QuizPage() {
  const navigate = useNavigate()
  const shouldReduceMotion = useReducedMotion()
  const {
    currentQuestion,
    totalQuestionCount,
    progressStep,
    answers,
    isQuizComplete,
    selectAnswer,
  } = useQuizState()

  useEffect(() => {
    if (!isQuizComplete) {
      return
    }

    const resultCode = calculateMbtiType(answers)
    navigate(`/result/${resultCode}`, { replace: true })
  }, [answers, isQuizComplete, navigate])

  if (!currentQuestion) {
    return (
      <main className="flex min-h-svh items-center justify-center bg-sky-50 px-6">
        <p className="text-sky-700">결과를 계산하고 있습니다...</p>
      </main>
    )
  }

  return (
    <main className="flex min-h-svh flex-col bg-sky-50 px-4 py-8 sm:px-6">
      <div className="mx-auto flex w-full max-w-xl flex-1 flex-col gap-8">
        <ProgressBar
          currentStep={progressStep}
          totalSteps={totalQuestionCount}
        />

        <AnimatePresence mode="wait">
          <motion.section
            key={currentQuestion.id}
            initial={shouldReduceMotion ? false : { opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0, x: -24 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.25 }}
            className="flex flex-1 flex-col justify-center gap-6 rounded-2xl bg-white p-6 shadow-sm sm:p-8"
          >
            <p className="text-sm font-medium text-sky-500">
              Q{currentQuestion.id}
            </p>
            <h2 className="text-xl font-bold leading-snug text-sky-900 sm:text-2xl">
              {currentQuestion.text}
            </h2>
            <div className="flex flex-col gap-3">
              {currentQuestion.options.map((option) => (
                <Button
                  key={option.direction}
                  variant="secondary"
                  fullWidth
                  className="text-left"
                  onClick={() => selectAnswer(option)}
                >
                  {option.label}
                </Button>
              ))}
            </div>
          </motion.section>
        </AnimatePresence>
      </div>
    </main>
  )
}
