"use client"

import { ArrowRight, ExternalLink } from "lucide-react"
import Link from "next/link"
import { PortfolioCard } from "@/components/portfolio-card"

const portfolioItems = [
  {
  slug: "fullstack-blog",
  title: "Full Stack Blog",
  category: "Blog Site",
  description: "A full-stack blog platform built with Next.js and Supabase, featuring authentication, dynamic content management, and a fast, responsive user experience.",
  image: "/portfolio/blog.png",
  color: "bg-[#18494d]",
  accent: "text-accent",
}
,
  {
    slug: "healthcare-dashboard",
    title: "Neuro-Health Suite",
    category: "Bio-Analytics",
    description: "Decoding complex biological data into actionable patient insights.",
    image: "/healthcare-app-interface-clean-modern-medical-desi.jpg",
    color: "bg-[#18494d]",
    accent: "text-accent",
  },
  {
    slug: "finance-app",
    title: "Quantum Wealth",
    category: "Fintech",
    description: "Autonomous wealth management that evolves with global market shifts.",
    image: "/finance-app-dashboard-with-graphs-and-statistics-m.jpg",
    color: "bg-[#18494d]",
    accent: "text-accent",
  },
]

export function PortfolioSection() {
  return (
    <section id="portfolio" className="py-24 bg-background">
      <div className="container mx-auto px-6 max-w-7xl">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div className="max-w-2xl">
            <h2 className="text-sm font-bold uppercase tracking-widest text-accent mb-4">Case Studies</h2>
            <h3 className="text-2xl sm:text-4xl font-bold text-primary mb-6">
              Engineering <span className="text-accent underline decoration-4 underline-offset-8">Real-World</span> Impact.
            </h3>
            <p className="text-lg text-muted-foreground font-medium">
              Explore how we've helped businesses across various industries scale their operations with intelligent software solutions.
            </p>
          </div>
          <Link 
            href="/portfolio" 
            className="inline-flex items-center text-sm font-bold text-primary hover:text-accent transition-colors pb-2 border-b-2 border-primary/10 hover:border-accent"
          >
            View All Projects
            <ArrowRight size={18} className="ml-2" />
          </Link>
        </div>

        {/* Portfolio Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {portfolioItems.map((item) => (
            <PortfolioCard key={item.slug} {...item} />
          ))}
        </div>

        {/* Global CTA Placeholder */}
        <div className="mt-20 p-12 rounded-2xl bg-secondary/50 border border-border text-center">
            <h4 className="text-3xl font-bold text-primary mb-4">Have a project in mind?</h4>
            <p className="text-lg text-muted-foreground mb-8 max-w-xl mx-auto">
                Connect with our team to discuss your requirements and get a free project roadmap.
            </p>
            <Link 
                href="/contact" 
                className="inline-flex items-center px-8 py-4 bg-primary text-white rounded-md font-bold hover:bg-primary/90 transition-all shadow-md active:scale-95"
            >
                Book A Free Consultation
                <ExternalLink size={18} className="ml-2" />
            </Link>
        </div>
      </div>
    </section>
  )
}
