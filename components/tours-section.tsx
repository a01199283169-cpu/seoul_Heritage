"use client"

import { useState } from "react"
import { ChevronDown } from "lucide-react"

const tours = [
  {
    id: "gyeongbokgung",
    title: "경복궁 깊이 보기",
    duration: "2시간 30분",
    price: "35,000원",
    description: "조선 왕조의 법궁, 경복궁의 역사와 건축미를 깊이 있게 탐방합니다. 근정전, 경회루, 아미산 등 주요 전각의 숨겨진 이야기를 들어보세요.",
    highlights: ["근정전의 건축 비밀", "경회루 연못의 의미", "왕비의 정원 아미산", "수문장 교대식 관람"],
    image: "https://images.unsplash.com/photo-1578037571214-25e07e2ba5cf?w=800&h=600&fit=crop"
  },
  {
    id: "deoksugung",
    title: "덕수궁 & 정동길",
    duration: "2시간",
    price: "30,000원",
    description: "근대 역사의 중심지, 덕수궁과 정동길을 거닐며 격동의 근대사를 되짚어봅니다. 고종 황제의 발자취를 따라가는 특별한 시간입니다.",
    highlights: ["석조전 근대건축 탐방", "고종 황제의 커피 이야기", "정동길 근대 건축물", "덕수궁 돌담길 산책"],
    image: "https://images.unsplash.com/photo-1517154421773-0529f29ea451?w=800&h=600&fit=crop"
  },
  {
    id: "changdeokgung",
    title: "창덕궁 & 후원",
    duration: "3시간",
    price: "45,000원",
    description: "유네스코 세계문화유산 창덕궁과 비밀의 정원 후원을 탐방합니다. 자연과 건축의 조화로운 아름다움을 경험하세요.",
    highlights: ["후원 비밀 정원 탐방", "부용지와 주합루", "연경당 전통 가옥", "계절별 특별 코스"],
    image: "https://images.unsplash.com/photo-1538485399081-7191377e8241?w=800&h=600&fit=crop"
  },
  {
    id: "naksan",
    title: "낙산 성곽길",
    duration: "2시간",
    price: "28,000원",
    description: "서울 성곽을 따라 걸으며 조선의 도성 방어 체계를 이해합니다. 낙산에서 바라보는 서울의 전경과 함께 역사를 느껴보세요.",
    highlights: ["한양도성 역사 해설", "낙산 전망대 서울 조망", "이화마을 벽화거리", "혜화문과 창신동"],
    image: "https://images.unsplash.com/photo-1549880338-65ddcdfd017b?w=800&h=600&fit=crop"
  },
  {
    id: "bukchon",
    title: "북촌 한옥마을",
    duration: "1시간 30분",
    price: "25,000원",
    description: "600년 역사의 북촌 한옥마을을 거닐며 전통 가옥의 아름다움과 양반 문화를 체험합니다.",
    highlights: ["북촌 8경 탐방", "전통 한옥 구조 해설", "양반 생활 문화", "전통 공예 체험"],
    image: "https://images.unsplash.com/photo-1534274867514-d5b47ef89ed7?w=800&h=600&fit=crop"
  }
]

export function ToursSection() {
  const [openTour, setOpenTour] = useState<string | null>("gyeongbokgung")

  return (
    <section id="tours" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
          <div>
            <span className="text-sm text-accent font-medium tracking-wider uppercase">Tour Programs</span>
            <h2 className="mt-4 text-3xl md:text-4xl font-serif font-semibold text-foreground">
              투어 프로그램
            </h2>
            <p className="mt-4 text-muted-foreground max-w-xl">
              궁궐·성곽·한옥마을 등 서울의 문화유산을 깊이 있게 탐방하는 대표 코스입니다.
            </p>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm text-muted-foreground">총 {tours.length}개 프로그램</span>
          </div>
        </div>

        {/* Tours Accordion */}
        <div className="space-y-4">
          {tours.map((tour) => (
            <div 
              key={tour.id}
              className="border border-border rounded-2xl overflow-hidden bg-card"
            >
              <button
                onClick={() => setOpenTour(openTour === tour.id ? null : tour.id)}
                className="w-full p-6 flex items-center justify-between text-left hover:bg-secondary/50 transition-colors"
              >
                <div className="flex items-center gap-6">
                  <div className="hidden sm:block w-16 h-16 rounded-xl overflow-hidden bg-secondary">
                    <img 
                      src={tour.image} 
                      alt={tour.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h3 className="text-lg font-serif font-semibold text-foreground">{tour.title}</h3>
                    <div className="flex items-center gap-4 mt-1 text-sm text-muted-foreground">
                      <span>{tour.duration}</span>
                      <span className="w-1 h-1 rounded-full bg-muted-foreground/50" />
                      <span className="text-primary font-medium">{tour.price}</span>
                    </div>
                  </div>
                </div>
                <ChevronDown 
                  className={`w-5 h-5 text-muted-foreground transition-transform ${openTour === tour.id ? 'rotate-180' : ''}`} 
                />
              </button>

              {openTour === tour.id && (
                <div className="px-6 pb-6 border-t border-border">
                  <div className="grid md:grid-cols-2 gap-6 pt-6">
                    <div>
                      <p className="text-muted-foreground leading-relaxed mb-6">
                        {tour.description}
                      </p>
                      <h4 className="font-medium text-foreground mb-3">주요 포인트</h4>
                      <ul className="space-y-2">
                        {tour.highlights.map((highlight, index) => (
                          <li key={index} className="flex items-center gap-3 text-sm text-muted-foreground">
                            <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                            {highlight}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="relative aspect-video rounded-xl overflow-hidden bg-secondary">
                      <img 
                        src={tour.image} 
                        alt={tour.title}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent" />
                      <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                        <span className="text-primary-foreground font-medium">{tour.price} / 1인</span>
                        <a 
                          href="#contact" 
                          className="px-4 py-2 bg-primary text-primary-foreground rounded-full text-sm font-medium hover:bg-primary/90 transition-colors"
                        >
                          예약하기
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Special Programs */}
        <div className="mt-16 p-8 bg-secondary rounded-2xl">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <h3 className="text-xl font-serif font-semibold text-foreground">프라이빗 투어 & 단체 투어</h3>
              <p className="mt-2 text-muted-foreground">
                기업, 학교, 단체를 위한 맞춤형 프로그램을 제공합니다.
              </p>
            </div>
            <a 
              href="#contact" 
              className="inline-flex px-6 py-3 border border-primary text-primary rounded-full font-medium hover:bg-primary hover:text-primary-foreground transition-colors whitespace-nowrap"
            >
              맞춤 상담 신청
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
