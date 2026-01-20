"use client"

import { useEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { cn } from "@/lib/utils"

gsap.registerPlugin(ScrollTrigger)

interface TextRevealProps {
  text: string
  className?: string
  as?: "h1" | "h2" | "h3" | "p" | "span"
  delay?: number
  stagger?: number
  once?: boolean
  manual?: boolean
}

export function TextReveal({
  text,
  className,
  as: Component = "h1",
  delay = 0,
  stagger = 0.05,
  once = true,
  manual = false,
}: TextRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = containerRef.current
    if (!el) return

    const words = el.querySelectorAll(".word")
    
    const animation = gsap.fromTo(
      words,
      {
        y: "110%",
        rotate: 5,
      },
      {
        y: "0%",
        rotate: 0,
        duration: 1.2,
        ease: "power4.out",
        stagger: stagger,
        delay: delay,
        scrollTrigger: manual ? undefined : {
          trigger: el,
          start: "top 90%",
          toggleActions: once ? "play none none none" : "play none none reverse",
        },
      }
    )

    return () => {
      animation.kill()
    }
  }, [delay, stagger, once, manual])

  return (
    <Component ref={containerRef} className={cn("overflow-hidden flex flex-wrap gap-x-[0.2em]", className)}>
      {text.split(" ").map((word, i) => (
        <span key={i} className="inline-block overflow-hidden pb-[0.1em]">
          <span className="word inline-block will-change-transform">
            {word}
          </span>
        </span>
      ))}
    </Component>
  )
}
