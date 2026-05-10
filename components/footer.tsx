import Link from "next/link"
import { BrandLogo } from "@/components/brand-logo"

export function Footer() {
  return (
    <footer className="bg-card text-foreground border-t-4 border-accent">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-4 gap-12">
          {/* Brand — 밝은 카드 배경에서 컬러 로고가 선명하게 보이도록 구성 */}
          <div className="md:col-span-2">
            <Link href="/" className="inline-flex" aria-label="서울헤리티지투어 홈">
              <BrandLogo height={48} />
            </Link>
            <p className="mt-4 text-muted-foreground leading-relaxed max-w-sm">
              서울헤리티지투어는 단순한 관광을 넘어, 서울의 진심을 만나고 그 역사를 깊이 이해하는
              테마 투어 전문 기업입니다. 다국어 전문 가이드와 함께하는 프리미엄 투어를 제공합니다.
            </p>
            
            {/* Newsletter */}
            <div className="mt-6">
              <p className="text-sm font-medium mb-3">뉴스레터 구독</p>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="이메일 주소"
                  className="flex-1 px-4 py-2 bg-background border border-border rounded-full text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                />
                <button className="px-5 py-2 bg-primary text-primary-foreground rounded-full text-sm font-medium hover:bg-primary/90 transition-colors">
                  구독
                </button>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4">바로가기</h3>
            <ul className="space-y-3">
              <li>
                <Link href="#about" className="text-muted-foreground hover:text-foreground transition-colors text-sm">
                  회사 소개
                </Link>
              </li>
              <li>
                <Link href="#tours" className="text-muted-foreground hover:text-foreground transition-colors text-sm">
                  투어 프로그램
                </Link>
              </li>
              <li>
                <Link href="#team" className="text-muted-foreground hover:text-foreground transition-colors text-sm">
                  전문 가이드
                </Link>
              </li>
              <li>
                <Link href="#contact" className="text-muted-foreground hover:text-foreground transition-colors text-sm">
                  예약 문의
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="font-semibold mb-4">고객지원</h3>
            <ul className="space-y-3">
              <li>
                <Link
                  href="https://www.seoul-htour.com/html/main.asp"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-foreground transition-colors text-sm"
                >
                  공식 홈페이지
                </Link>
              </li>
              <li>
                <Link href="#contact" className="text-muted-foreground hover:text-foreground transition-colors text-sm">
                  예약 및 문의
                </Link>
              </li>
              <li>
                <Link href="#" className="text-muted-foreground hover:text-foreground transition-colors text-sm">
                  이용약관
                </Link>
              </li>
              <li>
                <Link href="#" className="text-muted-foreground hover:text-foreground transition-colors text-sm">
                  개인정보처리방침
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar — 공식 사이트 카피라이트 문구와 동일한 톤 */}
        <div className="mt-16 pt-8 border-t border-border text-center">
          <p className="text-sm text-muted-foreground">
            Copyright ⓒ Seoul Heritage Tour 2026. All Rights Reserved.
          </p>
        </div>
      </div>

      {/* 워터마크 타이포 */}
      <div className="bg-primary text-primary-foreground py-10">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <span className="font-serif text-4xl md:text-6xl font-semibold text-primary-foreground/25">
            Seoul Heritage Tour
          </span>
        </div>
      </div>
    </footer>
  )
}
