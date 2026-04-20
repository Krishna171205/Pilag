"use client";

import { motion } from "framer-motion";
import { Mail, MapPin, Phone } from "lucide-react";

export default function ContactPage() {
  return (
    <div className="pt-32 pb-24 px-6 max-w-7xl mx-auto min-h-screen">
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-3xl mb-16"
      >
        <h1 className="text-5xl md:text-7xl font-light tracking-tight mb-6">
          Get in <span className="font-semibold text-primary">Touch</span>
        </h1>
        <p className="text-xl text-muted-foreground leading-relaxed">
          Whether you want to partner with us, volunteer, or just say hello, 
          we'd love to hear from you.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
        
        {/* Contact Info */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="flex flex-col gap-12"
        >
          <div className="flex gap-6">
            <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center shrink-0">
              <MapPin className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-2">Global Headquarters</h3>
              <p className="text-muted-foreground text-lg">
                123 Innovation Drive<br />
                Sustainability District<br />
                San Francisco, CA 94105
              </p>
            </div>
          </div>

          <div className="flex gap-6">
            <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center shrink-0">
              <Mail className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-2">Email Us</h3>
              <p className="text-muted-foreground text-lg">
                hello@pilagfoundation.org<br />
                partners@pilagfoundation.org
              </p>
            </div>
          </div>

          <div className="flex gap-6">
            <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center shrink-0">
              <Phone className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-2">Call Us</h3>
              <p className="text-muted-foreground text-lg">
                +1 (555) 123-4567<br />
                Mon-Fri, 9am - 5pm PST
              </p>
            </div>
          </div>
        </motion.div>

        {/* Contact Form */}
        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="bg-card border border-border p-8 md:p-10 rounded-3xl"
        >
          <form className="flex flex-col gap-6" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="flex flex-col gap-2">
                <label className="text-sm font-medium text-muted-foreground ml-2">First Name</label>
                <input type="text" className="bg-background border border-border rounded-xl px-4 py-3 focus:outline-none focus:border-primary transition-colors" />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-sm font-medium text-muted-foreground ml-2">Last Name</label>
                <input type="text" className="bg-background border border-border rounded-xl px-4 py-3 focus:outline-none focus:border-primary transition-colors" />
              </div>
            </div>
            
            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium text-muted-foreground ml-2">Email Address</label>
              <input type="email" className="bg-background border border-border rounded-xl px-4 py-3 focus:outline-none focus:border-primary transition-colors" />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium text-muted-foreground ml-2">Message</label>
              <textarea rows={5} className="bg-background border border-border rounded-xl px-4 py-3 focus:outline-none focus:border-primary transition-colors resize-none"></textarea>
            </div>

            <button className="bg-primary text-primary-foreground py-4 rounded-xl font-semibold text-lg hover:opacity-90 transition-opacity mt-4">
              Send Message
            </button>
          </form>
        </motion.div>

      </div>
    </div>
  );
}
