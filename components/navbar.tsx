"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, X, ArrowRight } from "lucide-react"
import { ThemeToggle } from "./theme-toggle"
import { cn } from "@/lib/utils"
import Image from "next/image"

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const navLinks = [
    { href: "/about", label: "About Us" },
    { href: "/solutions", label: "Solutions" },
    { href: "/portfolio", label: "Our Work" },
    { href: "/contact", label: "Contact" },
  ]

  return (
    <header 
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b",
        scrolled 
          ? "bg-background/95 backdrop-blur-md py-3 border-border shadow-sm" 
          : "bg-transparent py-5 border-transparent"
      )}
    >
      <div className="container mx-auto px-6 max-w-7xl flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
        <Image src={"/lgo.svg"} alt="Intelligent Machines" height={90} width={160}/>
          {/* <span className="font-bold text-xl tracking-tight text-primary">Intelligent Machines</span> */}
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "text-sm font-medium transition-colors hover:text-accent",
                pathname === link.href
                  ? "text-accent"
                  : "text-foreground/80",
              )}
            >
              {link.label}
            </Link>
          ))}
          
        
          
          {/* <ThemeToggle /> */}

          {/* <Link
            href="/contact"
            className="inline-flex items-center justify-center px-6 py-2.5 text-sm font-semibold text-white bg-primary rounded-md hover:bg-primary/90 transition-all shadow-sm"
          >
            Get Started
            <ArrowRight size={16} className="ml-2" />
          </Link> */}
        </nav>

        {/* Mobile Toggle */}
        {/* <div className="flex items-center gap-4 md:hidden">
          <ThemeToggle />
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 text-foreground"
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div> */}
      </div>

      {/* Mobile Navigation */}
      <div 
        className={cn(
          "md:hidden absolute top-full left-0 right-0 bg-background border-b transition-all duration-300 ease-in-out overflow-hidden",
          isOpen ? "max-height-[100vh] opacity-100" : "max-height-0 opacity-0 pointer-events-none"
        )}
      >
        <div className="container mx-auto px-6 py-8 space-y-6">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className={cn(
                "block text-lg font-medium transition-all",
                pathname === link.href
                  ? "text-accent"
                  : "text-foreground"
              )}
            >
              {link.label}
            </Link>
          ))}
          {/* <Link
            href="/contact"
            onClick={() => setIsOpen(false)}
            className="flex items-center justify-center w-full py-4 text-base font-semibold text-white bg-primary rounded-md shadow-md"
          >
            Get Started
          </Link> */}
        </div>
      </div>
    </header>
  )
}
