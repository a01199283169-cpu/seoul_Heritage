import Link from "next/link"

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-[0.03]">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-secondary rounded-full border border-accent/20">
              <span className="w-2 h-2 bg-accent rounded-full animate-pulse" />
              {/* 공식 메인 카피와 동일한 톤 */}
              <span className="text-sm text-muted-foreground">서울헤리티지투어와 함께!</span>
            </div>
            
            <p className="text-accent font-serif text-lg md:text-xl font-medium tracking-wide">
              서울의 진정한 매력을 경험하는 프리미엄 투어!
            </p>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-semibold text-foreground leading-tight text-balance">
              프리미엄<br />
              <span className="text-primary">서울의 시작</span>
            </h1>
            
            <p className="text-lg text-muted-foreground leading-relaxed max-w-lg">
              지루한 설명 대신, 서울의 숨겨진 이야기와 생생한 역사적 맥락을 생동감 있게 전달합니다.
              전통과 현대가 어우러진 서울을 다국어 전문 가이드와 함께 가장 깊이 있게 경험해 보세요.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link 
                href="#tours" 
                className="px-8 py-4 bg-primary text-primary-foreground rounded-full font-medium hover:bg-primary/90 transition-colors text-center"
              >
                투어 프로그램 보기
              </Link>
              <Link 
                href="https://www.seoul-htour.com/html/main.asp"
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-4 border border-border text-foreground rounded-full font-medium hover:bg-secondary transition-colors text-center"
              >
                공식 홈페이지
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-border">
              <div>
                <div className="text-3xl font-serif font-semibold text-primary">12+</div>
                <div className="text-sm text-muted-foreground">투어 프로그램</div>
              </div>
              <div>
                <div className="text-3xl font-serif font-semibold text-primary">5,000+</div>
                <div className="text-sm text-muted-foreground">만족한 고객</div>
              </div>
              <div>
                <div className="text-3xl font-serif font-semibold text-primary">10년</div>
                <div className="text-sm text-muted-foreground">투어 경력</div>
              </div>
            </div>
          </div>

          {/* Image Grid */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="aspect-[3/4] rounded-2xl bg-secondary overflow-hidden">
                  <img 
                    src="https://images.unsplash.com/photo-1578037571214-25e07e2ba5cf?w=600&h=800&fit=crop" 
                    alt="경복궁 근정전" 
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="aspect-square rounded-2xl bg-secondary overflow-hidden">
                  <img 
                    src="https://images.unsplash.com/photo-1517154421773-0529f29ea451?w=400&h=400&fit=crop" 
                    alt="한국 전통 건축" 
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <div className="space-y-4 pt-8">
                <div className="aspect-square rounded-2xl bg-secondary overflow-hidden">
                  <img 
                    src="https://images.unsplash.com/photo-1538485399081-7191377e8241?w=400&h=400&fit=crop" 
                    alt="한옥 마을" 
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="aspect-[3/4] rounded-2xl bg-secondary overflow-hidden">
                  <img 
                    src="https://images.unsplash.com/photo-1549880338-65ddcdfd017b?w=600&h=800&fit=crop" 
                    alt="서울 성곽길" 
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Floating Badge */}
            <div className="absolute -bottom-4 -left-4 bg-card border border-border rounded-2xl p-4 shadow-lg">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <span className="text-2xl">⭐</span>
                </div>
                <div>
                  <div className="font-semibold text-foreground">4.9 / 5.0</div>
                  <div className="text-sm text-muted-foreground">1,200+ 리뷰</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground">
        <span className="text-xs">스크롤하여 더 보기</span>
        <div className="w-6 h-10 border-2 border-muted-foreground/30 rounded-full flex justify-center pt-2">
          <div className="w-1 h-2 bg-muted-foreground rounded-full animate-bounce" />
        </div>
      </div>
    </section>
  )
}
