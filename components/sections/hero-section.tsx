"use client"

import { useEffect, useRef } from "react"
import { ArrowRight } from "lucide-react"
import Link from "next/link"
import gsap from "gsap"
import ShimmerButton from "../ui/shimmer"
import { Ripple } from "../ui/ripple"

export function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null)
  
  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const tl = gsap.timeline({ defaults: { ease: "power4.out" } })

    tl.fromTo(
      container.querySelectorAll(".reveal-up"),
      { y: 40, opacity: 0 },
      { y: 0, opacity: 1, duration: 1.2, stagger: 0.15 },
      "+=0.2"
    )
  }, [])

  return (
    <section ref={containerRef} className="relative min-h-[90vh] flex items-center pt-32 pb-20 overflow-hidden bg-background">
      <Ripple className="mt-26"/>
      {/* Sublte Grid Pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(var(--border)_1px,transparent_1px)] bg-[size:40px_40px] opacity-[0.2]" />
      
      <div className="  container relative z-10 mx-auto px-6 max-w-7xl">
        
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="reveal-up inline-block px-4 py-1.5 rounded-full bg-primary/5 border border-primary/10 mb-8">
            <span className="text-xs font-semibold tracking-wide text-primary">Intelligent Machines & Smart Automation</span>
          </div>

          {/* Main headline */}
          <h1 className="reveal-up text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-primary leading-[1.1] mb-8">
            Global Tech Talent <br />
            <span className="text-accent">Accelerated Results.</span>
          </h1>

          {/* Subtitle */}
          <p className="reveal-up text-sm sm:text-lg text-muted-foreground font-medium mb-12 max-w-2xl mx-auto leading-relaxed">
            We help businesses scale faster with pre-vetted, top-tier tech talent and AI-powered digital solutions. Build your dream project today without any hassles.
          </p>
          

          {/* CTA Buttons */}
          <div className="reveal-up flex flex-col sm:flex-row items-center justify-center gap-6">
            {/* <Link
              href="/contact"
              className="group inline-flex items-center justify-center px-8 py-4 text-lg font-bold text-white bg-primary rounded-md hover:bg-primary/90 transition-all shadow-lg active:scale-95 w-full sm:w-auto"
            >
              Get Started Now
              <ArrowRight size={20} className="ml-2 group-hover:translate-x-1 transition-transform" />
            </Link> */}
            {/* <Link
              href="/portfolio"
              className="inline-flex items-center justify-center px-8 py-4 text-lg font-bold text-primary border-2 border-primary/20 rounded-md hover:bg-primary/5 transition-all active:scale-95 w-full sm:w-auto"
            >
              View Case Studies
            </Link> */}
            <ShimmerButton/>
          </div>

          {/* Trusted By / Stats (Simplified) */}
          <div className="reveal-up mt-20 pt-10 ">
            <p className="text-sm font-bold uppercase tracking-widest text-muted-foreground/60 mb-8 text-center">Trusted by visionary companies worldwide</p>
            <div className="flex flex-wrap justify-center gap-x-12 gap-y-8">
              {[
                { label: "Talent Vetted", value: "Top 3%" },
                { label: "Projects Delivered", value: "30+" },
                { label: "Global Partners", value: "10+" },
              ].map((stat) => (
                <div key={stat.label} className="flex flex-col">
                  <span className="text-3xl font-bold text-primary">{stat.value}</span>
                  <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
