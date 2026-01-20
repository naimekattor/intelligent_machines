"use client"

import type React from "react"
import { useState, useEffect, useRef } from "react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Mail, MapPin, Phone, Send, CheckCircle, Sparkles } from "lucide-react"
import gsap from "gsap"
import { TextReveal } from "@/components/animations/text-reveal"

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    message: "",
  })

  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    gsap.fromTo(
      container.querySelectorAll(".reveal-fade"),
      { y: 40, opacity: 0 },
      { y: 0, opacity: 1, duration: 1.2, stagger: 0.1, ease: "power4.out" }
    )
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 2000))
    setIsSubmitting(false)
    setIsSubmitted(true)
    setFormData({ name: "", email: "", company: "", message: "" })
  }

  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-40 pb-32 px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(var(--border)_1px,transparent_1px)] bg-[size:50px_50px] opacity-[0.1] -z-10" />
        <div className="max-w-7xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/5 border border-primary/10 text-primary mb-12">
            <Sparkles size={14} className="text-primary" />
            <span className="text-[10px] font-black uppercase tracking-[0.2em]">Open Channels</span>
          </div>
          
          <div className="mb-12 flex flex-col items-center">
            <TextReveal 
              text="Let's Materialize" 
              className="text-5xl md:text-9xl font-black text-foreground mb-4 justify-center"
            />
            <TextReveal 
              text="Your Digital Legacy." 
              delay={0.2}
              className="text-5xl md:text-9xl font-black text-muted-foreground/30 italic justify-center"
            />
          </div>

          <p className="text-xl md:text-3xl text-muted-foreground leading-relaxed max-w-4xl mx-auto font-medium">
            The bridge between vision and reality is engineering. Tell us about your next masterpiece.
          </p>
        </div>
      </section>

      {/* Contact Island */}
      <section ref={containerRef} className="pb-40 px-6 lg:px-8">
        <div className="reveal-fade max-w-7xl mx-auto bg-card border border-border/50 rounded-[4rem] overflow-hidden shadow-2xl shadow-primary/5">
          <div className="grid lg:grid-cols-2">
            {/* Contact Info Sidebar */}
            <div className="bg-muted/20 p-12 sm:p-24 border-b lg:border-b-0 lg:border-r border-border/50 relative overflow-hidden">
              <div className="absolute inset-0 bg-[radial-gradient(circle,var(--border)_1px,transparent_1px)] bg-[size:32px_32px] opacity-[0.1]" />
              
              <div className="relative z-10">
                <h2 className="text-sm font-black uppercase tracking-[0.3em] text-primary mb-12 flex items-center gap-4">
                  <div className="w-12 h-[1px] bg-primary/30" />
                  Direct Access
                </h2>
                <p className="text-2xl font-bold text-foreground mb-16 leading-tight">
                  We prioritize deep collaboration and rapid engineering cycles.
                </p>

                <div className="space-y-12">
                  <div className="flex items-start gap-8 group">
                    <div className="w-16 h-16 rounded-2xl bg-background border border-border flex items-center justify-center group-hover:bg-primary group-hover:border-primary transition-all duration-700">
                      <Mail className="w-8 h-8 text-foreground group-hover:text-background transition-colors" />
                    </div>
                    <div>
                      <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground mb-2">Digital HQ</h3>
                      <p className="text-2xl font-black text-foreground group-hover:text-primary transition-colors duration-500">naimekattor@gmail.com</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-8 group">
                    <div className="w-16 h-16 rounded-2xl bg-background border border-border flex items-center justify-center group-hover:bg-primary group-hover:border-primary transition-all duration-700">
                      <Phone className="w-8 h-8 text-foreground group-hover:text-background transition-colors" />
                    </div>
                    <div>
                      <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground mb-2">Voice Comms</h3>
                      <p className="text-2xl font-black text-foreground group-hover:text-primary transition-colors duration-500">+880 1XXX-XXXXXX</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-8 group">
                    <div className="w-16 h-16 rounded-2xl bg-background border border-border flex items-center justify-center group-hover:bg-primary group-hover:border-primary transition-all duration-700">
                      <MapPin className="w-8 h-8 text-foreground group-hover:text-background transition-colors" />
                    </div>
                    <div>
                      <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground mb-2">Physical Node</h3>
                      <p className="text-2xl font-black text-foreground group-hover:text-primary transition-colors duration-500">Dhaka, Bangladesh</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Form Area */}
            <div className="p-12 sm:p-24 bg-background relative">
              {isSubmitted ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-20">
                  <div className="w-24 h-24 rounded-full bg-primary/5 flex items-center justify-center mb-10 border border-primary/20">
                    <CheckCircle className="w-12 h-12 text-primary" />
                  </div>
                  <h3 className="text-4xl font-black text-foreground mb-6 tracking-tight">Transmission Received</h3>
                  <p className="text-xl text-muted-foreground mb-12 max-w-sm font-medium">
                    Your brief has been vectorized. Our lead engineer will contact you shortly.
                  </p>
                  <Button 
                    variant="outline" 
                    onClick={() => setIsSubmitted(false)}
                    className="rounded-2xl px-12 h-16 font-black text-sm uppercase tracking-widest border-2"
                  >
                    Send Another manifesto
                  </Button>
                </div>
              ) : (
                <div className="h-full flex flex-col">
                  <h2 className="text-sm font-black uppercase tracking-[0.3em] text-primary mb-12 flex items-center gap-4">
                    <div className="w-12 h-[1px] bg-primary/30" />
                    Project Brief
                  </h2>
                  <form onSubmit={handleSubmit} className="space-y-10">
                    <div className="grid sm:grid-cols-2 gap-10">
                      <div className="space-y-4">
                        <Label htmlFor="name" className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground ml-2">Legal Identity</Label>
                        <Input
                          id="name"
                          placeholder="John Doe"
                          className="h-16 rounded-2xl border-border/50 bg-muted/20 focus:bg-background focus:ring-2 focus:ring-primary/20 transition-all text-lg font-medium px-6"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          required
                        />
                      </div>
                      <div className="space-y-4">
                        <Label htmlFor="email" className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground ml-2">Secure Email</Label>
                        <Input
                          id="email"
                          type="email"
                          placeholder="john@vision.com"
                          className="h-16 rounded-2xl border-border/50 bg-muted/20 focus:bg-background focus:ring-2 focus:ring-primary/20 transition-all text-lg font-medium px-6"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          required
                        />
                      </div>
                    </div>
                    <div className="space-y-4">
                      <Label htmlFor="company" className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground ml-2">Strategic Entity</Label>
                      <Input
                        id="company"
                        placeholder="Your Organization"
                        className="h-16 rounded-2xl border-border/50 bg-muted/20 focus:bg-background focus:ring-2 focus:ring-primary/20 transition-all text-lg font-medium px-6"
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      />
                    </div>
                    <div className="space-y-4">
                      <Label htmlFor="message" className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground ml-2">System Requirements</Label>
                      <Textarea
                        id="message"
                        placeholder="Describe your vision and the intelligence required..."
                        className="min-h-[200px] rounded-[2rem] border-border/50 bg-muted/20 focus:bg-background focus:ring-2 focus:ring-primary/20 transition-all text-lg font-medium px-6 py-6 resize-none"
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        required
                      />
                    </div>
                    <Button 
                      type="submit" 
                      className="group relative w-full h-20 rounded-2xl bg-foreground text-background font-black text-xl uppercase tracking-widest hover:opacity-90 transition-all shadow-2xl shadow-foreground/20 overflow-hidden" 
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? (
                        <div className="flex items-center gap-3">
                           <div className="w-6 h-6 border-4 border-background/30 border-t-background rounded-full animate-spin" />
                           Encrypting...
                        </div>
                      ) : (
                        <div className="relative z-10 flex items-center gap-4">
                          Initiate Sequence
                          <Send size={24} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                        </div>
                      )}
                      <div className="absolute inset-0 bg-gradient-to-r from-primary/30 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
                    </Button>
                  </form>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
