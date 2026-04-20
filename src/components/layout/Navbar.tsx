"use client";

import { useState, useEffect } from "react";
import { useTheme } from "next-themes";
import { motion, AnimatePresence } from "framer-motion";
import { Moon, Sun, Menu, X, HeartHandshake } from "lucide-react";
import Link from "next/link";

export default function Navbar() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // useEffect only runs on the client, so now we can safely show the UI
  useEffect(() => {
    setMounted(true);
  }, []);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Initiatives", href: "/initiatives" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <>
      <motion.nav 
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="fixed top-6 left-0 right-0 z-50 flex justify-center px-4 pointer-events-none"
      >
        {/* Floating Pill Container */}
        <div className="flex items-center gap-2 md:gap-4 pointer-events-auto">
          
          {/* Status Unit */}
          <div className="bg-card/80 backdrop-blur-md border border-border px-4 py-3 rounded-full flex items-center shadow-lg">
            <Link href="/" className="flex items-center gap-2 group">
              <HeartHandshake className="w-5 h-5 text-primary group-hover:scale-110 transition-transform" />
              <span className="font-medium tracking-tight hidden sm:block">Pilag</span>
            </Link>
          </div>

          {/* Main Nav Unit */}
          <div className="hidden md:flex bg-card/80 backdrop-blur-md border border-border px-6 py-3 rounded-full items-center gap-6 shadow-lg">
            {navLinks.map((link) => (
              <Link 
                key={link.name} 
                href={link.href}
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors relative group"
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all group-hover:w-full" />
              </Link>
            ))}
          </div>

          {/* CTA & Controls Unit */}
          <div className="bg-card/80 backdrop-blur-md border border-border px-2 py-2 rounded-full flex items-center gap-2 shadow-lg">
            {mounted && (
              <button
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                className="p-2 rounded-full hover:bg-muted transition-colors"
                aria-label="Toggle theme"
              >
                {theme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>
            )}
            
            <Link 
              href="/donate"
              className="hidden sm:block bg-foreground text-background px-4 py-1.5 rounded-full text-sm font-medium hover:scale-105 transition-transform"
            >
              Donate
            </Link>

            {/* Mobile Menu Toggle */}
            <button 
              className="md:hidden p-2 rounded-full hover:bg-muted transition-colors"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-background/95 backdrop-blur-sm flex flex-col items-center justify-center gap-8 md:hidden"
          >
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-3xl font-light tracking-tight hover:text-primary transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            <Link
              href="/donate"
              className="bg-primary text-primary-foreground px-8 py-3 rounded-full text-lg font-medium"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Donate Now
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
