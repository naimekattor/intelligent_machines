"use client"

import { Sparkles, ArrowUpRight } from "lucide-react"
import Link from "next/link"
import { TextReveal } from "@/components/animations/text-reveal"
import { PortfolioCard } from "@/components/portfolio-card"

const portfolioItems = [
  {
    slug: "ecommerce-platform",
    title: "Eco-Smart Commerce",
    category: "AI E-Commerce",
    description: "Next-generation retail experience powered by predictive inventory and hyper-personalized consumer journeys.",
    image: "/minimal-ecommerce-website-with-products-clean-whit.jpg",
    color: "bg-[#0A0A0A]",
    accent: "text-emerald-500",
  },
  {
    slug: "healthcare-dashboard",
    title: "Neuro-Health Suite",
    category: "Bio-Analytics",
    description: "Decoding complex biological data into actionable patient insights using advanced neural networks.",
    image: "/healthcare-app-interface-clean-modern-medical-desi.jpg",
    color: "bg-[#0F172A]",
    accent: "text-blue-500",
  },
  {
    slug: "finance-app",
    title: "Quantum Wealth",
    category: "Fintech",
    description: "Autonomous wealth management that evolves with global market shifts in real-time.",
    image: "/finance-app-dashboard-with-graphs-and-statistics-m.jpg",
    color: "bg-[#1E1B4B]",
    accent: "text-indigo-500",
  },
]

export function PortfolioSection() {
  return (
    <section id="portfolio" className="py-40 bg-background overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-32">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/5 border border-primary/10 text-primary mb-12">
            <Sparkles size={12} className="text-primary" />
            <span className="text-[10px] font-black uppercase tracking-[0.2em]">Latest Masterpieces</span>
          </div>
          <div className="max-w-4xl">
            <TextReveal 
              text="Engineered for Impact," 
              className="text-4xl md:text-8xl font-black text-foreground mb-4"
            />
            <TextReveal 
              text="Selected Projects." 
              delay={0.2}
              className="text-4xl md:text-8xl font-black text-muted-foreground/30 italic"
            />
          </div>
        </div>

        {/* Portfolio Stack */}
        <div className="flex flex-col gap-32 sm:gap-40">
          {portfolioItems.map((item) => (
            <PortfolioCard key={item.slug} {...item} />
          ))}
        </div>

        {/* View All CTA */}
        <div className="mt-40 text-center">
          <Link 
            href="/portfolio" 
            className="group relative inline-flex items-center gap-6 text-3xl md:text-5xl font-black hover:text-primary transition-colors duration-500"
          >
            <span>Explore The Showreel</span>
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full border border-border flex items-center justify-center group-hover:border-primary group-hover:bg-primary group-hover:text-background group-hover:translate-x-4 transition-all duration-700 ease-out">
              <ArrowUpRight size={32} />
            </div>
          </Link>
        </div>
      </div>
    </section>
  )
}
