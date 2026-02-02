"use client"

import type React from "react"
import { useState, useEffect, useRef } from "react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Mail, MapPin, Phone, Send, CheckCircle, Sparkles } from "lucide-react"
import { toast } from "sonner"
import gsap from "gsap"

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      const response = await fetch("/api/send-email", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || "Failed to send message")
      }

      setIsSubmitted(true)
      setFormData({ name: "", email: "", subject: "", message: "" })
      toast.success("Message sent successfully!")
    } catch (error) {
      console.error("Error sending email:", error)
      toast.error("Failed to send message. Please try again.")
    } finally {
      setIsSubmitting(false)
    }
  }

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
              Open Channels
            </h2>
            <h1 className="text-2xl sm:text-4xl  font-bold text-primary mb-8 leading-tight">
              Let's Materialize Your <br />
              <span className="text-accent underline decoration-4 underline-offset-8">Digital Legacy.</span>
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed max-w-3xl mx-auto font-medium">
              The bridge between vision and reality is engineering. Tell us about your next masterpiece.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="pb-24 px-6 lg:px-8">
        <div ref={containerRef} className="container mx-auto max-w-7xl">
          <div className="grid lg:grid-cols-2 gap-20">
            {/* Info Side */}
            <div className="reveal-up">
              <h3 className="text-sm font-bold uppercase tracking-widest text-accent mb-4">Direct HQ</h3>
              <p className="text-2xl font-bold text-primary mb-12 leading-tight max-w-md">
                We prioritize deep collaboration and rapid engineering cycles.
              </p>

              <div className="space-y-8">
                <div className="flex items-start gap-6">
                  <div className="w-12 h-12 rounded-lg bg-primary/5 flex items-center justify-center text-primary shrink-0">
                    <Mail size={20} />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-1">Email Us</h4>
                    <p className="text-sm font-semibold text-primary">naimekattor@gmail.com</p>
                  </div>
                </div>
                <div className="flex items-start gap-6">
                  <div className="w-12 h-12 rounded-lg bg-primary/5 flex items-center justify-center text-primary shrink-0">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-1">Visit Us</h4>
                    <p className="text-sm font-semibold text-primary">Dhaka, Bangladesh</p>
                  </div>
                </div>
                <div className="flex items-start gap-6">
                  <div className="w-12 h-12 rounded-lg bg-primary/5 flex items-center justify-center text-primary shrink-0">
                    <Phone size={20} />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-1">Call Us</h4>
                    <p className="text-sm font-semibold text-primary">+880 1851613453</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Form Side */}
            <div className="reveal-up">
              {isSubmitted ? (
                <div className="h-full flex flex-col items-center justify-center text-center p-10 bg-secondary/30 rounded-2xl border border-border/50">
                  <div className="w-20 h-20 rounded-full bg-accent/10 flex items-center justify-center mb-6">
                    <CheckCircle size={32} className="text-accent" />
                  </div>
                  <h4 className="text-3xl font-bold text-primary mb-4">Transmission Received</h4>
                  <p className="text-muted-foreground font-medium mb-8">
                    Your brief has been vectorized. Our lead engineer will contact you within 24 hours.
                  </p>
                  <button 
                    onClick={() => setIsSubmitted(false)}
                    className="font-bold text-primary hover:text-accent transition-colors"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label htmlFor="name" className="text-sm font-bold text-primary ml-1">Name</label>
                      <input
                        type="text"
                        id="name"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-5 py-3 rounded-lg bg-background border border-border text-foreground placeholder:text-muted-foreground/40 focus:border-accent focus:ring-1 focus:ring-accent outline-none transition-all font-medium"
                        placeholder="John Doe"
                      />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="email" className="text-sm font-bold text-primary ml-1">Email</label>
                      <input
                        type="email"
                        id="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-5 py-3 rounded-lg bg-background border border-border text-foreground placeholder:text-muted-foreground/40 focus:border-accent focus:ring-1 focus:ring-accent outline-none transition-all font-medium"
                        placeholder="john@vision.com"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="subject" className="text-sm font-bold text-primary ml-1">Subject</label>
                    <input
                      type="text"
                      id="subject"
                      required
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full px-5 py-3 rounded-lg bg-background border border-border text-foreground placeholder:text-muted-foreground/40 focus:border-accent focus:ring-1 focus:ring-accent outline-none transition-all font-medium"
                      placeholder="How can we help?"
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="message" className="text-sm font-bold text-primary ml-1">Requirements</label>
                    <textarea
                      id="message"
                      required
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-5 py-4 rounded-lg bg-background border border-border text-foreground placeholder:text-muted-foreground/40 focus:border-accent focus:ring-1 focus:ring-accent outline-none transition-all font-medium resize-none"
                      placeholder="Describe your vision and the intelligence required..."
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 rounded-lg bg-primary text-white font-bold text-lg hover:bg-primary/90 transition-all shadow-lg flex items-center justify-center gap-3 disabled:opacity-70"
                  >
                    {isSubmitting ? "Sending..." : "Send Message"}
                    {!isSubmitting && <Send size={20} />}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
