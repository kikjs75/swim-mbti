import { motion, useReducedMotion } from 'framer-motion'
import { useCallback, useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { Button } from '../components/Button'
import { mbtiTypes } from '../data/mbtiTypes'
import { isValidMbtiCode } from '../types'
import { shareResult } from '../utils/share'

/** 결과 페이지 — 캐릭터 정보 표시 및 공유 */
export function ResultPage() {
  const navigate = useNavigate()
  const { code } = useParams<{ code: string }>()
  const shouldReduceMotion = useReducedMotion()
  const [shareMessage, setShareMessage] = useState('')

  const normalizedCode = code?.toUpperCase() ?? ''
  const isValidCode = isValidMbtiCode(normalizedCode)
  const typeInfo = isValidCode ? mbtiTypes[normalizedCode] : null

  useEffect(() => {
    if (!isValidCode) {
      navigate('/', { replace: true })
    }
  }, [isValidCode, navigate])

  const handleShareClick = useCallback(async () => {
    if (!isValidCode) {
      return
    }

    const shareResponse = await shareResult(normalizedCode)
    setShareMessage(shareResponse.message)
  }, [isValidCode, normalizedCode])

  if (!typeInfo) {
    return null
  }

  return (
    <main className="min-h-svh bg-gradient-to-b from-sky-50 to-white px-4 py-10 sm:px-6">
      <div className="mx-auto flex w-full max-w-xl flex-col items-center gap-6 text-center">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.5, ease: 'easeOut' }}
          className="flex w-full flex-col items-center gap-6 rounded-2xl bg-white p-6 shadow-md sm:p-8"
        >
          <div
            className="flex h-32 w-32 items-center justify-center rounded-full text-5xl shadow-inner"
            style={{ backgroundColor: `${typeInfo.themeColor}22` }}
          >
            🏊
          </div>

          <div className="space-y-2">
            <p className="text-sm font-semibold tracking-widest text-sky-500">
              {typeInfo.code}
            </p>
            <h1 className="text-2xl font-bold text-sky-900 sm:text-3xl">
              {typeInfo.characterName}
            </h1>
            <p className="text-lg font-medium text-sky-700">
              {typeInfo.swimStyle}
            </p>
          </div>

          <p className="text-left text-base leading-relaxed text-slate-600">
            {typeInfo.description}
          </p>

          <div className="w-full rounded-xl bg-sky-50 p-4 text-left">
            <h2 className="mb-2 text-sm font-semibold text-sky-800">
              나의 수영 강점
            </h2>
            <ul className="list-inside list-disc space-y-1 text-sm text-sky-700">
              {typeInfo.strengths.map((strength) => (
                <li key={strength}>{strength}</li>
              ))}
            </ul>
          </div>

          <div className="flex w-full flex-col gap-3 sm:flex-row">
            <Button fullWidth onClick={handleShareClick}>
              결과 공유하기
            </Button>
            <Button
              fullWidth
              variant="outline"
              onClick={() => navigate('/quiz')}
            >
              다시 테스트
            </Button>
          </div>

          {shareMessage && (
            <p className="text-sm text-sky-600" role="status">
              {shareMessage}
            </p>
          )}

          <Button variant="secondary" onClick={() => navigate('/')}>
            홈으로
          </Button>
        </motion.div>
      </div>
    </main>
  )
}
