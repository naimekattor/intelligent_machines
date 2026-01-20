"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { 
  LayoutDashboard, 
  Settings, 
  FolderOpen, 
  FileText, 
  ArrowLeft, 
  Sun, 
  Moon, 
  LogOut,
  Command,
  Zap,
  Shield,
  Search
} from "lucide-react"
import { useTheme } from "@/components/theme-provider"
import { useAuth } from "@/hooks/use-auth"
import type { AdminView } from "@/app/admin/page"

interface AdminSidebarProps {
  activeView: AdminView
  setActiveView: (view: AdminView) => void
}

const navItems = [
  { id: "overview" as AdminView, label: "Neural Core", icon: LayoutDashboard },
  { id: "portfolio" as AdminView, label: "Digital Assets", icon: FolderOpen },
  { id: "content" as AdminView, label: "Manifesto", icon: FileText },
  { id: "settings" as AdminView, label: "Protocols", icon: Settings },
]

export function AdminSidebar({ activeView, setActiveView }: AdminSidebarProps) {
  const { theme, toggleTheme } = useTheme()
  const { user, logout } = useAuth()
  const router = useRouter()

  const handleLogout = () => {
    logout()
    router.push("/admin/login")
  }

  return (
    <aside className="w-80 min-h-screen bg-card/30 backdrop-blur-3xl border-r border-border/50 flex flex-col relative overflow-hidden">
      {/* Background Accents */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
      
      {/* Header */}
      <div className="p-10 border-b border-border/30">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-foreground flex items-center justify-center shadow-2xl shadow-foreground/20">
            <Command size={24} className="text-background" />
          </div>
          <div>
            <span className="font-black text-foreground text-lg tracking-tight block">Intelligence</span>
            <p className="text-[10px] text-muted-foreground font-black uppercase tracking-[0.2em]">{user?.email?.split('@')[0] || "Command Center"}</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-6 space-y-2">
        <div className="text-[10px] font-black uppercase tracking-[0.3em] text-muted-foreground/50 mb-6 ml-4">Main Navigation</div>
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveView(item.id)}
            className={`group w-full flex items-center gap-4 px-6 py-4 rounded-2xl text-sm font-bold transition-all duration-500 relative overflow-hidden ${
              activeView === item.id
                ? "bg-foreground text-background shadow-xl shadow-foreground/10"
                : "text-muted-foreground hover:bg-muted/50 hover:text-foreground"
            }`}
          >
            <item.icon size={20} className={activeView === item.id ? "text-background" : "group-hover:text-primary transition-colors"} />
            {item.label}
            {activeView === item.id && (
              <div className="absolute right-4 w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
            )}
          </button>
        ))}
      </nav>

      {/* Quick Search Mockup */}
      <div className="px-6 mb-6">
        <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-muted/30 border border-border/50 text-muted-foreground text-xs font-medium cursor-text">
          <Search size={14} />
          <span>Quick Protocol Search...</span>
        </div>
      </div>

      {/* Footer */}
      <div className="p-6 border-t border-border/30 space-y-3">
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={toggleTheme}
            className="flex flex-col items-center justify-center gap-2 p-4 rounded-2xl bg-muted/30 border border-border/50 text-muted-foreground hover:text-foreground hover:border-primary/30 transition-all duration-500"
          >
            {theme === "light" ? <Moon size={18} /> : <Sun size={18} />}
            <span className="text-[10px] font-black uppercase tracking-widest">{theme === "light" ? "Dark" : "Light"}</span>
          </button>
          <button
            onClick={handleLogout}
            className="flex flex-col items-center justify-center gap-2 p-4 rounded-2xl bg-muted/30 border border-border/50 text-destructive/70 hover:text-destructive hover:bg-destructive/5 hover:border-destructive/30 transition-all duration-500"
          >
            <LogOut size={18} />
            <span className="text-[10px] font-black uppercase tracking-widest">Exit</span>
          </button>
        </div>
        
        <Link
          href="/"
          className="w-full flex items-center justify-center gap-3 px-6 py-4 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground bg-muted/20 border border-border/50 hover:bg-foreground hover:text-background transition-all duration-700 group"
        >
          <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
          Surface Interface
        </Link>
      </div>
    </aside>
  )
}
