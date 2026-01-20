"use client"

import { useEffect, useRef } from "react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Target, Eye, Sparkles, Users, Shield, ArrowRight } from "lucide-react"
import Link from "next/link"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { TextReveal } from "@/components/animations/text-reveal"

gsap.registerPlugin(ScrollTrigger)

export default function AboutPage() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: container,
        start: "top 80%",
      }
    })

    tl.fromTo(
      container.querySelectorAll(".reveal-fade"),
      { y: 40, opacity: 0 },
      { y: 0, opacity: 1, duration: 1.2, stagger: 0.15, ease: "power4.out" }
    )
  }, [])

  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-40 pb-32 px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(var(--border)_1px,transparent_1px)] bg-[size:50px_50px] opacity-[0.1] -z-10" />
        <div className="max-w-5xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/5 border border-primary/10 text-primary mb-12">
            <Sparkles size={14} className="text-primary" />
            <span className="text-[10px] font-black uppercase tracking-[0.2em]">Our DNA</span>
          </div>
          
          <div className="mb-12 flex flex-col items-center">
            <TextReveal 
              text="Engineering the Future," 
              className="text-5xl md:text-9xl font-black text-foreground mb-4 justify-center"
            />
            <TextReveal 
              text="Defining the Digital." 
              delay={0.2}
              className="text-5xl md:text-9xl font-black text-muted-foreground/30 italic justify-center"
            />
          </div>

          <p className="text-xl md:text-3xl text-muted-foreground leading-relaxed max-w-3xl mx-auto font-medium">
            We're pioneering the future of digital experiences through AI-powered innovation, making intelligent website creation accessible to visionaries worldwide.
          </p>
        </div>
      </section>

      <div ref={containerRef} className="max-w-7xl mx-auto px-6 lg:px-8 space-y-40 pb-40">
        {/* Mission & Vision Island */}
        <section className="reveal-fade relative overflow-hidden rounded-[4rem] border border-border/50 bg-muted/20 p-8 sm:p-24">
          <div className="absolute inset-0 bg-[radial-gradient(circle,var(--border)_1px,transparent_1px)] bg-[size:32px_32px] opacity-[0.1]" />
          
          <div className="relative z-10 grid md:grid-cols-2 gap-16">
            <div>
              <div className="w-14 h-14 rounded-2xl bg-background border border-border flex items-center justify-center mb-8">
                <Target className="w-6 h-6 text-primary" />
              </div>
              <h2 className="text-3xl font-bold text-foreground mb-6">Our Mission</h2>
              <p className="text-lg text-muted-foreground leading-relaxed font-medium">
                To make website creation intelligent, automated, and globally accessible. We believe every business deserves a powerful digital presence, and we're committed to democratizing access to cutting-edge AI technology.
              </p>
            </div>
            <div>
              <div className="w-14 h-14 rounded-2xl bg-background border border-border flex items-center justify-center mb-8">
                <Eye className="w-6 h-6 text-primary" />
              </div>
              <h2 className="text-3xl font-bold text-foreground mb-6">Our Vision</h2>
              <p className="text-lg text-muted-foreground leading-relaxed font-medium">
                To power the next generation of digital presence with AI-driven design and automation. We envision a world where intelligent systems handle the complexity, allowing creators to focus on what matters most.
              </p>
            </div>
          </div>
        </section>

        {/* Philosophy Section */}
        <section className="reveal text-center max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-6xl font-bold text-foreground mb-8">Our <span className="text-muted-foreground/30 italic">Philosophy</span></h2>
          <p className="text-xl text-muted-foreground leading-relaxed mb-16 font-medium">
            We blend human creativity with artificial intelligence to create experiences that are both innovative and deeply human. Technology should amplify creativity, not replace it.
          </p>
          <div className="grid sm:grid-cols-3 gap-12">
            <div className="space-y-4">
              <div className="w-16 h-16 rounded-2xl bg-muted border border-border flex items-center justify-center mx-auto mb-6">
                <Sparkles className="w-8 h-8 text-foreground" />
              </div>
              <h3 className="text-xl font-bold text-foreground">Innovation First</h3>
              <p className="text-muted-foreground">Constantly pushing boundaries with cutting-edge AI technology</p>
            </div>
            <div className="space-y-4">
              <div className="w-16 h-16 rounded-2xl bg-muted border border-border flex items-center justify-center mx-auto mb-6">
                <Users className="w-8 h-8 text-foreground" />
              </div>
              <h3 className="text-xl font-bold text-foreground">Human-Centered</h3>
              <p className="text-muted-foreground">Designing for people, powered by intelligent machines</p>
            </div>
            <div className="space-y-4">
              <div className="w-16 h-16 rounded-2xl bg-muted border border-border flex items-center justify-center mx-auto mb-6">
                <Shield className="w-8 h-8 text-foreground" />
              </div>
              <h3 className="text-xl font-bold text-foreground">Trust & Quality</h3>
              <p className="text-muted-foreground">Delivering reliable, premium solutions every time</p>
            </div>
          </div>
        </section>

        {/* Why Choose Us Stats Island */}
        <section className="reveal relative overflow-hidden rounded-[3rem] border border-border/50 bg-foreground text-background p-12 sm:p-24">
          <div className="absolute inset-0 bg-[radial-gradient(circle,rgba(255,255,255,0.1)_1px,transparent_1px)] bg-[size:32px_32px] opacity-[0.2]" />
          
          <div className="relative z-10 text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-bold mb-6">By the <span className="text-background/30 italic">Numbers</span></h2>
            <p className="text-xl text-background/70 max-w-2xl mx-auto font-medium">Our impact is measured by the success of the businesses we empower.</p>
          </div>

          <div className="relative z-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-12">
            {[
              { number: "50+", label: "Masterpieces" },
              { number: "98%", label: "Satisfaction" },
              { number: "24/7", label: "Innovation" },
              { number: "5x", label: "Velocity" },
            ].map((stat) => (
              <div key={stat.label} className="text-center group">
                <div className="text-5xl md:text-7xl font-black mb-4 group-hover:scale-110 transition-transform duration-500">{stat.number}</div>
                <div className="text-xs font-black uppercase tracking-widest text-background/50">{stat.label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <section className="reveal text-center py-20">
          <h2 className="text-5xl md:text-7xl font-bold text-foreground mb-8">Ready to <span className="text-muted-foreground/30 italic">Venture</span>?</h2>
          <p className="text-xl text-muted-foreground mb-16 font-medium">
            Let's discuss how AI can transform your digital presence into a competitive advantage.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-4 px-12 py-6 text-xl font-bold bg-foreground text-background rounded-2xl hover:bg-foreground/90 transition-all active:scale-[0.98] shadow-2xl shadow-foreground/10"
          >
            Start a Conversation
            <ArrowRight size={24} />
          </Link>
        </section>
      </div>

      <Footer />
    </main>
  )
}
