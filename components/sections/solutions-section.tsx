"use client"

import { useEffect, useRef } from "react"
import { Smartphone, Globe, MessageSquare, Bot, Palette, ArrowRight } from "lucide-react"
import Link from "next/link"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

const solutions = [
  {
    icon: Smartphone,
    title: "Mobile Architecture",
    description: "High-performance mobile applications built with scalability and user experience at the core.",
    link: "/solutions/mobile"
  },
  {
    icon: Globe,
    title: "Web Platforms",
    description: "Enterprise-grade web solutions that drive business logic and complex data workflows.",
    link: "/solutions/web"
  },
  {
    icon: MessageSquare,
    title: "Conversational AI",
    description: "Advanced NLP systems that automate customer interactions and internal support.",
    link: "/solutions/ai"
  },
  {
    icon: Bot,
    title: "Autonomous Agents",
    description: "Intelligent agents that execute specialized tasks with minimal human intervention.",
    link: "/solutions/agents"
  },
  {
    icon: Palette,
    title: "Product Design",
    description: "User-centric design systems that ensure consistency and premium aesthetics across all platforms.",
    link: "/solutions/design"
  },
]

export function SolutionsSection() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    gsap.fromTo(
      container.querySelectorAll(".solution-card"),
      { y: 30, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1.2,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: container,
          start: "top 80%",
        },
      }
    )
  }, [])

  return (
    <section id="solutions" className="py-24 bg-background">
      <div className="container mx-auto px-6 max-w-7xl">
        {/* Section header */}
        <div className="mb-8">
          <h2 className="text-sm font-bold uppercase tracking-widest text-accent mb-4">Our Expertise</h2>
          <h3 className="text-2xl sm:text-4xl font-bold text-primary mb-6">
            Comprehensive Digital <br />
            <span className="text-accent">Solutions.</span>
          </h3>
          <p className="text-lg text-muted-foreground max-w-2xl font-medium">
            We provide a full spectrum of engineering and design services to help your business stay ahead in the rapidly evolving tech landscape.
          </p>
        </div>

        {/* Solutions grid */}
        <div ref={containerRef} className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {solutions.map((solution, index) => (
            <div
              key={index}
              className="solution-card group p-4 rounded-xl bg-background border border-border hover:border-accent hover:shadow-lg transition-all duration-300"
            >
              <div className="w-14 h-14 rounded-lg bg-primary/5 flex items-center justify-center mb-8 group-hover:bg-primary/10 transition-colors">
                <solution.icon size={28} className="text-primary" />
              </div>
              <h4 className="text-2xl font-bold text-primary mb-4 tracking-tight">{solution.title}</h4>
              <p className="text-base text-muted-foreground leading-relaxed font-medium mb-8">
                {solution.description}
              </p>
              <Link 
                href={solution.link} 
                className="inline-flex items-center text-sm font-bold text-primary group-hover:text-accent transition-colors"
              >
                Learn More
                <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          ))}
          
          {/* CTA Card */}
          <div className="solution-card flex flex-col justify-center p-10 rounded-xl bg-primary text-white">
            <h4 className="text-2xl font-bold mb-4">Need a custom solution?</h4>
            <p className="text-white/80 font-medium mb-8">
              We specialize in building bespoke systems tailored to unique business challenges.
            </p>
            <Link 
              href="/contact" 
              className="inline-flex items-center justify-center px-6 py-3 bg-white text-primary rounded-md font-bold hover:bg-white/90 transition-colors"
            >
              Book A Free Consultation
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
