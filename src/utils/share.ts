import type { MbtiCode } from '../types'

export interface ShareResult {
  success: boolean
  method: 'share' | 'clipboard' | 'none'
  message: string
}

/** 결과 페이지 절대 URL 생성 */
export function buildResultShareUrl(code: MbtiCode): string {
  return `${window.location.origin}/result/${code}`
}

/** Web Share API 우선, 미지원 시 클립보드 복사 폴백 */
export async function shareResult(code: MbtiCode): Promise<ShareResult> {
  const shareUrl = buildResultShareUrl(code)
  const shareTitle = '나의 수영 스타일 MBTI'
  const shareText = `나의 수영 MBTI는 ${code}입니다! 당신도 테스트해보세요.`

  try {
    if (typeof navigator.share === 'function') {
      await navigator.share({
        title: shareTitle,
        text: shareText,
        url: shareUrl,
      })
      return {
        success: true,
        method: 'share',
        message: '공유가 완료되었습니다.',
      }
    }

    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(shareUrl)
      return {
        success: true,
        method: 'clipboard',
        message: '링크가 클립보드에 복사되었습니다.',
      }
    }

    return {
      success: false,
      method: 'none',
      message: '이 브라우저에서는 공유를 지원하지 않습니다.',
    }
  } catch {
    return {
      success: false,
      method: 'none',
      message: '공유가 취소되었거나 실패했습니다.',
    }
  }
}
