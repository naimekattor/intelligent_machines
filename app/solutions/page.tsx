"use client"

import { useEffect, useRef } from "react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Smartphone, Globe, MessageSquare, Bot, Palette, Sparkles, ArrowRight } from "lucide-react"
import Link from "next/link"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

const solutions = [
  {
    icon: Smartphone,
    title: "AI Mobile Apps",
    description:
      "Intelligent mobile applications powered by AI that deliver personalized experiences, predictive features, and seamless user interactions across platforms.",
    features: ["iOS & Android", "Predictive AI", "Offline Support"],
  },
  {
    icon: Globe,
    title: "AI Website & Software",
    description:
      "Next-generation web platforms and software solutions enhanced with artificial intelligence for automation, analytics, and adaptive user experiences.",
    features: ["Smart Analytics", "Auto Optimization", "Cloud Native"],
  },
  {
    icon: MessageSquare,
    title: "AI Chatbots",
    description:
      "Conversational AI systems that understand context, learn from interactions, and provide 24/7 customer support with human-like understanding.",
    features: ["Intent Recognition", "Multi-Language", "Sentiment Analysis"],
  },
  {
    icon: Bot,
    title: "AI Agents",
    description:
      "Autonomous AI agents that execute complex tasks, make intelligent decisions, and orchestrate workflows across your entire business ecosystem.",
    features: ["Task Automation", "Smart Workflows", "Decision Making"],
  },
  {
    icon: Palette,
    title: "Custom Product Design",
    description:
      "Bespoke digital product designs tailored to your brand identity, combining stunning aesthetics with cutting-edge functionality.",
    features: ["Brand Identity", "UX Optimization", "Design Systems"],
  },
]

export default function SolutionsPage() {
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
    <main className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-40 pb-24 px-6 lg:px-8 relative overflow-hidden bg-background">
        <div className="absolute inset-0 bg-[radial-gradient(var(--border)_1px,transparent_1px)] bg-[size:40px_40px] opacity-[0.05] -z-10" />
        <div className="container mx-auto max-w-7xl">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-sm font-bold uppercase tracking-widest text-accent mb-6 flex items-center justify-center gap-3">
              <Sparkles size={14} />
              The Intelligence Suite
            </h2>
            <h1 className="text-2xl sm:text-4xl font-bold text-primary mb-8 leading-tight">
              Intelligent Solutions, <br />
              <span className="text-accent underline decoration-4 underline-offset-8">Engineered for Scale.</span>
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed max-w-3xl mx-auto font-medium">
              We don't just build tools; we forge the digital nervous system of your future enterprise.
            </p>
          </div>
        </div>
      </section>

      {/* Solutions Grid */}
      <section className="pb-24 px-6 lg:px-8">
        <div ref={containerRef} className="container mx-auto max-w-7xl">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {solutions.map((solution) => {
              const Icon = solution.icon
              return (
                <div
                  key={solution.title}
                  className="reveal-up p-10 rounded-xl border border-border bg-background hover:shadow-lg transition-all duration-300 flex flex-col h-full"
                >
                  <div className="w-12 h-12 rounded-lg bg-primary/5 flex items-center justify-center mb-8">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  
                  <h3 className="text-2xl font-bold text-primary mb-6">{solution.title}</h3>
                  <p className="text-lg text-muted-foreground leading-relaxed mb-8 font-medium grow">{solution.description}</p>
                  
                  <div className="flex flex-wrap gap-2">
                    {solution.features.map((feature) => (
                      <span key={feature} className="px-3 py-1 text-[10px] font-bold uppercase tracking-wider bg-secondary/30 border border-border text-primary/70 rounded-md">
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
      <section className="py-24 px-6 lg:px-8 border-t border-border/50 bg-secondary/10">
        <div className="container mx-auto max-w-7xl">
          <div className="grid lg:grid-cols-2 gap-20 items-start">
            <div className="reveal-up">
              <h2 className="text-sm font-bold uppercase tracking-widest text-accent mb-6">Our Process</h2>
              <h3 className="text-2xl sm:text-4xl font-bold text-primary mb-8 leading-tight">
                Engineering <br />
                <span className="text-accent underline decoration-4 underline-offset-8 italic">Precision.</span>
              </h3>
              <p className="text-xl text-muted-foreground mb-12 font-medium leading-relaxed max-w-lg">
                We follow a rigorous methodology to ensure every build is delivered with technical stability and professional excellence.
              </p>
              <Link href="/contact" className="inline-flex items-center gap-3 px-10 py-5 text-lg font-bold bg-primary text-white rounded-lg hover:bg-primary/90 transition-all shadow-lg">
                Request Consultation
                <ArrowRight size={22} />
              </Link>
            </div>

            <div className="space-y-6">
              {[
                {
                  step: "01",
                  title: "Discovery",
                  description: "We analyze your business DNA to define the intelligence layer required for your vision.",
                },
                {
                  step: "02",
                  title: "Architecture",
                  description: "Our engineers craft a scalable infrastructure that grows with your business needs.",
                },
                {
                  step: "03",
                  title: "Engineering",
                  description: "We develop and fine-tune solutions specifically for your industry logic and workflow.",
                },
                {
                  step: "04",
                  title: "Integration",
                  description: "Final deployment with real-time monitoring and autonomous scaling capabilities.",
                },
              ].map((item) => (
                <div key={item.step} className="reveal-up flex gap-8 p-8 rounded-xl bg-background border border-border">
                  <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-primary text-white flex items-center justify-center font-bold text-xl">
                    {item.step}
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-primary mb-3">{item.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed font-medium">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6 lg:px-8 bg-primary">
        <div className="container mx-auto max-w-7xl text-center">
          <h2 className="text-2xl sm:text-4xl font-bold text-white mb-8">Ready to <span className="text-secondary italic underline decoration-4 underline-offset-8">Materialize</span>?</h2>
          <p className="text-xl text-white/70 mb-12 font-medium max-w-2xl mx-auto leading-relaxed">
            Let's discuss how we can engineer your vision into a world-class digital legacy.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-3 px-10 py-5 text-lg font-bold bg-white text-primary rounded-lg hover:bg-white/90 transition-all shadow-lg active:scale-[0.98]"
          >
            Book A Free Consultation
            <ArrowRight size={22} />
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  )
}
