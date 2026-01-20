"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, X, Command, ArrowRight } from "lucide-react"
import { ThemeToggle } from "./theme-toggle"
import { cn } from "@/lib/utils"

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const navLinks = [
    { href: "/about", label: "Origins" },
    { href: "/solutions", label: "Arsenal" },
    { href: "/portfolio", label: "Archive" },
    { href: "/contact", label: "Connect" },
  ]

  return (
    <nav 
      className={cn(
        "fixed left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-7xl transition-all duration-700 ease-out-expo",
        scrolled ? "top-6" : "top-10"
      )}
    >
      <div 
        className={cn(
          "relative overflow-hidden transition-all duration-700 rounded-[2.5rem] border border-border/20 backdrop-blur-3xl px-6 sm:px-10 py-4",
          scrolled 
            ? "bg-background/80 shadow-[0_32px_64px_-16px_rgba(0,0,0,0.1),0_16px_32px_-8px_rgba(0,0,0,0.1)] border-border/40 py-3" 
            : "bg-background/40 shadow-none border-border/10 py-5"
        )}
      >
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-4 group">
            <div className="w-12 h-12 rounded-2xl bg-foreground flex items-center justify-center group-hover:rotate-[360deg] transition-all duration-1000 shadow-2xl shadow-foreground/20">
              <Command size={24} className="text-background" />
            </div>
            <div className="hidden sm:block">
              <span className="font-black tracking-tight text-foreground block text-lg">Intelligent Machines</span>
              <span className="text-[8px] font-black uppercase tracking-[0.4em] text-primary/70 block -mt-1">Neural Core v2.0</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-12">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "relative text-[10px] font-black uppercase tracking-[0.2em] transition-all duration-500 hover:text-primary group",
                  pathname === link.href
                    ? "text-primary"
                    : "text-muted-foreground/70",
                )}
              >
                <span className="relative z-10">{link.label}</span>
                <span className={cn(
                  "absolute -bottom-2 left-0 h-[2px] bg-primary transition-all duration-500",
                  pathname === link.href ? "w-full" : "w-0 group-hover:w-full"
                )} />
              </Link>
            ))}
          </div>

          {/* Right side */}
          <div className="flex items-center gap-6">
            <div className="hidden sm:block">
              <ThemeToggle />
            </div>
            <Link
              href="/contact"
              className="hidden lg:inline-flex items-center gap-2 px-8 py-3 text-[10px] font-black uppercase tracking-[0.2em] bg-foreground text-background rounded-2xl hover:bg-primary transition-all hover:scale-[1.05] active:scale-95 shadow-xl shadow-foreground/5 group"
            >
              Initiate
              <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            {/* Mobile menu button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-3 rounded-2xl bg-muted/30 border border-border/50 text-foreground"
              aria-label="Toggle menu"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div 
          className={cn(
            "md:hidden overflow-hidden transition-all duration-700 ease-in-out",
            isOpen ? "max-h-[600px] opacity-100 mt-10" : "max-h-0 opacity-0"
          )}
        >
          <div className="pb-10 space-y-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={cn(
                  "flex items-center justify-between text-3xl font-black transition-all group",
                  pathname === link.href
                    ? "text-primary px-4 border-l-8 border-primary"
                    : "text-muted-foreground hover:text-foreground hover:translate-x-2"
                )}
              >
                {link.label}
                <ArrowRight size={24} className="opacity-0 group-hover:opacity-100 transition-opacity" />
              </Link>
            ))}
            <div className="pt-6 grid grid-cols-2 gap-4">
               <div className="flex items-center justify-center p-6 rounded-3xl bg-muted/30 border border-border/50">
                  <ThemeToggle />
               </div>
               <Link
                href="/contact"
                onClick={() => setIsOpen(false)}
                className="flex items-center justify-center h-20 text-sm font-black uppercase tracking-widest bg-foreground text-background rounded-3xl hover:bg-primary transition-colors"
                >
                Initiate
              </Link>
            </div>
          </div>
        </div>
      </div>
    </nav>
  )
}
