"use client"

import { useEffect, useRef } from "react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Globe, Bot, Workflow, Palette, Database, Cpu, Sparkles, ArrowRight } from "lucide-react"
import Link from "next/link"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { TextReveal } from "@/components/animations/text-reveal"

gsap.registerPlugin(ScrollTrigger)

const solutions = [
  {
    icon: Globe,
    title: "AI E-Commerce Platform",
    description:
      "Transform your retail experience with neural-powered inventory management and hyper-personalized consumer journeys that evolve with every click.",
    features: ["Predictive Analytics", "Dynamic Pricing", "Global Scale", "SEO Neural Engine"],
  },
  {
    icon: Bot,
    title: "Cognitive Chatbots",
    description:
      "Deploy conversational agents that don't just reply, but understand intent. Human-like interaction powered by the latest large language models.",
    features: ["Intent Recognition", "Multi-Modal", "Sentiment Analysis", "NPS Growth"],
  },
  {
    icon: Workflow,
    title: "Neural Automation",
    description:
      "Bridge the gap between complexity and efficiency. Our agents orchestrate your entire enterprise workflow with zero latency.",
    features: ["Zero-Touch Ops", "Self-Healing flows", "Smart RPAs", "ERP Integration"],
  },
  {
    icon: Palette,
    title: "Dynamic Design UX",
    description:
      "Generative interfaces that adapt to the user's emotional state and behavioral patterns for maximum engagement and conversion.",
    features: ["Adaptable UI", "Generative Assets", "Style Matching", "Design Systems"],
  },
  {
    icon: Database,
    title: "Autonomous Data",
    description:
      "Database infrastructures that organize themselves. Automated sharding, indexing, and security that stays ahead of the curve.",
    features: ["Auto-Indexing", "Threat Neutralization", "Infinite Scale", "Query Optimization"],
  },
  {
    icon: Cpu,
    title: "Custom AI Core",
    description:
      "proprietary machine learning models built from the ground up for your specific business logic and industry requirements.",
    features: ["Model Training", "Edge Deployment", "Vector DBs", "RAG Systems"],
  },
]

