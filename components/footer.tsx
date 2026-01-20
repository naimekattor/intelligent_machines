import Link from "next/link"
import { Github, Twitter, Linkedin, Mail, Command, ArrowUpRight } from "lucide-react"

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="relative bg-background pt-40 pb-20 px-6 lg:px-8 border-t border-border/10 overflow-hidden">
      {/* Cinematic Background Elements */}
      <div className="absolute inset-0 bg-[radial-gradient(var(--border)_1px,transparent_1px)] bg-[size:40px_40px] opacity-[0.05]" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[80%] h-[300px] bg-primary/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Massive Manifesto Header */}
        <div className="mb-32">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-muted/30 border border-border/50 text-[10px] font-black uppercase tracking-[0.3em] text-primary mb-10">
            Digital Legacy
          </div>
          <h2 className="text-5xl sm:text-7xl md:text-9xl font-black text-foreground tracking-tighter leading-none mb-12">
            WE CODE <br />
            THE <span className="text-muted-foreground/20 italic">FUTURE.</span>
          </h2>
          <div className="grid md:grid-cols-2 gap-16 items-end">
            <p className="text-xl sm:text-3xl text-muted-foreground font-medium leading-tight max-w-2xl">
              Engineering the next generation of AI-powered digital experiences with mathematical precision and artistic soul.
            </p>
            <div className="flex justify-end">
              <Link href="/contact" className="group flex items-center gap-4 text-sm font-black uppercase tracking-[0.2em] hover:text-primary transition-colors">
                Initiate Mission
                <div className="w-12 h-12 rounded-full bg-foreground flex items-center justify-center group-hover:bg-primary transition-colors shadow-2xl">
                   <ArrowUpRight size={20} className="text-background" />
                </div>
              </Link>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-16 mb-32">
          {/* Brand Column */}
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="flex items-center gap-3 mb-10 group">
              <div className="w-14 h-14 rounded-2xl bg-foreground flex items-center justify-center group-hover:scale-110 transition-transform duration-700 shadow-2xl shadow-foreground/20">
                <Command size={28} className="text-background" />
              </div>
              <span className="text-2xl font-black tracking-tight text-foreground">Intelligent.</span>
            </Link>
            <div className="space-y-2">
               <p className="text-xs text-muted-foreground font-black uppercase tracking-[0.2em]">Neural Core v2.0</p>
               <p className="text-xs text-muted-foreground font-medium italic">Dhaka Innovation Node</p>
            </div>
          </div>

          {/* Navigation Columns */}
          <div>
            <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-foreground mb-10">Ecosystem</h4>
            <ul className="space-y-6">
              <li><Link href="/about" className="text-sm text-muted-foreground hover:text-primary transition-all font-bold group flex items-center gap-2">Origins <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" /></Link></li>
              <li><Link href="/solutions" className="text-sm text-muted-foreground hover:text-primary transition-all font-bold group flex items-center gap-2">Arsenal <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" /></Link></li>
              <li><Link href="/portfolio" className="text-sm text-muted-foreground hover:text-primary transition-all font-bold group flex items-center gap-2">Archive <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" /></Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-foreground mb-10">Protocols</h4>
            <ul className="space-y-6">
              <li><Link href="#" className="text-sm text-muted-foreground hover:text-primary transition-all font-bold group flex items-center gap-2">Intelligence <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" /></Link></li>
              <li><Link href="#" className="text-sm text-muted-foreground hover:text-primary transition-all font-bold group flex items-center gap-2">Automation <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" /></Link></li>
              <li><Link href="#" className="text-sm text-muted-foreground hover:text-primary transition-all font-bold group flex items-center gap-2">Analysis <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" /></Link></li>
            </ul>
          </div>

          {/* Social Column */}
          <div>
            <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-foreground mb-10">Frequency</h4>
            <div className="flex gap-4 mb-10">
              <a href="#" className="w-12 h-12 rounded-2xl bg-muted/30 border border-border/50 flex items-center justify-center hover:bg-foreground hover:text-background transition-all duration-500 shadow-sm">
                <Twitter size={20} />
              </a>
              <a href="#" className="w-12 h-12 rounded-2xl bg-muted/30 border border-border/50 flex items-center justify-center hover:bg-foreground hover:text-background transition-all duration-500 shadow-sm">
                <Linkedin size={20} />
              </a>
              <a href="#" className="w-12 h-12 rounded-2xl bg-muted/30 border border-border/50 flex items-center justify-center hover:bg-foreground hover:text-background transition-all duration-500 shadow-sm">
                <Github size={20} />
              </a>
              <a href="mailto:contact@intelligentmachines.com" className="w-12 h-12 rounded-2xl bg-muted/30 border border-border/50 flex items-center justify-center hover:bg-foreground hover:text-background transition-all duration-500 shadow-sm">
                <Mail size={20} />
              </a>
            </div>
            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground leading-loose">
              transmission@intel.ai <br />
              Secure L3 Channel
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-12 border-t border-border/10 flex flex-col md:flex-row justify-between items-center gap-8">
          <p className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground/50">
            © {currentYear} Intelligent Machines // End to End Encryption Active
          </p>
          <div className="flex gap-12">
            <Link href="#" className="text-[10px] font-black uppercase tracking-[0.3em] text-muted-foreground/50 hover:text-primary transition-colors">Privacy</Link>
            <Link href="#" className="text-[10px] font-black uppercase tracking-[0.3em] text-muted-foreground/50 hover:text-primary transition-colors">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
