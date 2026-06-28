import { useCallback, useMemo, useState } from 'react'
import { quizQuestions } from '../data/questions'
import type { QuizAnswer, QuizOption } from '../types'

/** 퀴즈 진행 상태 관리 훅 */
export function useQuizState() {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [answers, setAnswers] = useState<QuizAnswer[]>([])

  const currentQuestion = quizQuestions[currentQuestionIndex] ?? null
  const totalQuestionCount = quizQuestions.length
  const isQuizComplete = currentQuestionIndex >= totalQuestionCount

  const progressStep = useMemo(() => {
    if (isQuizComplete) {
      return totalQuestionCount
    }
    return currentQuestionIndex + 1
  }, [currentQuestionIndex, isQuizComplete, totalQuestionCount])

  const selectAnswer = useCallback(
    (selectedOption: QuizOption) => {
      if (!currentQuestion || isQuizComplete) {
        return
      }

      const newAnswer: QuizAnswer = {
        questionId: currentQuestion.id,
        axis: currentQuestion.axis,
        direction: selectedOption.direction,
      }

      setAnswers((previousAnswers) => [...previousAnswers, newAnswer])
      setCurrentQuestionIndex((previousIndex) => previousIndex + 1)
    },
    [currentQuestion, isQuizComplete],
  )

  const resetQuiz = useCallback(() => {
    setCurrentQuestionIndex(0)
    setAnswers([])
  }, [])

  return {
    currentQuestion,
    currentQuestionIndex,
    totalQuestionCount,
    progressStep,
    answers,
    isQuizComplete,
    selectAnswer,
    resetQuiz,
  }
}
