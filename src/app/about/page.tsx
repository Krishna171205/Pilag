"use client";

import { motion } from "framer-motion";
import { HeartHandshake, Users, Shield, Target } from "lucide-react";

export default function AboutPage() {
  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  };

  return (
    <div className="pt-32 pb-24 px-6 max-w-7xl mx-auto min-h-screen">
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-3xl mb-24"
      >
        <h1 className="text-5xl md:text-7xl font-light tracking-tight mb-6">
          Our <span className="font-semibold text-primary">Mission</span>
        </h1>
        <p className="text-xl text-muted-foreground leading-relaxed">
          We believe that every individual has the power to create meaningful change. 
          Pilag Foundation was founded on the principle that collective action, no matter how small, 
          can solve the world's most pressing challenges.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 mb-32">
        <motion.div {...fadeIn} className="bg-card border border-border p-12 rounded-3xl">
          <Target className="w-12 h-12 text-primary mb-6" />
          <h2 className="text-3xl font-semibold mb-4">Our Vision</h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            A world where sustainable development is not just a goal, but a reality for every community. 
            We envision thriving ecosystems, equitable education, and empowered local leaders.
          </p>
        </motion.div>
        <motion.div {...fadeIn} transition={{ delay: 0.2, duration: 0.6 }} className="bg-card border border-border p-12 rounded-3xl">
          <Shield className="w-12 h-12 text-primary mb-6" />
          <h2 className="text-3xl font-semibold mb-4">Our Values</h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            Integrity, transparency, and relentless pursuit of impact. 
            We are accountable to the communities we serve and the partners who support our journey.
          </p>
        </motion.div>
      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <h2 className="text-4xl font-light tracking-tight mb-4">The Team Behind the Change</h2>
        <p className="text-muted-foreground">Dedicated professionals working across the globe.</p>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
        {[1, 2, 3, 4].map((i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="group"
          >
            <div className="aspect-square bg-muted rounded-2xl mb-4 overflow-hidden relative">
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent group-hover:scale-110 transition-transform duration-500" />
              <Users className="absolute inset-0 m-auto w-12 h-12 text-muted-foreground/50" />
            </div>
            <h3 className="font-medium text-lg">Team Member {i}</h3>
            <p className="text-sm text-primary">Role / Position</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
