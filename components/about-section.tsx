export function AboutSection() {
  return (
    <section id="about" className="py-24 bg-card">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-sm text-accent font-medium tracking-wider uppercase">서울헤리티지투어</span>
          <h2 className="mt-4 text-3xl md:text-4xl font-serif font-semibold text-foreground text-balance">
            서울의 진정한 매력을<br />
            경험하는 프리미엄 투어
          </h2>
          <p className="mt-6 text-muted-foreground leading-relaxed">
            서울헤리티지투어는 단순한 관광을 넘어, 서울의 진심을 만나고 그 역사를 깊이 이해하는
            테마 투어 전문 기업입니다. 글로벌 여행객을 위한 다국어 전문 가이드 투어로
            언어의 장벽 없이 서울의 문화유산을 온전히 누리실 수 있도록 돕습니다.
          </p>
        </div>

        {/* Values Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          <div className="group p-8 bg-background rounded-2xl border border-border hover:border-primary/30 transition-colors">
            <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
              <svg className="w-7 h-7 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
            </div>
            <h3 className="text-xl font-serif font-semibold text-foreground mb-3">전문 해설</h3>
            <p className="text-muted-foreground leading-relaxed">
              문화재청 인증 전문 해설사가 역사적 배경과 숨겨진 이야기를 
              생생하게 전달합니다.
            </p>
          </div>

          <div className="group p-8 bg-background rounded-2xl border border-border hover:border-primary/30 transition-colors">
            <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
              <svg className="w-7 h-7 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            </div>
            <h3 className="text-xl font-serif font-semibold text-foreground mb-3">소그룹 투어</h3>
            <p className="text-muted-foreground leading-relaxed">
              최대 12명의 소그룹으로 진행되어 더욱 집중도 높은 
              체험이 가능합니다.
            </p>
          </div>

          <div className="group p-8 bg-background rounded-2xl border border-border hover:border-primary/30 transition-colors">
            <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
              <svg className="w-7 h-7 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
              </svg>
            </div>
            <h3 className="text-xl font-serif font-semibold text-foreground mb-3">맞춤 체험</h3>
            <p className="text-muted-foreground leading-relaxed">
              전통 의상 체험, 다례 체험 등 다양한 문화 체험을 
              투어와 함께 즐길 수 있습니다.
            </p>
          </div>
        </div>

        {/* Mission Statement */}
        <div className="mt-20 p-8 md:p-12 bg-primary rounded-3xl text-primary-foreground">
          <div className="max-w-3xl mx-auto text-center">
            <blockquote className="text-2xl md:text-3xl font-serif leading-relaxed">
              서울헤리티지투어와 함께 서울의 가장 깊은 매력을 가장 세련된 방법으로 경험하십시오.
            </blockquote>
            <p className="mt-8 text-sm text-primary-foreground/75 max-w-2xl mx-auto leading-relaxed">
              잊을 수 없는 특별한 경험과 깊은 감동 — 외국인 투어를 비롯한 프리미엄 코스로
              서울 헤리티지를 완성합니다.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
