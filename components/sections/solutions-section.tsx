"use client"

import { useEffect, useRef } from "react"
import { Smartphone, Globe, MessageSquare, Bot, Palette, Sparkles } from "lucide-react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { TextReveal } from "@/components/animations/text-reveal"

gsap.registerPlugin(ScrollTrigger)

const solutions = [
  {
    icon: Smartphone,
    title: "AI Mobile Apps",
    number: "01",
    description:
      "Intelligent mobile applications powered by AI that deliver personalized experiences, predictive features, and seamless user interactions across iOS and Android platforms.",
  },
  {
    icon: Globe,
    title: "AI Website & Software",
    number: "02",
    description:
      "Next-generation web platforms and software solutions enhanced with artificial intelligence for automation, analytics, and adaptive user experiences.",
  },
  {
    icon: MessageSquare,
    title: "AI Chatbot",
    number: "03",
    description:
      "Conversational AI systems that understand context, learn from interactions, and provide 24/7 customer support with human-like understanding.",
  },
  {
    icon: Bot,
    title: "AI Agent",
    number: "04",
    description:
      "Autonomous AI agents that execute complex tasks, make intelligent decisions, and orchestrate workflows across your entire business ecosystem.",
  },
  {
    icon: Palette,
    title: "Custom Website Design",
    number: "05",
    description:
      "Bespoke website designs tailored to your brand identity, combining stunning aesthetics with cutting-edge functionality and user experience.",
  },
]

export function SolutionsSection() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    // Cards staggered reveal
    gsap.fromTo(
      container.children,
      { y: 60, opacity: 0, scale: 0.98 },
      {
        y: 0,
        opacity: 1,
        scale: 1,
        duration: 1.5,
        stagger: 0.2,
        ease: "power4.out",
        scrollTrigger: {
          trigger: container,
          start: "top 85%",
        },
      }
    )
  }, [])

  return (
    <section id="solutions" className="py-40 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-24 flex flex-col items-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/5 border border-primary/10 text-primary mb-10">
            <Sparkles size={12} className="text-primary" />
            <span className="text-[10px] font-black uppercase tracking-[0.2em]">The Solution</span>
          </div>
          <TextReveal 
            text="Neural Powered" 
            className="text-4xl sm:text-5xl md:text-8xl font-black tracking-tight text-foreground mb-4 justify-center"
          />
          <TextReveal 
            text="Infrastructures." 
            delay={0.2}
            className="text-4xl sm:text-5xl md:text-8xl font-black tracking-tight text-muted-foreground/30 italic mb-10 justify-center"
          />
          <p className="text-xl sm:text-2xl text-muted-foreground max-w-2xl mx-auto font-medium leading-relaxed">
            Cutting-edge tools forged for the visionaries of the next industrial revolution.
          </p>
        </div>

        {/* Solutions grid */}
        <div ref={containerRef} className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {solutions.map((solution) => (
            <div
              key={solution.title}
              className="group relative p-12 rounded-[3.5rem] bg-muted/20 border border-border/50 hover:border-primary/30 transition-all duration-700 hover:shadow-2xl hover:shadow-primary/10 overflow-hidden"
            >
              {/* Decorative Number */}
              <div className="absolute top-10 right-12 text-9xl font-black text-foreground/[0.02] select-none group-hover:text-primary/[0.08] transition-all duration-700">
                {solution.number}
              </div>

              <div className="relative z-10">
                <div className="w-16 h-16 rounded-2xl bg-background border border-border flex items-center justify-center mb-10 group-hover:bg-primary group-hover:scale-110 transition-all duration-700 shadow-sm">
                  <solution.icon size={28} className="text-foreground group-hover:text-background transition-colors" />
                </div>
                <h3 className="text-3xl font-black text-foreground mb-6 tracking-tight">{solution.title}</h3>
                <p className="text-xl text-muted-foreground leading-relaxed font-medium">{solution.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
