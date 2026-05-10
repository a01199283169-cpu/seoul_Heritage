const team = [
  {
    name: "김민준",
    role: "대표 · 수석 해설사",
    experience: "15년 경력",
    specialty: "경복궁 · 창덕궁 전문",
    bio: "문화재청 인증 문화해설사로 15년간 활동. 한국 전통 건축과 궁궐 문화 전문가."
  },
  {
    name: "이서연",
    role: "선임 해설사",
    experience: "10년 경력",
    specialty: "덕수궁 · 근대사 전문",
    bio: "근대 역사 전공 후 문화해설사로 활동. 덕수궁과 정동길 투어를 주로 담당."
  },
  {
    name: "박준혁",
    role: "해설사",
    experience: "8년 경력",
    specialty: "북촌 · 성곽길 전문",
    bio: "한옥 건축과 도시 역사 전문가. 북촌 한옥마을과 낙산 성곽길 투어 담당."
  },
  {
    name: "정수민",
    role: "해설사",
    experience: "6년 경력",
    specialty: "전통문화 체험 전문",
    bio: "전통 예절과 다례 전문가. 체험 프로그램 기획 및 진행을 담당."
  }
]

export function TeamSection() {
  return (
    <section id="team" className="py-24 bg-card">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-sm text-accent font-medium tracking-wider uppercase">Our Team</span>
          <h2 className="mt-4 text-3xl md:text-4xl font-serif font-semibold text-foreground">
            전문 해설사 소개
          </h2>
          <p className="mt-6 text-muted-foreground leading-relaxed">
            서울헤리티지투어와 함께하는 문화유산 전문 해설사들이 여러분의 여정을 안내합니다.
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {team.map((member) => (
            <div 
              key={member.name}
              className="group p-6 bg-background rounded-2xl border border-border hover:border-primary/30 transition-all hover:shadow-lg"
            >
              <div className="w-20 h-20 mx-auto rounded-full bg-secondary flex items-center justify-center mb-6">
                <span className="text-2xl font-serif text-primary">{member.name.charAt(0)}</span>
              </div>
              
              <div className="text-center">
                <h3 className="text-lg font-serif font-semibold text-foreground">{member.name}</h3>
                <p className="text-sm text-primary mt-1">{member.role}</p>
                
                <div className="flex items-center justify-center gap-2 mt-4 text-sm text-muted-foreground">
                  <span>{member.experience}</span>
                </div>
                
                <div className="mt-4 py-2 px-3 bg-secondary rounded-full inline-block">
                  <span className="text-xs text-muted-foreground">{member.specialty}</span>
                </div>
                
                <p className="mt-4 text-sm text-muted-foreground leading-relaxed">
                  {member.bio}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Certification Badge */}
        <div className="mt-16 flex flex-col md:flex-row items-center justify-center gap-8 p-8 bg-background rounded-2xl border border-border">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
              <svg className="w-8 h-8 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
            <div>
              <div className="font-semibold text-foreground">문화재청 인증</div>
              <div className="text-sm text-muted-foreground">공인 문화해설사 자격</div>
            </div>
          </div>
          
          <div className="hidden md:block w-px h-12 bg-border" />
          
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
              <svg className="w-8 h-8 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
              </svg>
            </div>
            <div>
              <div className="font-semibold text-foreground">다국어 지원</div>
              <div className="text-sm text-muted-foreground">영어, 일본어, 중국어</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