export default function SolutionsPage() {
  const containerRef = useRef<HTMLDivElement>(null)
  
  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    gsap.fromTo(
      container.querySelectorAll(".solution-card"),
      { y: 60, opacity: 0, scale: 0.95 },
      {
        y: 0,
        opacity: 1,
        scale: 1,
        duration: 1.5,
        stagger: 0.1,
        ease: "power4.out",
        scrollTrigger: {
          trigger: container,
          start: "top 85%",
        },
      }
    )
  }, [])

  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-40 pb-32 px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(var(--border)_1px,transparent_1px)] bg-[size:50px_50px] opacity-[0.1] -z-10" />
        <div className="max-w-7xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/5 border border-primary/10 text-primary mb-12">
            <Sparkles size={14} className="text-primary" />
            <span className="text-[10px] font-black uppercase tracking-[0.2em]">The Intelligence Suite</span>
          </div>
          
          <div className="mb-12 flex flex-col items-center">
            <TextReveal 
              text="Intelligent Solutions," 
              className="text-5xl md:text-9xl font-black text-foreground mb-4 justify-center"
            />
            <TextReveal 
              text="Engineered for Scale." 
              delay={0.2}
              className="text-5xl md:text-9xl font-black text-muted-foreground/30 italic justify-center"
            />
          </div>

          <p className="text-xl md:text-3xl text-muted-foreground leading-relaxed max-w-4xl mx-auto font-medium">
            We don't just build tools; we forge the digital nervous system of your future enterprise.
          </p>
        </div>
      </section>

      {/* Solutions Grid */}
      <section className="py-32 px-6 lg:px-8">
        <div ref={containerRef} className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
            {solutions.map((solution, index) => {
              const Icon = solution.icon
              const paddedIndex = (index + 1).toString().padStart(2, '0')
              return (
                <div
                  key={solution.title}
                  className="solution-card group relative overflow-hidden bg-muted/20 rounded-[3rem] p-12 border border-border/50 hover:border-primary/30 transition-all duration-700 hover:shadow-2xl hover:shadow-primary/10"
                >
                  {/* Decorative Number */}
                  <div className="absolute top-10 right-12 text-9xl font-black text-foreground/[0.02] select-none group-hover:text-primary/[0.08] transition-all duration-700">
                    {paddedIndex}
                  </div>

                  <div className="w-16 h-16 rounded-2xl bg-background border border-border flex items-center justify-center mb-10 group-hover:bg-primary group-hover:border-primary transition-all duration-700">
                    <Icon className="w-8 h-8 text-foreground group-hover:text-background transition-colors" />
                  </div>
                  
                  <h3 className="text-3xl font-black text-foreground mb-6 tracking-tight">{solution.title}</h3>
                  <p className="text-xl text-muted-foreground leading-relaxed mb-10 font-medium">{solution.description}</p>
                  
                  <div className="flex flex-wrap gap-2 pt-4">
                    {solution.features.map((feature) => (
                      <span key={feature} className="px-5 py-2 text-[10px] font-black uppercase tracking-widest bg-muted border border-border/50 rounded-full text-foreground/60 transition-colors group-hover:bg-primary/5 group-hover:text-primary group-hover:border-primary/20">
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-40 px-6 lg:px-8 border-t border-border/50">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-32 items-start">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/5 border border-primary/10 text-primary mb-12">
                <span className="text-[10px] font-black uppercase tracking-[0.2em]">The Blueprint</span>
              </div>
              <h2 className="text-5xl md:text-8xl font-black text-foreground mb-12 leading-[1.05]">
                Our <span className="text-muted-foreground/30 italic">Process</span>
              </h2>
              <p className="text-2xl text-muted-foreground mb-16 max-w-lg font-medium leading-relaxed">
                We follow a rigorous, AI-enhanced methodology to ensure every build is delivered with cinematic precision and technical stability.
              </p>
              <Link href="/contact" className="group relative inline-flex items-center gap-6 px-12 py-6 text-xl font-bold bg-foreground text-background rounded-2xl hover:bg-foreground/90 transition-all active:scale-[0.98] shadow-2xl shadow-foreground/20 overflow-hidden">
                <span className="relative z-10">Consultation</span>
                <ArrowRight size={24} className="relative z-10 group-hover:translate-x-2 transition-transform" />
                <div className="absolute inset-0 bg-gradient-to-r from-primary/30 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
              </Link>
            </div>

            <div className="space-y-4">
              {[
                {
                  step: "01",
                  title: "Discovery & Vectorizing",
                  description: "We analyze your business DNA to define the intelligence layer required for your vision.",
                },
                {
                  step: "02",
                  title: "Architectural Blueprint",
                  description: "Our engineers craft a scalable infrastructure that grows with your cognitive needs.",
                },
                {
                  step: "03",
                  title: "Intelligence Engineering",
                  description: "We train and fine-tune models specifically for your internal data and industry logic.",
                },
                {
                  step: "04",
                  title: "Seamless Integration",
                  description: "Final deployment with real-time monitoring and autonomous scaling capabilities.",
                },
              ].map((item, i) => (
                <div key={item.step} className="group flex gap-10 items-start p-10 rounded-[3rem] hover:bg-muted/30 border border-transparent hover:border-border transition-all duration-700">
                  <div className="flex-shrink-0 w-16 h-16 rounded-2xl bg-muted border border-border text-foreground flex items-center justify-center font-black text-2xl group-hover:bg-primary group-hover:text-background group-hover:border-primary transition-all duration-700">
                    {item.step}
                  </div>
                  <div className="pt-2">
                    <h3 className="text-3xl font-black text-foreground mb-4 tracking-tight">{item.title}</h3>
                    <p className="text-xl text-muted-foreground leading-relaxed font-medium">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-40 px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle,var(--primary)_0%,transparent_100%)] opacity-[0.05] -z-10" />
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-5xl md:text-9xl font-black text-foreground mb-12 leading-[1.05] tracking-tight">Ready to <span className="text-muted-foreground/30 italic">Materialize</span>?</h2>
          <p className="text-xl md:text-3xl text-muted-foreground mb-20 font-medium max-w-3xl mx-auto leading-relaxed">
            Let's discuss how we can engineer your vision into a world-class digital legacy.
          </p>
          <Link
            href="/contact"
            className="group relative inline-flex items-center gap-8 px-16 py-10 text-3xl font-black bg-foreground text-background rounded-3xl hover:bg-foreground/90 transition-all active:scale-[0.97] shadow-2xl shadow-foreground/30 overflow-hidden"
          >
            <span className="relative z-10">Start The Engines</span>
            <ArrowRight size={32} className="relative z-10 group-hover:translate-x-2 transition-transform" />
            <div className="absolute inset-0 bg-gradient-to-r from-primary/40 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  )
}
