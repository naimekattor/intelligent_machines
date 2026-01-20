"use client"

import { useEffect, useRef } from "react"
import { FolderOpen, Eye, Activity, TrendingUp, Sparkles, Zap, Shield, Cpu } from "lucide-react"
import gsap from "gsap"

const stats = [
  {
    label: "Neural Assets",
    value: "24",
    change: "+3 synchronized",
    icon: FolderOpen,
    color: "primary"
  },
  {
    label: "Digital Impressions",
    value: "1,248",
    change: "+12% velocity",
    icon: Eye,
    color: "emerald-500"
  },
  {
    label: "Active Nodes",
    value: "89",
    change: "Live transmission",
    icon: Activity,
    color: "blue-500"
  },
  {
    label: "Vector Throughput",
    value: "8,432",
    change: "+18% efficiency",
    icon: TrendingUp,
    color: "purple-500"
  },
]

const recentActivity = [
  { action: "Ecosystem Deployment", item: "TechFlow Dashboard", time: "2h ago", icon: Zap },
  { action: "Core Parameters Tuned", item: "System Tagline Evolution", time: "5h ago", icon: Settings },
  { action: "Asset Refined", item: "EcoStore E-commerce", time: "1d ago", icon: Cpu },
  { action: "Visual Identity Shift", item: "Atmospheric Mode Synchronization", time: "2d ago", icon: Shield },
  { action: "Signature Uploaded", item: "Next-Gen Brand Vector", time: "3d ago", icon: Sparkles },
]

import { Settings } from "lucide-react"

export function DashboardOverview() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = containerRef.current
    if (!el) return

    const tl = gsap.timeline()

    tl.fromTo(
      el.querySelectorAll(".stat-card"),
      { y: 30, opacity: 0, scale: 0.95 },
      { y: 0, opacity: 1, scale: 1, duration: 1, stagger: 0.1, ease: "power4.out" }
    ).fromTo(
      el.querySelectorAll(".activity-item"),
      { x: -20, opacity: 0 },
      { x: 0, opacity: 1, duration: 0.8, stagger: 0.05, ease: "power3.out" },
      "-=0.5"
    )
  }, [])

  return (
    <div ref={containerRef} className="p-10 lg:p-16 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-16">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-1 object-fill bg-primary rounded-full" />
          <span className="text-[10px] font-black uppercase tracking-[0.3em] text-primary">System Command</span>
        </div>
        <h1 className="text-4xl font-black text-foreground tracking-tight mb-2">Neural Overview</h1>
        <p className="text-xl text-muted-foreground font-medium italic">Welcome back, Commander. The ecosystem is performing at peak efficiency.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
        {stats.map((stat) => (
          <div 
            key={stat.label} 
            className="stat-card group relative p-8 rounded-[2.5rem] bg-muted/20 border border-border/50 hover:border-primary/30 transition-all duration-700 hover:shadow-2xl hover:shadow-primary/5 overflow-hidden"
          >
            <div className="relative z-10">
              <div className="flex items-center justify-between mb-8">
                <div className="w-14 h-14 rounded-2xl bg-background border border-border flex items-center justify-center group-hover:bg-primary group-hover:scale-110 transition-all duration-700 shadow-sm">
                  <stat.icon size={24} className="text-foreground group-hover:text-background transition-colors" />
                </div>
              </div>
              <div className="text-3xl font-black text-foreground mb-1 tracking-tight">{stat.value}</div>
              <div className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-3">{stat.label}</div>
              <div className="text-xs font-bold text-primary italic">{stat.change}</div>
            </div>
            
            {/* Background Glow */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 blur-[60px] translate-x-1/2 -translate-y-1/2 group-hover:bg-primary/10 transition-colors" />
          </div>
        ))}
      </div>

      {/* Recent Activity */}
      <div className="activity-container rounded-[3rem] bg-card/50 backdrop-blur-xl border border-border/50 overflow-hidden shadow-2xl shadow-primary/5">
        <div className="p-10 border-b border-border/50 flex items-center justify-between">
          <h2 className="text-xl font-black text-foreground tracking-tight flex items-center gap-4">
            <Activity className="w-6 h-6 text-primary" />
            Live Event Stream
          </h2>
          <div className="px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-[10px] font-black uppercase tracking-widest text-primary animate-pulse">
            Real-time Synchronized
          </div>
        </div>
        <div className="divide-y divide-border/30">
          {recentActivity.map((activity, index) => (
            <div key={index} className="activity-item p-8 flex items-center justify-between hover:bg-muted/30 transition-colors duration-500 group">
              <div className="flex items-center gap-6">
                <div className="w-12 h-12 rounded-xl bg-background border border-border flex items-center justify-center group-hover:bg-primary group-hover:border-primary transition-all duration-500">
                  <activity.icon size={18} className="text-muted-foreground group-hover:text-background transition-colors" />
                </div>
                <div>
                  <div className="text-base font-bold text-foreground group-hover:text-primary transition-colors">{activity.action}</div>
                  <div className="text-sm text-muted-foreground font-medium italic">{activity.item}</div>
                </div>
              </div>
              <div className="text-xs font-black uppercase tracking-widest text-muted-foreground/50">{activity.time}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
