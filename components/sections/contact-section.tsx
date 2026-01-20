"use client"

import type React from "react"
import { useState, useEffect, useRef } from "react"
import { Send, Sparkles, Mail, MessageSquare } from "lucide-react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { TextReveal } from "@/components/animations/text-reveal"

gsap.registerPlugin(ScrollTrigger)

export function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const sectionRef = useRef<HTMLElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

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
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 2000))
    setIsSubmitting(false)
    setIsSubmitted(true)
    setFormData({ name: "", email: "", message: "" })
  }

  return (
    <section ref={sectionRef} id="contact" className="py-40 bg-background overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Massive Island Container */}
        <div 
          ref={containerRef}
          className="relative overflow-hidden rounded-[4rem] bg-muted/20 border border-border/50 p-12 sm:p-24 lg:p-32"
        >
          {/* Subtle Grid Background */}
          <div className="absolute inset-0 bg-[radial-gradient(var(--border)_1px,transparent_1px)] bg-[size:40px_40px] opacity-[0.1]" />

          <div className="relative z-10 grid lg:grid-cols-2 gap-20 lg:gap-32 items-center">
            {/* Contact Info Side */}
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-background border border-border text-foreground mb-10">
                <Sparkles size={12} className="text-primary" />
                <span className="text-[10px] font-black uppercase tracking-[0.2em]">Open Channel</span>
              </div>
              
              <div className="mb-12">
                <TextReveal 
                  text="Initiate Your" 
                  className="text-4xl sm:text-5xl md:text-8xl font-black tracking-tight text-foreground mb-4"
                />
                <TextReveal 
                  text="Next Epic." 
                  delay={0.2}
                  className="text-4xl sm:text-5xl md:text-8xl font-black tracking-tight text-muted-foreground/30 italic"
                />
              </div>

              <p className="text-xl sm:text-2xl text-muted-foreground mb-16 font-medium leading-relaxed">
                The bridge between vision and reality is engineering. We're ready to cross it with you.
              </p>

              <div className="space-y-10">
                <div className="flex items-center gap-6 group cursor-pointer">
                  <div className="w-16 h-16 rounded-2xl bg-background border border-border flex items-center justify-center group-hover:bg-primary group-hover:border-primary transition-all duration-700">
                    <Mail size={24} className="text-foreground group-hover:text-background transition-colors" />
                  </div>
                  <div>
                    <p className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.2em] mb-1">Direct HQ</p>
                    <p className="text-2xl font-black text-foreground group-hover:text-primary transition-colors duration-500">hello@intelligentmachines.ai</p>
                  </div>
                </div>
                <div className="flex items-center gap-6 group cursor-pointer">
                  <div className="w-16 h-16 rounded-2xl bg-background border border-border flex items-center justify-center group-hover:bg-primary group-hover:border-primary transition-all duration-700">
                    <MessageSquare size={24} className="text-foreground group-hover:text-background transition-colors" />
                  </div>
                  <div>
                    <p className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.2em] mb-1">Neural Core</p>
                    <p className="text-2xl font-black text-foreground group-hover:text-primary transition-colors duration-500">Available 24/7</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Form Side */}
            <div className="bg-background rounded-[3.5rem] p-10 sm:p-16 border border-border/60 shadow-2xl shadow-primary/5">
              {isSubmitted ? (
                <div className="text-center py-20">
                  <div className="w-24 h-24 rounded-full bg-primary/5 flex items-center justify-center mx-auto mb-10 border border-primary/20">
                    <Send size={40} className="text-primary" />
                  </div>
                  <h3 className="text-4xl font-black text-foreground mb-6 tracking-tight">Mission Received</h3>
                  <p className="text-xl text-muted-foreground font-medium">Your transmission has been vectorized. expect contact shortly.</p>
                  <button 
                    onClick={() => setIsSubmitted(false)}
                    className="mt-12 text-sm font-black uppercase tracking-widest text-primary hover:text-foreground transition-colors"
                  >
                    Resubmit Another Case
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-10">
                  <div className="grid sm:grid-cols-2 gap-10">
                    <div className="space-y-4">
                      <label htmlFor="name" className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.2em] ml-2">
                        Legal Identity
                      </label>
                      <input
                        type="text"
                        id="name"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-8 py-6 rounded-2xl bg-muted/20 border border-border/50 text-foreground placeholder:text-muted-foreground/30 focus:outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary/30 transition-all text-lg font-medium"
                        placeholder="John Doe"
                      />
                    </div>
                    <div className="space-y-4">
                      <label htmlFor="email" className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.2em] ml-2">
                        Secure Email
                      </label>
                      <input
                        type="email"
                        id="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-8 py-6 rounded-2xl bg-muted/20 border border-border/50 text-foreground placeholder:text-muted-foreground/30 focus:outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary/30 transition-all text-lg font-medium"
                        placeholder="john@vision.com"
                      />
                    </div>
                  </div>

                  <div className="space-y-4">
                    <label htmlFor="message" className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.2em] ml-2">
                      System Requirements
                    </label>
                    <textarea
                      id="message"
                      required
                      rows={5}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-8 py-8 rounded-[2rem] bg-muted/20 border border-border/50 text-foreground placeholder:text-muted-foreground/30 focus:outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary/30 transition-all text-lg font-medium resize-none"
                      placeholder="Describe your vision and the intelligence required..."
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="group relative w-full h-20 rounded-2xl bg-foreground text-background font-black text-xl uppercase tracking-widest hover:opacity-90 transition-all shadow-2xl shadow-foreground/20 overflow-hidden"
                  >
                    {isSubmitting ? (
                       <div className="flex items-center justify-center gap-3">
                        <div className="w-6 h-6 border-4 border-background/30 border-t-background rounded-full animate-spin" />
                        Encrypting...
                       </div>
                    ) : (
                      <div className="relative z-10 flex items-center justify-center gap-4">
                        Initiate Sequence
                        <Send size={24} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-r from-primary/30 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
