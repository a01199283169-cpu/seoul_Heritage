import Image from "next/image"

/** 공식 사이트와 동일한 로고 경로 — 서울헤리티지투어 브랜드 식별용 */
const LOGO_SRC = "https://www.seoul-htour.com/images/logo.png"

type BrandLogoProps = {
  /** 로고 세로 높이(px) — 가로는 원본 비율로 자동 */
  height?: number
  className?: string
}

export function BrandLogo({ height = 40, className = "" }: BrandLogoProps) {
  const width = Math.round(height * 3.2)

  return (
    <Image
      src={LOGO_SRC}
      alt="서울헤리티지투어"
      width={width}
      height={height}
      className={`w-auto object-contain object-left ${className}`}
      style={{ height }}
      priority
    />
  )
}
