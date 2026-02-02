"use client"

import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { portfolioItems } from "@/lib/portfolio-data"
import Link from "next/link"
import Image from "next/image"
import { Briefcase, ArrowRight, Check, ArrowUpRight, ExternalLink } from "lucide-react"
import { useEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

// PortfolioCard Component
interface PortfolioCardProps {
  title: string
  description: string
  image: string
  tags: string[]
  slug: string
  liveUrl?: string
  index?: number
}

function PortfolioCard({
  title,
  description,
  image,
  tags,
  slug,
  liveUrl,
  index = 0,
}: PortfolioCardProps) {
  const isEven = index % 2 === 0

  return (
    <article className="group">
      <div className={`grid lg:grid-cols-2 gap-8 lg:gap-12 items-center ${!isEven ? 'lg:grid-flow-dense' : ''}`}>
        {/* Image Section */}
        <div className={`relative ${!isEven ? 'lg:col-start-2' : ''}`}>
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-secondary border border-border shadow-lg group-hover:shadow-xl transition-shadow duration-300">
            {/* Standard container with consistent aspect ratio */}
            <div className="absolute inset-0">
              <Image
                src={image}
                alt={title}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 600px"
              />
            </div>
            
            {/* Overlay on hover */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-black/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            
            {/* Live preview button */}
            {liveUrl && (
              <a
                href={liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="absolute top-4 right-4 flex items-center gap-2 px-4 py-2 bg-white/90 backdrop-blur-sm text-foreground rounded-lg text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:bg-white shadow-lg"
              >
                <ExternalLink className="w-4 h-4" />
                Live Preview
              </a>
            )}
          </div>
        </div>

        {/* Content Section */}
        <div className={`space-y-6 ${!isEven ? 'lg:col-start-1 lg:row-start-1' : ''}`}>
          {/* Project number */}
          <div className="text-sm font-mono text-muted-foreground">
            Project {String(index + 1).padStart(2, '0')}
          </div>

          {/* Title */}
          <div>
            <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
              {title}
            </h3>
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
              {description}
            </p>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-2">
            {tags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1.5 text-xs font-medium bg-secondary text-foreground rounded-full border border-border"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              href={`/portfolio/${slug}`}
              className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors group/btn shadow-sm"
            >
              View Case Study
              <ArrowUpRight className="w-4 h-4 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
            </Link>
            
            {liveUrl && (
              <a
                href={liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-secondary text-foreground rounded-lg font-semibold hover:bg-secondary/80 transition-colors border border-border"
              >
                <ExternalLink className="w-4 h-4" />
                Visit Site
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  )
}

// Main Portfolio Page Component
export default function PortfolioPage() {
  const containerRef = useRef<HTMLDivElement>(null)
  const heroRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    // Stagger animation for portfolio items
    gsap.fromTo(
      container.querySelectorAll(".reveal-up"),
      { y: 50, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.15,
        ease: "power2.out",
        scrollTrigger: {
          trigger: container,
          start: "top 75%",
        },
      }
    )
  }, [])

  useEffect(() => {
    const hero = heroRef.current
    if (!hero) return

    // Hero content animation
    gsap.fromTo(
      hero.querySelectorAll(".hero-animate"),
      { y: 30, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.1,
        ease: "power2.out",
        delay: 0.2,
      }
    )
  }, [])

  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navbar />

      {/* Hero Section */}
      <section 
        ref={heroRef}
        className="pt-32 md:pt-40 pb-20 md:pb-28 px-6 lg:px-8 relative overflow-hidden"
      >
        {/* Subtle grid background */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#8882_1px,transparent_1px),linear-gradient(to_bottom,#8882_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] -z-10" />
        
        <div className="container mx-auto max-w-6xl">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            {/* Badge */}
            <div className="hero-animate inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/5 border border-primary/10 text-sm font-medium text-primary">
              <Briefcase className="w-4 h-4" />
              Our Portfolio
            </div>

            {/* Main Heading */}
            <h1 className="hero-animate text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight tracking-tight">
              Proven Excellence in
              <span className="block text-primary mt-2">Digital Innovation</span>
            </h1>

            {/* Subheading */}
            <p className="hero-animate text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto">
              Discover how we've helped leading companies transform their vision into powerful digital solutions that drive real business results.
            </p>

            {/* Stats */}
            <div className="hero-animate flex flex-wrap items-center justify-center gap-8 md:gap-12 pt-6">
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-primary">30+</div>
                <div className="text-sm text-muted-foreground mt-1">Projects Delivered</div>
              </div>
              <div className="h-12 w-px bg-border hidden sm:block" />
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-primary">98%</div>
                <div className="text-sm text-muted-foreground mt-1">Client Satisfaction</div>
              </div>
              <div className="h-12 w-px bg-border hidden sm:block" />
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-primary">5+ Years</div>
                <div className="text-sm text-muted-foreground mt-1">Industry Experience</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio Grid */}
      <section ref={containerRef} className="py-16 md:py-20 px-6 lg:px-8 bg-secondary/30">
        <div className="container mx-auto max-w-6xl">
          <div className="flex flex-col gap-16 md:gap-20">
            {portfolioItems.map((item, index) => (
              <div key={item.slug} className="reveal-up">
                <PortfolioCard {...item} index={index} tags={item.technologies} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Indicators */}
      <section className="py-16 md:py-20 px-6 lg:px-8 border-y border-border">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
              Why Companies Trust Us
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              We deliver excellence through proven methodologies and unwavering commitment to quality
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center space-y-3">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
                <Check className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-foreground">Quality Assurance</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Rigorous testing and quality control ensure every project exceeds industry standards
              </p>
            </div>

            <div className="text-center space-y-3">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
                <Check className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-foreground">On-Time Delivery</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                We respect deadlines and deliver projects on schedule without compromising quality
              </p>
            </div>

            <div className="text-center space-y-3">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
                <Check className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-foreground">Ongoing Support</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Long-term partnership with dedicated support to ensure continued success
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-28 px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent -z-10" />
        
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6 leading-tight">
            Ready to Start Your Project?
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed">
            Let's discuss how we can bring your vision to life with a solution tailored to your business needs.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 text-base font-semibold bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors shadow-lg hover:shadow-xl w-full sm:w-auto group"
            >
              Start Your Project
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            
            {/* <Link
              href="/services"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 text-base font-semibold bg-secondary text-foreground rounded-lg hover:bg-secondary/80 transition-colors border border-border w-full sm:w-auto"
            >
              View Our Services
            </Link> */}
          </div>

          <p className="text-sm text-muted-foreground mt-8">
            Free consultation • No obligation • Response within 24 hours
          </p>
        </div>
      </section>

      <Footer />
    </main>
  )
}