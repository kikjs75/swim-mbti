interface ProgressBarProps {
  currentStep: number
  totalSteps: number
}

/** 퀴즈 진행도 표시 바 */
export function ProgressBar({ currentStep, totalSteps }: ProgressBarProps) {
  const safeTotal = Math.max(totalSteps, 1)
  const progressPercent = Math.min(
    100,
    Math.round((currentStep / safeTotal) * 100),
  )

  return (
    <div className="w-full">
      <div className="mb-2 flex items-center justify-between text-sm text-sky-700">
        <span>진행률</span>
        <span>
          {currentStep} / {safeTotal}
        </span>
      </div>
      <div
        className="h-2 w-full overflow-hidden rounded-full bg-sky-100"
        role="progressbar"
        aria-valuenow={currentStep}
        aria-valuemin={0}
        aria-valuemax={safeTotal}
        aria-label="퀴즈 진행률"
      >
        <div
          className="h-full rounded-full bg-sky-500 transition-all duration-300"
          style={{ width: `${progressPercent}%` }}
        />
      </div>
    </div>
  )
}
