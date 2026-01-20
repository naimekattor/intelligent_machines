"use client"

import { useEffect, useRef } from "react"
import { ArrowRight, Sparkles } from "lucide-react"
import Link from "next/link"
import gsap from "gsap"
import { TextReveal } from "@/components/animations/text-reveal"

export function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null)
  
  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const tl = gsap.timeline({ defaults: { ease: "power4.out" } })

    tl.fromTo(
      container.querySelectorAll(".reveal-fade"),
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 1.5, stagger: 0.2 },
      "+=0.5"
    )
    .fromTo(
      container.querySelectorAll(".bg-blob"),
      { scale: 0.5, opacity: 0 },
      { scale: 1, opacity: 0.6, duration: 3, stagger: 0.4 },
      "0"
    )
    .fromTo(
      container.querySelector(".scroll-indicator"),
      { opacity: 0, y: -20 },
      { opacity: 1, y: 0, duration: 2 },
      "-=1"
    )

    // Parallax Blobs
    gsap.to(container.querySelectorAll(".bg-blob"), {
      y: (i) => (i === 0 ? 100 : -100),
      scrollTrigger: {
        trigger: container,
        start: "top top",
        end: "bottom top",
        scrub: true,
      }
    })
  }, [])

  return (
    <section ref={containerRef} className="relative min-h-[110vh] flex items-center justify-center overflow-hidden pt-16 bg-background">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="bg-blob absolute top-[-10%] left-[-5%] w-[45rem] h-[45rem] bg-gradient-to-r from-primary/20 to-transparent rounded-full blur-[120px] mix-blend-screen" />
        <div className="bg-blob absolute bottom-[-10%] right-[-5%] w-[45rem] h-[45rem] bg-gradient-to-l from-primary/20 to-transparent rounded-full blur-[120px] mix-blend-screen" />
        
        {/* Refined Grid Pattern */}
        <div className="absolute inset-0 bg-[radial-gradient(var(--border)_1px,transparent_1px)] bg-[size:50px_50px] opacity-[0.1]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 text-center">
        {/* Badge */}
        <div className="reveal-fade inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/5 border border-primary/10 backdrop-blur-md mb-12">
          <Sparkles size={14} className="text-primary" />
          <span className="text-[10px] font-black uppercase tracking-[0.2em] text-primary">Intelligence Redefined</span>
        </div>

        {/* Main headline */}
        <div className="mb-8">
          <TextReveal 
            text="Crafting Digital Perfection" 
            manual 
            className="text-5xl sm:text-6xl md:text-8xl font-black tracking-tight text-foreground leading-[1.05] justify-center"
          />
          <TextReveal 
            text="with Artificial Intelligence." 
            manual 
            delay={0.4}
            className="text-5xl sm:text-6xl md:text-8xl font-black tracking-tight text-muted-foreground/30 italic leading-[1.05] justify-center"
          />
        </div>

        {/* Subtitle */}
        <div className="mb-16">
          <TextReveal 
            text="We transform visionary ideas into smart, automated experiences" 
            as="p"
            manual
            delay={0.8}
            stagger={0.02}
            className="text-lg sm:text-2xl text-muted-foreground max-w-3xl mx-auto justify-center font-medium"
          />
          <TextReveal 
            text="that redefine the boundary between human and machine." 
            as="p"
            manual
            delay={1.1}
            stagger={0.02}
            className="text-lg sm:text-2xl text-muted-foreground max-w-3xl mx-auto justify-center font-medium"
          />
        </div>

        {/* CTA Buttons */}
        <div className="reveal-fade flex flex-col sm:flex-row items-center justify-center gap-8">
          <Link
            href="/contact"
            className="group relative inline-flex items-center gap-4 px-12 py-6 text-xl font-bold bg-foreground text-background rounded-2xl hover:bg-foreground/90 transition-all active:scale-[0.98] shadow-2xl shadow-foreground/20 overflow-hidden"
          >
            <span className="relative z-10">Start a Project</span>
            <ArrowRight size={24} className="relative z-10 group-hover:translate-x-1 transition-transform" />
            <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
          </Link>
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-4 px-12 py-6 text-xl font-bold bg-transparent text-foreground border border-border rounded-2xl hover:bg-muted/50 transition-all active:scale-[0.98]"
          >
            Explore Work
          </Link>
        </div>

        {/* Stats */}
        <div className="reveal mt-24 flex flex-wrap justify-center gap-12 sm:gap-20">
          {[
            { value: "50+", label: "Masterpieces" },
            { value: "98%", label: "Satisfaction" },
            { value: "24/7", label: "Innovation" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-3xl sm:text-4xl font-bold text-foreground mb-1">{stat.value}</div>
              <div className="text-xs font-bold uppercase tracking-widest text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="scroll-indicator absolute bottom-12 left-1/2 -translate-x-1/2">
        <div className="w-7 h-12 rounded-full border-2 border-border flex items-start justify-center p-2 backdrop-blur-sm">
          <div className="w-1.5 h-3 bg-primary rounded-full animate-bounce" />
        </div>
      </div>
    </section>
  )
}
