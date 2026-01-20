"use client"

import { useState, useEffect, useRef } from "react"
import { Save, FileText, Sparkles, Command, RefreshCw, Feather } from "lucide-react"
import gsap from "gsap"

export function ContentEditor() {
  const [content, setContent] = useState({
    mission:
      "To empower businesses through intelligent, AI-driven website automation that streamlines operations and enhances customer engagement.",
    vision:
      "To become the global leader in AI-created digital experiences, setting new standards for innovation and excellence in web technology.",
  })
  const [isSaving, setIsSaving] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = containerRef.current
    if (!el) return

    gsap.fromTo(
      el.querySelectorAll(".editor-section"),
      { opacity: 0, scale: 0.98, y: 30 },
      { opacity: 1, scale: 1, y: 0, duration: 1, stagger: 0.1, ease: "power4.out" }
    )
  }, [])

  const handleSave = () => {
    setIsSaving(true)
    setTimeout(() => {
      setIsSaving(false)
    }, 2000)
  }

  return (
    <div ref={containerRef} className="p-10 lg:p-16 max-w-5xl mx-auto">
      {/* Header */}
      <div className="mb-20">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-1 bg-primary rounded-full" />
          <span className="text-[10px] font-black uppercase tracking-[0.3em] text-primary">Manifesto Refinement</span>
        </div>
        <h1 className="text-4xl font-black text-foreground tracking-tight mb-2">Neural Manifesto</h1>
        <p className="text-xl text-muted-foreground font-medium italic">Shape the ideological core of the Intelligent Machines narrative.</p>
      </div>

      <div className="space-y-12">
        {/* Mission Section */}
        <section className="editor-section space-y-8 bg-card/40 backdrop-blur-3xl border border-border/50 rounded-[3rem] p-10 lg:p-12 shadow-2xl shadow-primary/5">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 rounded-2xl bg-foreground flex items-center justify-center shadow-lg shadow-foreground/20">
              <Sparkles size={24} className="text-background" />
            </div>
            <h2 className="text-2xl font-black text-foreground tracking-tight">The Mission Protocol</h2>
          </div>

          <div className="relative">
            <textarea
              value={content.mission}
              onChange={(e) => setContent({ ...content, mission: e.target.value })}
              rows={5}
              className="w-full px-10 py-8 rounded-[2rem] bg-muted/20 border border-border/50 text-foreground text-xl font-medium italic leading-relaxed focus:outline-none focus:ring-4 focus:ring-primary/10 transition-all resize-none"
              placeholder="Define the purpose..."
            />
            <div className="absolute top-4 right-4 animate-pulse">
               <div className="w-2 h-2 rounded-full bg-primary" />
            </div>
          </div>
        </section>

        {/* Vision Section */}
        <section className="editor-section space-y-8 bg-card/40 backdrop-blur-3xl border border-border/50 rounded-[3rem] p-10 lg:p-12 shadow-2xl shadow-primary/5">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 rounded-2xl bg-primary flex items-center justify-center shadow-lg shadow-primary/20">
              <Feather size={24} className="text-background" />
            </div>
            <h2 className="text-2xl font-black text-foreground tracking-tight">The Vision Projection</h2>
          </div>

          <div className="relative">
            <textarea
              value={content.vision}
              onChange={(e) => setContent({ ...content, vision: e.target.value })}
              rows={5}
              className="w-full px-10 py-8 rounded-[2rem] bg-muted/20 border border-border/50 text-foreground text-xl font-medium italic leading-relaxed focus:outline-none focus:ring-4 focus:ring-primary/10 transition-all resize-none"
              placeholder="Project the future..."
            />
             <div className="absolute top-4 right-4 animate-pulse" style={{ animationDelay: '1s' }}>
               <div className="w-2 h-2 rounded-full bg-primary" />
            </div>
          </div>
        </section>

        {/* Save Button */}
        <div className="flex justify-end pt-12">
          <button
            onClick={handleSave}
            disabled={isSaving}
            className="group relative flex items-center gap-4 px-12 py-6 overflow-hidden rounded-[2.5rem] bg-foreground text-background text-sm font-black uppercase tracking-[0.4em] transition-all hover:bg-primary hover:scale-[1.02] active:scale-95 shadow-2xl shadow-foreground/20 disabled:opacity-50"
          >
            {isSaving ? (
               <RefreshCw size={20} className="animate-spin" />
            ) : (
               <Save size={20} className="group-hover:rotate-12 transition-transform" />
            )}
            <span className="relative z-10">{isSaving ? "Authorizing..." : "Authorize sync"}</span>
            <div className="absolute inset-x-0 bottom-0 h-1 bg-primary/30" />
          </button>
        </div>
      </div>
    </div>
  )
}
