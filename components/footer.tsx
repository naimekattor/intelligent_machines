import Link from "next/link"
import { Linkedin, Mail, Command, ArrowUpRight } from "lucide-react"
import Image from "next/image"

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-primary text-white pt-20 pb-10">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="grid lg:grid-cols-4 gap-12 mb-16">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-3 mb-6 group">
              <div className="rounded-lg flex items-center justify-center">
                <Image src={"/footerlogo.svg"} alt="Intelligent Machines" height={120} width={160}/>
              </div>
              {/* <span className="text-xl font-bold tracking-tight">Intelligent Machines.</span> */}
            </Link>
            <p className="text-white/70 text-sm leading-relaxed mb-6 font-medium">
              Engineering the next generation of AI-powered digital experiences with precision and artistic soul.
            </p>
            <div className="flex gap-4">
              <a href="https://www.linkedin.com/company/intelligentmachineslab" className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center hover:bg-accent hover:text-primary transition-all">
                <Linkedin size={18} />
              </a>
              <a href="mailto:naimekattor@gmail.com" className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center hover:bg-accent hover:text-primary transition-all">
                <Mail size={18} />
              </a>
            </div>
          </div>

          {/* Navigation Columns */}
          <div>
            <h4 className="text-secondary text-sm font-bold uppercase tracking-widest mb-6">Ecosystem</h4>
            <ul className="space-y-4">
              <li><Link href="/about" className="text-white/70 hover:text-accent transition-colors text-sm font-bold">About Us</Link></li>
              <li><Link href="/solutions" className="text-white/70 hover:text-accent transition-colors text-sm font-bold">Our Solutions</Link></li>
              <li><Link href="/portfolio" className="text-white/70 hover:text-accent transition-colors text-sm font-bold">Case Studies</Link></li>
              <li><Link href="/blog" className="text-white/70 hover:text-accent transition-colors text-sm font-bold">Insights</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-secondary text-sm font-bold uppercase tracking-widest mb-6">Capabilities</h4>
            <ul className="space-y-4">
              <li><Link href="#" className="text-white/70 hover:text-accent transition-colors text-sm font-bold">AI Engineering</Link></li>
              <li><Link href="#" className="text-white/70 hover:text-accent transition-colors text-sm font-bold">Product Strategy</Link></li>
              <li><Link href="#" className="text-white/70 hover:text-accent transition-colors text-sm font-bold">Enterprise Software</Link></li>
              <li><Link href="#" className="text-white/70 hover:text-accent transition-colors text-sm font-bold">Cloud Infrastructure</Link></li>
            </ul>
          </div>

          {/* Contact Header/Label */}
          <div>
            <h4 className="text-secondary text-sm font-bold uppercase tracking-widest mb-6">Digital Legacy</h4>
            <p className="text-white/70 text-sm font-medium mb-6">
              Join us in building the digital future. We are always looking for visionary partners and talent.
            </p>
            <Link 
              href="/contact" 
              className="inline-flex items-center text-sm font-bold text-white hover:text-accent transition-colors border-b border-white/20 hover:border-accent pb-1"
            >
              Get in Touch
              <ArrowUpRight size={14} className="ml-1" />
            </Link>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-10 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-white/50 text-xs font-bold uppercase tracking-widest">
            © {currentYear} Intelligent Machines Group. All Rights Reserved.
          </p>
          <div className="flex gap-8">
            <Link href="#" className="text-white/50 hover:text-accent transition-colors text-xs font-bold uppercase tracking-widest">Privacy Policy</Link>
            <Link href="#" className="text-white/50 hover:text-accent transition-colors text-xs font-bold uppercase tracking-widest">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
