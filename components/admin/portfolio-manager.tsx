"use client"

import { useState, useEffect, useRef } from "react"
import { Plus, Edit2, Trash2, X, Save, Command, Globe, Image as ImageIcon, Layout } from "lucide-react"
import gsap from "gsap"

interface PortfolioItem {
  id: string
  title: string
  description: string
  image: string
}

const initialItems: PortfolioItem[] = [
  {
    id: "1",
    title: "TechFlow Dashboard",
    description: "AI-powered analytics platform for enterprise clients",
    image: "/modern-dashboard-interface-with-charts-and-analyti.jpg",
  },
  {
    id: "2",
    title: "EcoStore E-commerce",
    description: "Sustainable shopping experience with smart recommendations",
    image: "/minimal-ecommerce-website-with-products-clean-whit.jpg",
  },
  {
    id: "3",
    title: "HealthAI Portal",
    description: "Intelligent healthcare booking and management system",
    image: "/healthcare-app-interface-clean-modern-medical-desi.jpg",
  },
  {
    id: "4",
    title: "FinanceHub App",
    description: "Personal finance management with AI insights",
    image: "/finance-app-dashboard-with-graphs-and-statistics-m.jpg",
  },
]

export function PortfolioManager() {
  const [items, setItems] = useState<PortfolioItem[]>(initialItems)
  const [editingItem, setEditingItem] = useState<PortfolioItem | null>(null)
  const [isAdding, setIsAdding] = useState(false)
  const [newItem, setNewItem] = useState<Omit<PortfolioItem, "id">>({
    title: "",
    description: "",
    image: "",
  })

  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = containerRef.current
    if (!el) return

    gsap.fromTo(
      el.querySelectorAll(".asset-row"),
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.8, stagger: 0.05, ease: "power3.out" }
    )
  }, [items])

  const handleDelete = (id: string) => {
    if (confirm("Initiate deletion protocol for this asset?")) {
      setItems(items.filter((item) => item.id !== id))
    }
  }

  const handleSaveEdit = () => {
    if (editingItem) {
      setItems(items.map((item) => (item.id === editingItem.id ? editingItem : item)))
      setEditingItem(null)
    }
  }

  const handleAdd = () => {
    if (newItem.title && newItem.description) {
      setItems([...items, { ...newItem, id: Date.now().toString() }])
      setNewItem({ title: "", description: "", image: "" })
      setIsAdding(false)
    }
  }

  return (
    <div ref={containerRef} className="p-10 lg:p-16 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex items-end justify-between mb-16">
        <div>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-1 bg-primary rounded-full" />
            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-primary">Asset Ledger</span>
          </div>
          <h1 className="text-4xl font-black text-foreground tracking-tight mb-2">Portfolio Node</h1>
          <p className="text-xl text-muted-foreground font-medium italic">Manage the digital manifest of Intelligent Machines.</p>
        </div>
        <button
          onClick={() => setIsAdding(true)}
          className="group inline-flex items-center gap-3 px-8 py-4 text-xs font-black uppercase tracking-[0.2em] bg-foreground text-background rounded-2xl hover:bg-primary transition-all hover:scale-105 active:scale-95 shadow-2xl shadow-foreground/10"
        >
          <Plus size={16} />
          Deploy New Asset
        </button>
      </div>

      {/* Modern Card-based List */}
      <div className="space-y-4">
        <div className="grid grid-cols-12 gap-6 px-10 py-4 text-[10px] font-black uppercase tracking-[0.3em] text-muted-foreground/50">
          <div className="col-span-2">Visualization</div>
          <div className="col-span-3">Signature</div>
          <div className="col-span-5">Parameters</div>
          <div className="col-span-2 text-right">Actions</div>
        </div>

        {items.map((item) => (
          <div 
            key={item.id} 
            className="asset-row grid grid-cols-12 gap-6 items-center p-6 bg-card/40 backdrop-blur-xl border border-border/50 rounded-[2.5rem] hover:bg-muted/30 transition-all duration-500 group"
          >
            <div className="col-span-2">
              <div className="relative w-24 h-16 rounded-2xl bg-background overflow-hidden border border-border/30 group-hover:border-primary/50 transition-colors shadow-lg">
                <img
                  src={item.image || "/placeholder.svg?height=48&width=64&query=project screenshot"}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            </div>
            
            <div className="col-span-3">
              <div className="text-lg font-black text-foreground group-hover:text-primary transition-colors">{item.title}</div>
              <div className="text-[10px] font-black text-muted-foreground/50 uppercase tracking-widest mt-1">ID: #{item.id.slice(-4)}</div>
            </div>

            <div className="col-span-5">
              <p className="text-sm text-muted-foreground font-medium italic line-clamp-1">{item.description}</p>
            </div>

            <div className="col-span-2 flex items-center justify-end gap-3">
              <button
                onClick={() => setEditingItem(item)}
                className="w-12 h-12 rounded-xl bg-background border border-border/50 flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted transition-all"
              >
                <Edit2 size={18} />
              </button>
              <button
                onClick={() => handleDelete(item.id)}
                className="w-12 h-12 rounded-xl bg-background border border-border/50 flex items-center justify-center text-muted-foreground hover:text-destructive hover:bg-destructive/5 transition-all"
              >
                <Trash2 size={18} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Cinematic Modal for Add/Edit */}
      {(isAdding || editingItem) && (
        <div className="fixed inset-0 bg-background/60 backdrop-blur-2xl flex items-center justify-center z-[100] p-6">
          <div className="bg-card/90 border border-border/50 rounded-[3.5rem] p-12 w-full max-w-2xl shadow-[0_64px_128px_-32px_rgba(0,0,0,0.5)]">
            <div className="flex items-center justify-between mb-12">
              <div>
                <span className="text-[10px] font-black uppercase tracking-[0.4em] text-primary mb-2 block">Protocol Initiation</span>
                <h2 className="text-4xl font-black text-foreground tracking-tight">
                  {isAdding ? "New Asset Vector" : "Refine parameters"}
                </h2>
              </div>
              <button
                onClick={() => { setIsAdding(false); setEditingItem(null); }}
                className="w-14 h-14 rounded-full bg-muted/50 flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
              >
                <X size={24} />
              </button>
            </div>

            <div className="space-y-8">
              <div className="space-y-4">
                <label className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.2em] ml-2">Manifest Identity</label>
                <div className="relative">
                  <Layout className="absolute left-6 top-1/2 -translate-y-1/2 text-muted-foreground/30" size={20} />
                  <input
                    type="text"
                    value={isAdding ? newItem.title : editingItem?.title}
                    onChange={(e) => isAdding ? setNewItem({ ...newItem, title: e.target.value }) : setEditingItem({ ...editingItem!, title: e.target.value })}
                    className="w-full pl-16 pr-8 py-6 rounded-2xl bg-muted/20 border border-border/50 text-foreground placeholder:text-muted-foreground/30 focus:outline-none focus:ring-4 focus:ring-primary/10 transition-all text-lg font-bold"
                    placeholder="Vector Project Alpha"
                  />
                </div>
              </div>

              <div className="space-y-4">
                <label className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.2em] ml-2">Core Description</label>
                <textarea
                  value={isAdding ? newItem.description : editingItem?.description}
                  onChange={(e) => isAdding ? setNewItem({ ...newItem, description: e.target.value }) : setEditingItem({ ...editingItem!, description: e.target.value })}
                  rows={4}
                  className="w-full px-8 py-6 rounded-[2rem] bg-muted/20 border border-border/50 text-foreground placeholder:text-muted-foreground/30 focus:outline-none focus:ring-4 focus:ring-primary/10 transition-all text-lg font-medium resize-none italic"
                  placeholder="The synthesis of intelligence and form..."
                />
              </div>

              <div className="space-y-4">
                <label className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.2em] ml-2">Visual Source</label>
                <div className="relative">
                  <ImageIcon className="absolute left-6 top-1/2 -translate-y-1/2 text-muted-foreground/30" size={20} />
                  <input
                    type="text"
                    value={isAdding ? newItem.image : editingItem?.image}
                    onChange={(e) => isAdding ? setNewItem({ ...newItem, image: e.target.value }) : setEditingItem({ ...editingItem!, image: e.target.value })}
                    className="w-full pl-16 pr-8 py-6 rounded-2xl bg-muted/20 border border-border/50 text-foreground placeholder:text-muted-foreground/30 focus:outline-none focus:ring-4 focus:ring-primary/10 transition-all text-lg font-bold"
                    placeholder="/assets/vector-alpha.jpg"
                  />
                </div>
              </div>

              <button
                onClick={isAdding ? handleAdd : handleSaveEdit}
                className="w-full flex items-center justify-center gap-4 h-24 rounded-3xl bg-foreground text-background text-xl font-black uppercase tracking-[0.3em] hover:bg-primary transition-all shadow-2xl shadow-foreground/20 group"
              >
                <Save size={24} className="group-hover:scale-125 transition-transform" />
                {isAdding ? "Authorize Deployment" : "Push Updates"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
