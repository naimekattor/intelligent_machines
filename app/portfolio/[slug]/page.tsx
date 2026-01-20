"use client"

import { useEffect, useRef, use } from "react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { getPortfolioItem, portfolioItems } from "@/lib/portfolio-data"
import { notFound } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, ArrowRight, Calendar, Building, ArrowUpRight, Sparkles } from "lucide-react"
import gsap from "gsap"
import { TextReveal } from "@/components/animations/text-reveal"

export default function PortfolioDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const resolvedParams = use(params)
  const slug = resolvedParams.slug
  const item = getPortfolioItem(slug)

  const containerRef = useRef<HTMLDivElement>(null)
  const imageRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!item) return

    const container = containerRef.current
    const image = imageRef.current
    if (!container || !image) return

    const tl = gsap.timeline({ defaults: { ease: "power4.out" } })

    tl.fromTo(
      image,
      { 
        y: 100, 
        opacity: 0, 
        scale: 1.2,
        clipPath: "inset(20% 10% 20% 10% round 3rem)"
      },
      { 
        y: 0, 
        opacity: 1, 
        scale: 1, 
        clipPath: "inset(0% 0% 0% 0% round 3rem)",
        duration: 2 
      }
    )
    .fromTo(
      container.querySelectorAll(".reveal-fade"),
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 1.2, stagger: 0.1 },
      "-=1.5"
    )

    // Parallax on image
    gsap.to(image.querySelector("img"), {
      yPercent: 20,
      ease: "none",
      scrollTrigger: {
        trigger: image,
        start: "top top",
        end: "bottom top",
        scrub: true,
      }
    })
  }, [item])

  if (!item) {
    notFound()
  }

  const currentIndex = portfolioItems.findIndex((p) => p.slug === slug)
  const prevItem = currentIndex > 0 ? portfolioItems[currentIndex - 1] : null
  const nextItem = currentIndex < portfolioItems.length - 1 ? portfolioItems[currentIndex + 1] : null

  return (
    <main ref={containerRef} className="min-h-screen bg-background text-foreground">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-40 pb-20 px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <Link
            href="/portfolio"
            className="reveal-fade inline-flex items-center gap-3 text-xs font-black uppercase tracking-[0.2em] text-muted-foreground hover:text-primary transition-all mb-12 group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            Back to Showreel
          </Link>

          <div className="grid lg:grid-cols-2 gap-20 items-end mb-20">
            <div>
              <div className="reveal-fade inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/5 border border-primary/10 text-primary text-[10px] font-black uppercase tracking-[0.2em] mb-8">
                <Sparkles size={12} />
                <span>{item.category}</span>
              </div>
              <TextReveal 
                text={item.title}
                manual
                className="text-5xl md:text-8xl font-black tracking-tight mb-8 leading-[1.05]"
              />
              <p className="reveal-fade text-xl text-muted-foreground leading-relaxed font-medium max-w-xl">
                {item.fullDescription}
              </p>
            </div>
            
            <div className="reveal-fade grid grid-cols-2 gap-10 border-l border-border pl-10 pb-4">
              <div className="space-y-2">
                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground flex items-center gap-2">
                  <Calendar className="w-3 h-3 text-primary" /> Timeline
                </p>
                <p className="text-xl font-bold">{item.year}</p>
              </div>
              <div className="space-y-2">
                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground flex items-center gap-2">
                  <Building className="w-3 h-3 text-primary" /> Strategic Partner
                </p>
                <p className="text-xl font-bold">{item.client}</p>
              </div>
            </div>
          </div>

          <div ref={imageRef} className="relative aspect-[16/8] bg-muted rounded-[3rem] overflow-hidden shadow-2xl will-change-transform">
            <Image 
              src={item.image || "/placeholder.svg"} 
              alt={item.title} 
              fill 
              className="object-cover scale-110" 
              priority 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
          </div>
        </div>
      </section>

      {/* Content Sections */}
      <section className="py-40 px-6 lg:px-8 border-t border-border/50">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-24">
            {/* Features */}
            <div className="reveal-fade">
              <h2 className="text-sm font-black uppercase tracking-[0.3em] text-primary mb-12 flex items-center gap-4">
                <div className="w-12 h-[1px] bg-primary/30" />
                Key Innovations
              </h2>
              <ul className="space-y-10">
                {item.features.map((feature, i) => (
                  <li key={feature} className="group flex items-start gap-8">
                    <span className="text-xs font-black text-primary/40 mt-1">0{i + 1}</span>
                    <span className="text-2xl font-bold text-foreground/80 group-hover:text-foreground transition-colors leading-snug">
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Tech Stack */}
            <div className="reveal-fade">
              <h2 className="text-sm font-black uppercase tracking-[0.3em] text-primary mb-12 flex items-center gap-4">
                <div className="w-12 h-[1px] bg-primary/30" />
                Technical Core
              </h2>
              <div className="grid grid-cols-2 gap-4">
                {item.technologies.map((tech) => (
                  <div
                    key={tech}
                    className="p-8 bg-muted/20 border border-border/50 rounded-3xl text-lg font-bold flex items-center justify-between group hover:bg-primary hover:text-background hover:border-primary transition-all duration-500"
                  >
                    {tech}
                    <div className="w-2 h-2 rounded-full bg-primary group-hover:bg-background transition-colors" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Meta Navigation */}
      <section className="py-20 px-6 lg:px-8 border-y border-border/50 bg-muted/5">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-16">
          {prevItem ? (
            <Link
              href={`/portfolio/${prevItem.slug}`}
              className="group flex flex-col gap-6 text-left"
            >
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground group-hover:text-primary transition-colors">Previous Masterpiece</span>
              <div className="flex items-center gap-6">
                <div className="w-16 h-16 rounded-full border border-border flex items-center justify-center group-hover:bg-foreground group-hover:border-foreground transition-all duration-700">
                  <ArrowLeft size={24} className="text-foreground group-hover:text-background transition-colors" />
                </div>
                <span className="text-3xl md:text-5xl font-black tracking-tight">{prevItem.title}</span>
              </div>
            </Link>
          ) : <div />}

          {nextItem ? (
            <Link
              href={`/portfolio/${nextItem.slug}`}
              className="group flex flex-col gap-6 text-right items-end"
            >
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground group-hover:text-primary transition-colors">Next Masterpiece</span>
              <div className="flex items-center gap-6">
                <span className="text-3xl md:text-5xl font-black tracking-tight">{nextItem.title}</span>
                <div className="w-16 h-16 rounded-full border border-border flex items-center justify-center group-hover:bg-foreground group-hover:border-foreground transition-all duration-700">
                  <ArrowRight size={24} className="text-foreground group-hover:text-background transition-colors" />
                </div>
              </div>
            </Link>
          ) : <div />}
        </div>
      </section>

      {/* Final Action */}
      <section className="py-40 px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle,var(--primary)_0%,transparent_100%)] opacity-[0.05] -z-10" />
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-5xl md:text-8xl font-black mb-12 leading-[1.1] tracking-tight">
            Inspired by <span className="text-muted-foreground/30 italic">Innovation</span>?
          </h2>
          <p className="text-xl md:text-2xl text-muted-foreground mb-16 font-medium max-w-2xl mx-auto leading-relaxed">
            Let's discuss how we can engineer your vision into a digital legacy.
          </p>
          <Link
            href="/contact"
            className="group relative inline-flex items-center gap-6 px-16 py-8 text-2xl font-black bg-foreground text-background rounded-2xl hover:bg-foreground/90 transition-all active:scale-[0.98] shadow-2xl shadow-foreground/20 overflow-hidden"
          >
            <span className="relative z-10">Start Conversation</span>
            <ArrowUpRight size={32} className="relative z-10 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            <div className="absolute inset-0 bg-gradient-to-r from-primary/30 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  )
}
