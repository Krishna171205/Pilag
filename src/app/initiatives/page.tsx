"use client";

import { motion } from "framer-motion";
import { BookOpen, TreePine, Droplets, SunMedium, ArrowRight } from "lucide-react";
import Link from "next/link";

const initiatives = [
  {
    title: "Education for All",
    desc: "Building schools and providing digital learning tools to remote areas.",
    icon: BookOpen,
    color: "text-blue-500",
    bg: "bg-blue-500/10"
  },
  {
    title: "Reforestation",
    desc: "Planting native trees to restore degraded lands and combat climate change.",
    icon: TreePine,
    color: "text-green-500",
    bg: "bg-green-500/10"
  },
  {
    title: "Clean Water Access",
    desc: "Installing sustainable water filtration systems in drought-prone regions.",
    icon: Droplets,
    color: "text-sky-500",
    bg: "bg-sky-500/10"
  },
  {
    title: "Solar Energy Adoption",
    desc: "Providing off-grid solar panels to communities lacking reliable electricity.",
    icon: SunMedium,
    color: "text-orange-500",
    bg: "bg-orange-500/10"
  }
];

export default function InitiativesPage() {
  return (
    <div className="pt-32 pb-24 px-6 max-w-7xl mx-auto min-h-screen">
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-3xl mb-16"
      >
        <h1 className="text-5xl md:text-7xl font-light tracking-tight mb-6">
          Our <span className="font-semibold text-primary">Initiatives</span>
        </h1>
        <p className="text-xl text-muted-foreground leading-relaxed">
          Focused action across four core pillars of sustainable development. 
          Discover how we are driving change on the ground.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {initiatives.map((item, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.15, duration: 0.6 }}
            className="group relative bg-card border border-border p-10 rounded-3xl overflow-hidden hover:border-primary/50 transition-colors"
          >
            <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-8 ${item.bg}`}>
              <item.icon className={`w-8 h-8 ${item.color}`} />
            </div>
            <h2 className="text-3xl font-semibold mb-4">{item.title}</h2>
            <p className="text-muted-foreground text-lg mb-8 max-w-md">
              {item.desc}
            </p>
            <Link 
              href="/donate" 
              className="inline-flex items-center gap-2 font-medium text-primary hover:gap-4 transition-all"
            >
              Support this cause <ArrowRight className="w-5 h-5" />
            </Link>
            
            {/* Background flourish */}
            <div className={`absolute -bottom-24 -right-24 w-64 h-64 rounded-full blur-3xl opacity-0 group-hover:opacity-20 transition-opacity duration-700 ${item.bg.replace('/10', '')}`} />
          </motion.div>
        ))}
      </div>
    </div>
  );
}
