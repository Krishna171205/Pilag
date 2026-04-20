"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { HeartHandshake, ArrowRight, ShieldCheck } from "lucide-react";

export default function DonatePage() {
  const [amount, setAmount] = useState<number | null>(50);
  const [customAmount, setCustomAmount] = useState<string>("");
  const [isMonthly, setIsMonthly] = useState(false);

  const amounts = [10, 25, 50, 100];

  const handleCustomAmount = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCustomAmount(e.target.value);
    setAmount(null);
  };

  const currentAmount = amount !== null ? amount : Number(customAmount) || 0;

  const getImpactMessage = (amt: number) => {
    if (amt < 25) return "Provides school supplies for one child.";
    if (amt < 50) return "Plants 25 trees in deforested regions.";
    if (amt < 100) return "Provides clean water for a family for a month.";
    return "Supports community solar grid installation.";
  };

  return (
    <div className="pt-32 pb-24 px-6 max-w-4xl mx-auto min-h-screen">
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center mb-16"
      >
        <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
          <HeartHandshake className="w-10 h-10 text-primary" />
        </div>
        <h1 className="text-5xl md:text-6xl font-light tracking-tight mb-6">
          Make an <span className="font-semibold text-primary">Impact</span>
        </h1>
        <p className="text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto">
          Your donation goes directly to the communities that need it most. 
          100% of public donations fund our active initiatives.
        </p>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2, duration: 0.6 }}
        className="bg-card border border-border rounded-3xl p-8 md:p-12 shadow-2xl"
      >
        {/* Toggle Monthly/One-time */}
        <div className="flex bg-muted p-1 rounded-full mb-10 w-fit mx-auto">
          <button 
            onClick={() => setIsMonthly(false)}
            className={`px-8 py-3 rounded-full text-sm font-medium transition-colors ${!isMonthly ? 'bg-background shadow-sm text-foreground' : 'text-muted-foreground hover:text-foreground'}`}
          >
            One-time
          </button>
          <button 
            onClick={() => setIsMonthly(true)}
            className={`px-8 py-3 rounded-full text-sm font-medium transition-colors ${isMonthly ? 'bg-background shadow-sm text-foreground' : 'text-muted-foreground hover:text-foreground'}`}
          >
            Monthly
          </button>
        </div>

        {/* Amount Selection */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          {amounts.map((amt) => (
            <button
              key={amt}
              onClick={() => { setAmount(amt); setCustomAmount(""); }}
              className={`py-4 rounded-2xl text-xl font-medium border-2 transition-all ${
                amount === amt 
                  ? 'border-primary bg-primary/5 text-primary' 
                  : 'border-border hover:border-primary/50 text-foreground bg-background'
              }`}
            >
              ${amt}
            </button>
          ))}
        </div>

        <div className="relative mb-12">
          <span className="absolute left-6 top-1/2 -translate-y-1/2 text-xl text-muted-foreground font-medium">$</span>
          <input 
            type="number" 
            placeholder="Custom Amount"
            value={customAmount}
            onChange={handleCustomAmount}
            className={`w-full bg-background border-2 rounded-2xl py-4 pl-12 pr-6 text-xl font-medium focus:outline-none focus:ring-0 transition-colors ${
              amount === null && customAmount ? 'border-primary' : 'border-border focus:border-primary/50'
            }`}
          />
        </div>

        {/* Impact Message */}
        <div className="bg-primary/5 border border-primary/20 rounded-2xl p-6 mb-10 text-center">
          <p className="text-primary font-medium text-lg">
            Impact: {getImpactMessage(currentAmount)}
          </p>
        </div>

        {/* Continue Button */}
        <button className="w-full bg-primary text-primary-foreground py-5 rounded-full font-semibold text-xl hover:opacity-90 transition-opacity flex items-center justify-center gap-2 group">
          Continue to Payment <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
        </button>

        <div className="mt-8 flex items-center justify-center gap-2 text-sm text-muted-foreground">
          <ShieldCheck className="w-4 h-4" /> Secure, SSL encrypted transaction.
        </div>
      </motion.div>
    </div>
  );
}
