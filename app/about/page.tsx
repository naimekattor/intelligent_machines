"use client"

import { useEffect, useRef } from "react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Target, Eye, Sparkles, Users, Shield, ArrowRight } from "lucide-react"
import Link from "next/link"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

export default function AboutPage() {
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
      <section className="pt-40 pb-12 px-6 lg:px-8 relative overflow-hidden bg-background">
        <div className="absolute inset-0 bg-[radial-gradient(var(--border)_1px,transparent_1px)] bg-[size:40px_40px] opacity-[0.05] -z-10" />
        <div className="container mx-auto max-w-7xl">
          <div className="max-w-4xl">
            <h2 className="text-sm font-bold uppercase tracking-widest text-accent mb-6 flex items-center gap-3">
              <Sparkles size={14} />
              Our DNA
            </h2>
            <h1 className="text-2xl sm:text-4xl  font-bold text-primary mb-8 leading-tight">
              Engineering the Future <br />
              <span className="text-accent underline decoration-4 underline-offset-8">Defining Potential.</span>
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed max-w-3xl font-medium">
              We're pioneering the future of digital experiences through AI-powered innovation, making intelligent engineering accessible to visionaries worldwide.
            </p>
          </div>
        </div>
      </section>

      <div ref={containerRef} className="container mx-auto max-w-7xl px-6 space-y-24 pb-24">
        {/* Mission & Vision Island */}
        <section className="reveal-up grid md:grid-cols-2 gap-8">
          <div className="p-10 rounded-xl border border-border bg-background hover:shadow-lg transition-all duration-300">
            <div className="w-12 h-12 rounded-lg bg-primary/5 flex items-center justify-center mb-8">
              <Target className="w-6 h-6 text-primary" />
            </div>
            <h2 className="text-2xl font-bold text-primary mb-6">Our Mission</h2>
            <p className="text-lg text-muted-foreground leading-relaxed font-medium">
              To make software development intelligent, automated, and globally accessible. We believe every business deserves a powerful digital presence, and we're committed to democratizing access to cutting-edge AI technology.
            </p>
          </div>
          <div className="p-10 rounded-xl border border-border bg-background hover:shadow-lg transition-all duration-300">
            <div className="w-12 h-12 rounded-lg bg-primary/5 flex items-center justify-center mb-8">
              <Eye className="w-6 h-6 text-primary" />
            </div>
            <h2 className="text-2xl font-bold text-primary mb-6">Our Vision</h2>
            <p className="text-lg text-muted-foreground leading-relaxed font-medium">
              To power the next generation of digital presence with AI-driven design and automation. We envision a world where intelligent systems handle the complexity, allowing creators to focus on what matters most.
            </p>
          </div>
        </section>

        {/* Philosophy Section */}
        <section className="reveal-up py-12">
          <div className="max-w-4xl">
            <h2 className="text-sm font-bold uppercase tracking-widest text-accent mb-4">Our Philosophy</h2>
            <h3 className="text-2xl sm:text-4xl font-bold text-primary mb-8">Human Ingenuity x AI Scale.</h3>
            <p className="text-xl text-muted-foreground leading-relaxed mb-16 font-medium">
              We blend human creativity with artificial intelligence to create experiences that are both innovative and deeply human. Technology should amplify creativity, not replace it.
            </p>
          </div>
          <div className="grid sm:grid-cols-3 gap-8">
            <div className="p-8 rounded-xl bg-secondary/30 border border-border">
              <div className="w-12 h-12 rounded-lg bg-primary/5 flex items-center justify-center mb-6">
                <Sparkles className="w-6 h-6 text-primary" />
              </div>
              <h4 className="text-xl font-bold text-primary mb-4">Innovation First</h4>
              <p className="text-muted-foreground font-medium">Constantly pushing boundaries with cutting-edge AI technology</p>
            </div>
            <div className="p-8 rounded-xl bg-secondary/30 border border-border">
              <div className="w-12 h-12 rounded-lg bg-primary/5 flex items-center justify-center mb-6">
                <Users className="w-6 h-6 text-primary" />
              </div>
              <h4 className="text-xl font-bold text-primary mb-4">Human-Centered</h4>
              <p className="text-muted-foreground font-medium">Designing for people, powered by intelligent machines</p>
            </div>
            <div className="p-8 rounded-xl bg-secondary/30 border border-border">
              <div className="w-12 h-12 rounded-lg bg-primary/5 flex items-center justify-center mb-6">
                <Shield className="w-6 h-6 text-primary" />
              </div>
              <h4 className="text-xl font-bold text-primary mb-4">Trust & Quality</h4>
              <p className="text-muted-foreground font-medium">Delivering reliable, premium solutions every time</p>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="reveal-up p-12 sm:p-20 rounded-2xl bg-primary text-white relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:32px_32px] opacity-[0.2]" />
          <div className="relative z-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-12 text-center">
            {[
              { number: "50+", label: "Masterpieces" },
              { number: "98%", label: "Satisfaction" },
              { number: "24/7", label: "Innovation" },
              { number: "5x", label: "Velocity" },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="text-5xl font-bold mb-3">{stat.number}</div>
                <div className="text-xs font-bold uppercase tracking-widest text-white/60">{stat.label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <section className="reveal-up text-center py-20 bg-secondary/20 rounded-2xl border border-border/50">
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-8">Ready to <span className="text-accent underline decoration-4 underline-offset-8 italic">Venture</span>?</h2>
          <p className="text-lg text-muted-foreground mb-12 font-medium max-w-2xl mx-auto">
            Let's discuss how AI can transform your digital presence into a competitive advantage.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-3 px-10 py-5 text-lg font-bold bg-primary text-white rounded-lg hover:bg-primary/90 transition-all shadow-lg active:scale-[0.98]"
          >
            Book A Free Consultation
            <ArrowRight size={22} />
          </Link>
        </section>
      </div>

      <Footer />
    </main>
  )
}
