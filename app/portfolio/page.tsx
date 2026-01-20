"use client"

import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { portfolioItems } from "@/lib/portfolio-data"
import Link from "next/link"
import { ArrowUpRight, Sparkles } from "lucide-react"
import { TextReveal } from "@/components/animations/text-reveal"
import { PortfolioCard } from "@/components/portfolio-card"

export default function PortfolioPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-40 pb-32 px-6 lg:px-8 relative overflow-hidden">
        {/* Decorative Grid */}
        <div className="absolute inset-0 bg-[radial-gradient(var(--border)_1px,transparent_1px)] bg-[size:50px_50px] opacity-[0.1] -z-10" />
        
        <div className="max-w-5xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/5 border border-primary/10 text-primary mb-12">
            <Sparkles size={14} className="text-primary" />
            <span className="text-[10px] font-black uppercase tracking-[0.2em]">The Digital Showreel</span>
          </div>
          
          <div className="mb-12 flex flex-col items-center">
            <TextReveal 
              text="Our Legacy in Code," 
              className="text-5xl md:text-9xl font-black text-foreground mb-4 justify-center"
            />
            <TextReveal 
              text="Selected Masterpieces." 
              delay={0.2}
              className="text-5xl md:text-9xl font-black text-muted-foreground/30 italic justify-center"
            />
          </div>

          <p className="text-xl md:text-3xl text-muted-foreground leading-relaxed max-w-3xl mx-auto font-medium">
            Explore our collection of AI-driven experiences, where engineered precision meets world-class design.
          </p>
        </div>
      </section>

      {/* Portfolio Stack */}
      <section className="pb-40 px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col gap-40">
          {portfolioItems.map((item, index) => {
             // Assign some unique colors based on index
             const colors = [
               "bg-[#0A0A0A]",
               "bg-[#0F172A]",
               "bg-[#1E1B4B]",
               "bg-[#171717]",
               "bg-[#0C0A09]",
               "bg-[#042F2E]"
             ]
             const color = colors[index % colors.length]

             return (
               <PortfolioCard 
                 key={item.slug} 
                 {...item} 
                 color={color}
               />
            )
          })}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-40 px-6 lg:px-8 border-t border-border bg-muted/20 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle,var(--primary)_0%,transparent_100%)] opacity-[0.03] -z-10" />
        
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-5xl md:text-8xl font-black text-foreground mb-12 leading-[1.1] tracking-tight">
            Ready to <span className="text-muted-foreground/30 italic">Materialize</span>?
          </h2>
          <p className="text-xl md:text-2xl text-muted-foreground mb-16 font-medium max-w-2xl mx-auto leading-relaxed">
            Let's create something extraordinary that reshapes your industry and defines your future.
          </p>
          <Link
            href="/contact"
            className="group relative inline-flex items-center gap-6 px-16 py-8 text-2xl font-black bg-foreground text-background rounded-2xl hover:bg-foreground/90 transition-all active:scale-[0.98] shadow-2xl shadow-foreground/20 overflow-hidden"
          >
            <span className="relative z-10">Launch Project</span>
            <ArrowUpRight size={32} className="relative z-10 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            <div className="absolute inset-0 bg-gradient-to-r from-primary/30 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  )
}
