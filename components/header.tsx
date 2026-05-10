"use client"

import { useState } from "react"
import Link from "next/link"
import { Menu, X } from "lucide-react"
import { BrandLogo } from "@/components/brand-logo"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-md border-b border-accent/20 shadow-sm shadow-primary/5">
      <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
        {/* 공식 로고 + 홈 링크 */}
        <Link href="/" className="flex items-center shrink-0" aria-label="서울헤리티지투어 홈">
          <BrandLogo height={44} />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          <Link href="#about" className="text-foreground/80 hover:text-foreground transition-colors text-sm">
            소개
          </Link>
          <Link href="#tours" className="text-foreground/80 hover:text-foreground transition-colors text-sm">
            투어 프로그램
          </Link>
          <Link href="#team" className="text-foreground/80 hover:text-foreground transition-colors text-sm">
            전문 가이드
          </Link>
          <Link href="#contact" className="text-foreground/80 hover:text-foreground transition-colors text-sm">
            문의하기
          </Link>
        </nav>

        <Link 
          href="#contact" 
          className="hidden md:inline-flex px-5 py-2.5 bg-primary text-primary-foreground rounded-full text-sm font-medium hover:bg-primary/90 transition-colors"
        >
          투어 예약
        </Link>

        {/* Mobile Menu Button */}
        <button 
          className="md:hidden p-2 text-foreground"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="메뉴 열기"
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="md:hidden bg-background border-t border-border">
          <nav className="flex flex-col px-6 py-4 gap-4">
            <Link 
              href="#about" 
              className="text-foreground/80 hover:text-foreground transition-colors py-2"
              onClick={() => setIsMenuOpen(false)}
            >
              소개
            </Link>
            <Link 
              href="#tours" 
              className="text-foreground/80 hover:text-foreground transition-colors py-2"
              onClick={() => setIsMenuOpen(false)}
            >
              투어 프로그램
            </Link>
            <Link 
              href="#team" 
              className="text-foreground/80 hover:text-foreground transition-colors py-2"
              onClick={() => setIsMenuOpen(false)}
            >
              전문 가이드
            </Link>
            <Link 
              href="#contact" 
              className="text-foreground/80 hover:text-foreground transition-colors py-2"
              onClick={() => setIsMenuOpen(false)}
            >
              문의하기
            </Link>
            <Link 
              href="#contact" 
              className="px-5 py-2.5 bg-primary text-primary-foreground rounded-full text-sm font-medium text-center hover:bg-primary/90 transition-colors mt-2"
              onClick={() => setIsMenuOpen(false)}
            >
              투어 예약
            </Link>
          </nav>
        </div>
      )}
    </header>
  )
}
