import Link from "next/link";
import { HeartHandshake, Globe, MessageCircle } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-card text-card-foreground border-t border-border py-12 px-6 lg:px-24">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        
        {/* Brand */}
        <div className="col-span-1 md:col-span-1 flex flex-col gap-4">
          <Link href="/" className="flex items-center gap-2">
            <HeartHandshake className="w-8 h-8 text-primary" />
            <span className="font-semibold text-xl tracking-tight">Pilag Foundation</span>
          </Link>
          <p className="text-muted-foreground text-sm leading-relaxed">
            Empowering communities, driving sustainable change, and building a better tomorrow, together.
          </p>
        </div>

        {/* Quick Links */}
        <div className="flex flex-col gap-4">
          <h4 className="font-medium">Organization</h4>
          <Link href="/about" className="text-muted-foreground text-sm hover:text-primary transition-colors">About Us</Link>
          <Link href="/initiatives" className="text-muted-foreground text-sm hover:text-primary transition-colors">Initiatives</Link>
          <Link href="/impact" className="text-muted-foreground text-sm hover:text-primary transition-colors">Impact Reports</Link>
          <Link href="/contact" className="text-muted-foreground text-sm hover:text-primary transition-colors">Contact</Link>
        </div>

        {/* Legal */}
        <div className="flex flex-col gap-4">
          <h4 className="font-medium">Legal</h4>
          <Link href="#" className="text-muted-foreground text-sm hover:text-primary transition-colors">Privacy Policy</Link>
          <Link href="#" className="text-muted-foreground text-sm hover:text-primary transition-colors">Terms of Service</Link>
          <Link href="#" className="text-muted-foreground text-sm hover:text-primary transition-colors">Cookie Policy</Link>
        </div>

        {/* Newsletter */}
        <div className="flex flex-col gap-4">
          <h4 className="font-medium">Stay Updated</h4>
          <p className="text-muted-foreground text-sm">Join our newsletter for the latest impact reports and news.</p>
          <div className="flex gap-2">
            <input 
              type="email" 
              placeholder="Email address" 
              className="bg-background border border-border rounded-full px-4 py-2 text-sm w-full focus:outline-none focus:ring-2 focus:ring-primary/50"
            />
            <button className="bg-foreground text-background px-4 py-2 rounded-full text-sm font-medium hover:bg-primary hover:text-primary-foreground transition-colors">
              Join
            </button>
          </div>
          
          <div className="flex gap-4 mt-4 text-muted-foreground">
            <Link href="#" className="hover:text-primary transition-colors"><Globe className="w-5 h-5" /></Link>
            <Link href="#" className="hover:text-primary transition-colors"><MessageCircle className="w-5 h-5" /></Link>
          </div>
        </div>

      </div>
      
      <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
        <p>© {new Date().getFullYear()} Pilag Foundation. All rights reserved.</p>
        <p>Designed with purpose.</p>
      </div>
    </footer>
  );
}
