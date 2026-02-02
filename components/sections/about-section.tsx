"use client"

import { useEffect, useRef } from "react"
import { Target, Eye, Users, Zap } from "lucide-react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

export function AboutSection() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    gsap.fromTo(
      container.querySelectorAll(".reveal-up"),
      { y: 30, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1.2,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: container,
          start: "top 80%",
        },
      }
    )
  }, [])

  const features = [
    {
      icon: <Target className="w-6 h-6" />,
      title: "Precision Engineering",
      description: "We deliver high-quality code and robust architectures that scale with your business growth."
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: "Vetted Tech Talent",
      description: "Access the top 3% of engineering talent across various stacks and domains."
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: "AI-Driven Workflows",
      description: "We integrate artificial intelligence to optimize development speed and operational efficiency."
    },
    {
      icon: <Eye className="w-6 h-6" />,
      title: "Full Transparency",
      description: "Real-time tracking and clear communication throughout the entire development lifecycle."
    }
  ]

  return (
    <section id="about" className="py-24 bg-secondary/30">
      <div ref={containerRef} className="container mx-auto px-6 max-w-7xl">
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-10">
          <div className="reveal-up">
            <h2 className="text-sm font-bold uppercase tracking-widest text-accent mb-4">Our Approach</h2>
            <h3 className="text-2xl sm:text-4xl font-bold text-primary mb-6 leading-tight">
              Driving Innovation Through <span className="text-accent underline decoration-4 underline-offset-8">Intelligent Collaboration.</span>
            </h3>
            <p className="text-lg text-muted-foreground leading-relaxed font-medium">
              At Intelligent Machines, we don't just build software; we architect solutions that empower businesses to lead their industries. Our model combines top-tier tech talent with cutting-edge AI to deliver results 2x faster than traditional methods.
            </p>
          </div>
          
          <div className="reveal-up grid sm:grid-cols-2 gap-6">
            {features.map((feature, index) => (
              <div key={index} className="p-4 bg-background border border-border rounded-xl shadow-sm hover:shadow-md transition-shadow">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary mb-6">
                  {feature.icon}
                </div>
                <h4 className="text-xl font-bold text-primary mb-3">{feature.title}</h4>
                <p className="text-sm text-muted-foreground font-medium leading-relaxed italic line-clamp-3">
                    {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Mission/Vision (Simplified) */}
        <div className="reveal-up grid md:grid-cols-2 gap-8">
           <div className="p-10 bg-primary text-white rounded-2xl">
              <h4 className="text-2xl font-bold mb-4">Our Mission</h4>
              <p className="text-white/80 font-medium leading-relaxed">
                To simplify the bridge between visionary ideas and technical execution, providing businesses with the ultimate leverage to scale through technology.
              </p>
           </div>
           <div className="p-10 bg-white border-2 border-primary/10 rounded-2xl">
              <h4 className="text-2xl font-bold text-primary mb-4">Our Vision</h4>
              <p className="text-muted-foreground font-medium leading-relaxed">
                To be the world's most trusted partner for offshore engineering and AI integration, setting the standard for quality and transparency.
              </p>
           </div>
        </div>
      </div>
    </section>
  )
}
