"use client"

import { useEffect, useRef } from "react"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

interface PortfolioCardProps {
  slug: string
  title: string
  category: string
  description: string
  image: string
  color: string
  accent?: string
  priority?: boolean
}

export function PortfolioCard({
  slug,
  title,
  category,
  description,
  image,
  color,
  accent = "text-primary",
}: PortfolioCardProps) {
  const cardRef = useRef<HTMLDivElement>(null)
  const imageRef = useRef<HTMLImageElement>(null)

  useEffect(() => {
    const card = cardRef.current
    const img = imageRef.current
    if (!card || !img) return

    // Entrance Animation
    gsap.fromTo(
      card,
      { y: 60, opacity: 0, scale: 0.95 },
      {
        y: 0,
        opacity: 1,
        scale: 1,
        duration: 1.5,
        ease: "power4.out",
        scrollTrigger: {
          trigger: card,
          start: "top 90%",
          end: "top 50%",
          scrub: 1,
        }
      }
    )

    // Parallax
    gsap.to(img, {
      yPercent: 15,
      ease: "none",
      scrollTrigger: {
        trigger: card,
        start: "top bottom",
        end: "bottom top",
        scrub: true,
      }
    })
  }, [])

  return (
    <div ref={cardRef} className="portfolio-card group relative w-full overflow-hidden rounded-[3rem] border border-border/50 transition-all duration-700">
      <Link href={`/portfolio/${slug}`} className="block">
        <div className={`relative aspect-[16/10] sm:aspect-[16/8] ${color} overflow-hidden`}>
          {/* Image with Parallax & Hover Scale */}
          <div className="absolute inset-0 w-full h-full scale-110">
            <img 
              ref={imageRef}
              src={image} 
              alt={title}
              className="w-full h-full object-cover opacity-50 group-hover:scale-105 group-hover:opacity-70 transition-all duration-1000 ease-out will-change-transform"
            />
          </div>

          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />

          {/* Content */}
          <div className="absolute inset-0 p-8 sm:p-20 flex flex-col justify-end">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-8">
              <div className="max-w-3xl">
                <div className="flex items-center gap-3 mb-6 translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-700">
                  <span className={`${accent} px-4 py-1.5 rounded-full bg-white/5 backdrop-blur-md text-[10px] font-black uppercase tracking-[0.2em] border border-white/10`}>
                    {category}
                  </span>
                </div>
                <h3 className="text-4xl sm:text-7xl font-black text-white mb-6 leading-[1.1] tracking-tight">
                  {title}
                </h3>
                <p className="text-lg sm:text-xl text-white/50 line-clamp-2 max-w-2xl font-medium transition-colors group-hover:text-white/80 duration-500">
                  {description}
                </p>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-20 h-20 rounded-full bg-white/5 backdrop-blur-md border border-white/10 flex items-center justify-center group-hover:bg-white group-hover:scale-110 transition-all duration-700 ease-[cubic-bezier(0.23,1,0.32,1)]">
                  <ArrowUpRight size={32} className="text-white group-hover:text-black transition-colors duration-500" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </Link>
    </div>
  )
}
