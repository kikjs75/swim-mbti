import type { ButtonHTMLAttributes, ReactNode } from 'react'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode
  variant?: 'primary' | 'secondary' | 'outline'
  fullWidth?: boolean
}

const variantClassMap = {
  primary:
    'bg-sky-600 text-white hover:bg-sky-700 focus-visible:ring-sky-400',
  secondary:
    'bg-white text-sky-700 border border-sky-200 hover:bg-sky-50 focus-visible:ring-sky-300',
  outline:
    'bg-transparent text-sky-700 border-2 border-sky-600 hover:bg-sky-50 focus-visible:ring-sky-300',
}

/** 재사용 버튼 컴포넌트 */
export function Button({
  children,
  variant = 'primary',
  fullWidth = false,
  className = '',
  type = 'button',
  ...restProps
}: ButtonProps) {
  const widthClass = fullWidth ? 'w-full' : ''

  return (
    <button
      type={type}
      className={`rounded-xl px-6 py-3 text-base font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${variantClassMap[variant]} ${widthClass} ${className}`}
      {...restProps}
    >
      {children}
    </button>
  )
}
