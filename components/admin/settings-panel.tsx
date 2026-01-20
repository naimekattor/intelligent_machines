"use client"

import { useState, useEffect, useRef } from "react"
import { Save, Globe, Lock, Bell, Palette, ShieldCheck, Cpu, Zap, Command, RefreshCw, Upload, Sun, Moon } from "lucide-react"
import { useTheme } from "@/components/theme-provider"
import gsap from "gsap"

export function SettingsPanel() {
  const { theme, toggleTheme } = useTheme()
  const [settings, setSettings] = useState({
    siteTitle: "Intelligent Machines",
    tagline: "AI-Powered Digital Solutions",
    logoUrl: "",
    neuralSync: true,
    maintenanceMode: false
  })

  const [isSaving, setIsSaving] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = containerRef.current
    if (!el) return

    gsap.fromTo(
      el.querySelectorAll(".settings-group"),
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
      <div className="flex items-end justify-between mb-20">
        <div>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-1 bg-primary rounded-full" />
            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-primary">Core Configuration</span>
          </div>
          <h1 className="text-4xl font-black text-foreground tracking-tight mb-2">Neural Protocols</h1>
          <p className="text-xl text-muted-foreground font-medium italic">Define the behavioral parameters of the Intelligent Machines ecosystem.</p>
        </div>
        
        <div className="hidden md:flex flex-col items-end gap-2">
           <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-[10px] font-black uppercase tracking-widest text-emerald-500">
              <ShieldCheck size={14} />
              System Integrity Verified
           </div>
           <span className="text-[10px] text-muted-foreground font-black uppercase tracking-widest">Node ID: 0x88f2-IM</span>
        </div>
      </div>

      <div className="space-y-12">
        {/* Logo & Identity */}
        <section className="settings-group space-y-10 bg-card/40 backdrop-blur-3xl border border-border/50 rounded-[3rem] p-10 lg:p-12 shadow-2xl shadow-primary/5">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 rounded-2xl bg-primary flex items-center justify-center shadow-lg shadow-primary/20">
              <Globe size={24} className="text-background" />
            </div>
            <h2 className="text-2xl font-black text-foreground tracking-tight">Identity Parameters</h2>
          </div>

          <div className="grid md:grid-cols-[200px_1fr] gap-12 items-start">
            <div className="space-y-4">
                <label className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.2em] ml-2">Neural Signature (Logo)</label>
                <div className="relative group w-48 h-48 rounded-[2rem] bg-muted/20 border border-border/50 flex items-center justify-center overflow-hidden transition-all hover:border-primary/50">
                   {settings.logoUrl ? (
                      <img src={settings.logoUrl} alt="Logo" className="w-full h-full object-cover" />
                   ) : (
                      <div className="w-20 h-20 rounded-2xl bg-foreground flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                        <Command size={32} className="text-background" />
                      </div>
                   )}
                   <label className="absolute inset-0 bg-background/80 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer text-xs font-black uppercase tracking-widest text-primary">
                      <Upload size={18} className="mr-2" />
                      Sync File
                      <input type="file" className="hidden" />
                   </label>
                </div>
            </div>

            <div className="space-y-8">
                <div className="space-y-3">
                    <label className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.2em] ml-2">Display Title</label>
                    <input
                        type="text"
                        value={settings.siteTitle}
                        onChange={(e) => setSettings({ ...settings, siteTitle: e.target.value })}
                        className="w-full px-8 py-5 rounded-2xl bg-muted/20 border border-border/50 text-foreground text-lg font-bold focus:outline-none focus:ring-4 focus:ring-primary/10 transition-all"
                    />
                </div>
                <div className="space-y-3">
                    <label className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.2em] ml-2">Neural Tagline</label>
                    <input
                        type="text"
                        value={settings.tagline}
                        onChange={(e) => setSettings({ ...settings, tagline: e.target.value })}
                        className="w-full px-8 py-5 rounded-2xl bg-muted/20 border border-border/50 text-foreground text-base font-medium italic focus:outline-none focus:ring-4 focus:ring-primary/10 transition-all"
                    />
                </div>
            </div>
          </div>
        </section>

        {/* Atmosphere Control */}
        <section className="settings-group space-y-8 bg-card/40 backdrop-blur-3xl border border-border/50 rounded-[3rem] p-10 lg:p-12 shadow-2xl shadow-primary/5">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 rounded-2xl bg-foreground flex items-center justify-center shadow-lg shadow-foreground/20">
              <Palette size={24} className="text-background" />
            </div>
            <h2 className="text-2xl font-black text-foreground tracking-tight">Atmosphere Protocol</h2>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <button
               onClick={() => theme === "dark" && toggleTheme()}
               className={`group flex items-center justify-between p-8 rounded-[2rem] border transition-all duration-500 ${
                 theme === "light" 
                   ? "bg-foreground text-background border-foreground shadow-2xl shadow-foreground/10" 
                   : "bg-muted/10 text-muted-foreground border-border/50 hover:border-primary/50"
               }`}
            >
               <div className="flex items-center gap-4">
                  <Sun size={20} className={theme === "light" ? "text-primary" : ""} />
                  <span className="text-sm font-black uppercase tracking-widest">Solar Mode</span>
               </div>
               {theme === "light" && <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />}
            </button>
            <button
               onClick={() => theme === "light" && toggleTheme()}
               className={`group flex items-center justify-between p-8 rounded-[2rem] border transition-all duration-500 ${
                 theme === "dark" 
                   ? "bg-foreground text-background border-foreground shadow-2xl shadow-foreground/10" 
                   : "bg-muted/10 text-muted-foreground border-border/50 hover:border-primary/50"
               }`}
            >
               <div className="flex items-center gap-4">
                  <Moon size={20} className={theme === "dark" ? "text-primary" : ""} />
                  <span className="text-sm font-black uppercase tracking-widest">Lunar Mode</span>
               </div>
               {theme === "dark" && <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />}
            </button>
          </div>
        </section>

        {/* Security & Control */}
        <section className="settings-group space-y-8 bg-card/40 backdrop-blur-3xl border border-border/50 rounded-[3rem] p-10 lg:p-12 shadow-2xl shadow-primary/5">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 rounded-2xl bg-foreground flex items-center justify-center shadow-lg shadow-foreground/20">
              <Cpu size={24} className="text-background" />
            </div>
            <h2 className="text-2xl font-black text-foreground tracking-tight">Ecosystem Control</h2>
          </div>

          <div className="flex items-center justify-between p-8 rounded-2xl bg-muted/20 border border-border/30 hover:border-primary/30 transition-colors group">
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-xl bg-background border border-border/50 flex items-center justify-center text-primary">
                  <RefreshCw size={18} className={settings.neuralSync ? "animate-spin" : ""} style={{ animationDuration: '3s' }} />
                </div>
                <div>
                  <div className="text-base font-black text-foreground">Neural synchronization</div>
                  <div className="text-xs text-muted-foreground font-medium italic">Active vector alignment across all nodes</div>
                </div>
              </div>
              <button
                onClick={() => setSettings({ ...settings, neuralSync: !settings.neuralSync })}
                className={`w-14 h-8 rounded-full transition-all relative ${settings.neuralSync ? "bg-primary" : "bg-muted-foreground/30"}`}
              >
                <div className={`absolute top-1 w-6 h-6 rounded-full bg-background transition-all ${settings.neuralSync ? "left-7" : "left-1 shadow-sm"}`} />
              </button>
            </div>
        </section>

        {/* Final Actions */}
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
