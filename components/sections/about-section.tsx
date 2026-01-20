"use client"

import { useEffect, useRef } from "react"
import { Target, Eye, Sparkles } from "lucide-react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { TextReveal } from "@/components/animations/text-reveal"

gsap.registerPlugin(ScrollTrigger)

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const cardsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const cards = cardsRef.current
    const container = containerRef.current

    if (!cards || !container) return

    // Entrance Animation for the main container
    gsap.fromTo(
      container,
      { y: 100, opacity: 0, scale: 0.98 },
      {
        y: 0,
        opacity: 1,
        scale: 1,
        duration: 1.8,
        ease: "power4.out",
        scrollTrigger: {
          trigger: container,
          start: "top 90%",
        },
      }
    )

    // Entrance Animation for Mission/Vision Cards
    gsap.fromTo(
      cards.children,
      { y: 60, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1.5,
        stagger: 0.2,
        ease: "power4.out",
        scrollTrigger: {
          trigger: cards,
          start: "top 85%",
        },
      }
    )
  }, [])

  return (
    <section 
      ref={sectionRef} 
      id="about" 
      className="py-32 bg-background overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Main "Card-in-Card" Container */}
        <div 
          ref={containerRef}
          className="relative overflow-hidden rounded-[4rem] bg-muted/20 border border-border/50 p-12 sm:p-24 lg:p-32"
        >
          {/* Subtle Grid Background */}
          <div className="absolute inset-0 bg-[radial-gradient(var(--border)_1px,transparent_1px)] bg-[size:40px_40px] opacity-[0.1]" />
          
          <div className="relative z-10">
            {/* Section header */}
            <div className="text-center mb-20 flex flex-col items-center">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-background border border-border text-foreground mb-10">
                <Sparkles size={12} className="text-primary" />
                <span className="text-[10px] font-black uppercase tracking-[0.2em]">Our DNA</span>
              </div>
              <TextReveal 
                text="Empowering Digital" 
                className="text-4xl sm:text-5xl md:text-8xl font-black tracking-tight text-foreground mb-4 justify-center"
              />
              <TextReveal 
                text="Transformation." 
                delay={0.2}
                className="text-4xl sm:text-5xl md:text-8xl font-black tracking-tight text-muted-foreground/30 italic mb-10 justify-center"
              />
              <p className="text-xl sm:text-2xl text-muted-foreground max-w-2xl mx-auto font-medium leading-relaxed">
                We believe in the power of neural automation to revolutionize how businesses operate in the next era of web.
              </p>
            </div>

            {/* Mission & Vision cards */}
            <div ref={cardsRef} className="grid md:grid-cols-2 gap-10 max-w-5xl mx-auto">
              {/* Mission */}
              <div className="group p-12 rounded-[3.5rem] bg-background border border-border/60 hover:border-primary/30 transition-all duration-700 hover:shadow-2xl hover:shadow-primary/10">
                <div className="w-16 h-16 rounded-2xl bg-muted flex items-center justify-center mb-10 group-hover:bg-primary group-hover:scale-110 transition-all duration-700">
                  <Target size={28} className="text-foreground group-hover:text-background transition-colors" />
                </div>
                <h3 className="text-3xl font-black text-foreground mb-6 tracking-tight">Our Mission</h3>
                <p className="text-muted-foreground leading-relaxed text-xl font-medium">
                  To empower visionaries through intelligent, AI-driven automation that orchestrates complexity into simplicity.
                </p>
              </div>

              {/* Vision */}
              <div className="group p-12 rounded-[3.5rem] bg-background border border-border/60 hover:border-primary/30 transition-all duration-700 hover:shadow-2xl hover:shadow-primary/10">
                <div className="w-16 h-16 rounded-2xl bg-muted flex items-center justify-center mb-10 group-hover:bg-primary group-hover:scale-110 transition-all duration-700">
                  <Eye size={28} className="text-foreground group-hover:text-background transition-colors" />
                </div>
                <h3 className="text-3xl font-black text-foreground mb-6 tracking-tight">Our Vision</h3>
                <p className="text-muted-foreground leading-relaxed text-xl font-medium">
                  To set the peak standard for AI-created digital experiences, defining the threshold of innovation.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
