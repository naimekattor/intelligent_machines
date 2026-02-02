"use client"

import Link from "next/link"
import { ArrowUpRight } from "lucide-react"

interface PortfolioCardProps {
  slug: string
  title: string
  category: string
  description: string
  image: string
  accent?: string
}

export function PortfolioCard({
  slug,
  title,
  category,
  description,
  image,
}: PortfolioCardProps) {
  return (
    <div className="group flex flex-col h-full bg-background border border-border rounded-xl overflow-hidden hover:shadow-xl transition-all duration-300">
      <Link href={`/portfolio/${slug}`} className="block relative aspect-[16/10] overflow-hidden">
        <img 
          src={image} 
          alt={title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
        />
        <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </Link>
      
      <div className="p-8 flex flex-col flex-grow">
        <div className="flex items-center gap-2 mb-4">
          <span className="text-[10px] font-bold uppercase tracking-widest text-accent bg-accent/10 px-3 py-1 rounded-full">
            {category}
          </span>
        </div>
        
        <h4 className="text-2xl font-bold text-primary mb-3">
          {title}
        </h4>
        
        <p className="text-sm text-muted-foreground font-medium mb-6 flex-grow leading-relaxed">
          {description}
        </p>
        
        <Link 
          href={`/portfolio/${slug}`}
          className="inline-flex items-center text-sm font-bold text-primary hover:text-accent transition-colors"
        >
          View Case Study
          <ArrowUpRight size={18} className="ml-2 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
        </Link>
      </div>
    </div>
  )
}
