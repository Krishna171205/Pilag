"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { HeartHandshake, ArrowRight, Leaf, Globe2, Users, TreePine } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const VIDEOS = {
  v1: "/Cinematic_Forest_Loop_for_Web_Animation.mp4", 
  v2: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4", 
  v3: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4", 
  v4: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4", 
};

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Hidden video references
  const v1Ref = useRef<HTMLVideoElement>(null);
  const v2Ref = useRef<HTMLVideoElement>(null);
  const v3Ref = useRef<HTMLVideoElement>(null);
  const v4Ref = useRef<HTMLVideoElement>(null);

  // Visible canvas references (The GTA VI Architecture)
  const c1Ref = useRef<HTMLCanvasElement>(null);
  const c2Ref = useRef<HTMLCanvasElement>(null);
  const c3Ref = useRef<HTMLCanvasElement>(null);
  const c4Ref = useRef<HTMLCanvasElement>(null);

  const [loading, setLoading] = useState(true);

  // 1. GSAP Scroll Animation Logic
  useGSAP(() => {
    if (!containerRef.current || loading) return;

    // Ensure hidden videos are playing
    [v1Ref, v2Ref, v3Ref, v4Ref].forEach(ref => {
      if (ref.current) ref.current.play().catch(() => {});
    });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top top",
        end: "+=5000", // 5000px of scrolling for the hero
        scrub: 1,
        pin: true,
      }
    });

    const c1 = c1Ref.current!;
    const c2 = c2Ref.current!;
    const c3 = c3Ref.current!;
    const c4 = c4Ref.current!;

    // Initial state setup
    gsap.set([c2, c3, c4], { opacity: 0 });
    gsap.set(c1, { opacity: 1 });
    gsap.set(".leaf", { opacity: 0 });
    gsap.set(".text-anim", { opacity: 0 });
    gsap.set(".cta-btn", { opacity: 0 });

    // --- SCROLL TIMELINE ---

    // SCENE 1: Human Impact
    tl.fromTo(".text-1", { opacity: 0, y: 100 }, { opacity: 1, y: 0, duration: 1 }, 0.5);
    tl.to(".text-1", { opacity: 0, y: -100, duration: 1 }, 2);

    // TRANSITION 1 -> 2 (Fade Canvas 2 over Canvas 1)
    tl.to(c2, { opacity: 1, duration: 1 }, 2);

    // SCENE 2: Transformation
    tl.fromTo(".text-2", { opacity: 0, scale: 0.9 }, { opacity: 1, scale: 1, duration: 1 }, 3);
    tl.to(".text-2", { opacity: 0, filter: "blur(20px)", duration: 1 }, 4.5);

    // TRANSITION 2 -> 3
    tl.to(c3, { opacity: 1, duration: 1 }, 4.5);

    // SCENE 3: Forest & Leaves
    tl.fromTo(".leaf",
      { y: () => -window.innerHeight, opacity: 0, rotation: -45 },
      { y: () => window.innerHeight, opacity: 1, rotation: 360, duration: 2.5, stagger: 0.15, ease: "none" }, 5
    );

    // TRANSITION 3 -> 4
    tl.to(".leaf", { opacity: 0, duration: 0.5 }, 7);
    tl.to(c4, { opacity: 1, duration: 1 }, 7);

    // SCENE 4: Sky & Sun
    tl.fromTo(".text-4", { opacity: 0, y: 100 }, { opacity: 1, y: 0, duration: 1 }, 8);
    tl.fromTo(".cta-btn", { opacity: 0, scale: 0.8 }, { opacity: 1, scale: 1, duration: 0.8, stagger: 0.2 }, 8.5);

  }, { scope: containerRef, dependencies: [loading] });

  // 2. Canvas Resizing Logic
  useEffect(() => {
    const handleResize = () => {
      [c1Ref, c2Ref, c3Ref, c4Ref].forEach(ref => {
        if (ref.current) {
          ref.current.width = window.innerWidth;
          ref.current.height = window.innerHeight;
        }
      });
    };
    handleResize(); // Initial size
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // 3. Rockstar Games Canvas Painting Engine
  useEffect(() => {
    let frameId: number;
    let timeoutId: NodeJS.Timeout;

    const renderLoop = () => {
      const pairs = [
        { v: v1Ref.current, c: c1Ref.current },
        { v: v2Ref.current, c: c2Ref.current },
        { v: v3Ref.current, c: c3Ref.current },
        { v: v4Ref.current, c: c4Ref.current },
      ];

      // Check if ALL videos are ready to play to drop the loading screen
      if (loading && pairs.every(p => p.v && p.v.readyState >= 3)) {
        setLoading(false);
      }

      pairs.forEach(({ v, c }) => {
        if (v && c && v.readyState >= 2) {
          const opacity = parseFloat(c.style.opacity || '1');
          if (opacity > 0) {
            const ctx = c.getContext('2d');
            if (ctx) {
              const vRatio = v.videoWidth / v.videoHeight;
              const cRatio = c.width / c.height;
              let drawWidth = c.width;
              let drawHeight = c.height;
              let offsetX = 0;
              let offsetY = 0;

              if (vRatio > cRatio) {
                drawWidth = c.height * vRatio;
                offsetX = (c.width - drawWidth) / 2;
              } else {
                drawHeight = c.width / vRatio;
                offsetY = (c.height - drawHeight) / 2;
              }

              ctx.drawImage(v, -offsetX, -offsetY, drawWidth, drawHeight);
            }
          }
        }
      });

      frameId = requestAnimationFrame(renderLoop);
    };

    frameId = requestAnimationFrame(renderLoop);

    timeoutId = setTimeout(() => {
      setLoading(false); // Force drop loading screen after 4s
    }, 4000);

    return () => {
      cancelAnimationFrame(frameId);
      clearTimeout(timeoutId);
    };
  }, [loading]);

  const leaves = [
    { text: "Education", left: "20%", size: "text-2xl" },
    { text: "Sustainability", left: "50%", size: "text-4xl" },
    { text: "Community", left: "75%", size: "text-3xl" },
    { text: "", left: "10%", size: "text-xl", icon: true },
    { text: "", left: "85%", size: "text-2xl", icon: true },
    { text: "Growth", left: "30%", size: "text-2xl" },
    { text: "Hope", left: "65%", size: "text-2xl" }
  ];

  return (
    <main className="w-full">
      {/* Loading Screen */}
      {loading && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black transition-opacity duration-1000">
          <div className="text-center">
            <HeartHandshake className="w-12 h-12 mb-4 mx-auto animate-pulse text-primary" />
            <h2 className="text-xl font-light tracking-widest text-white/80 uppercase">Loading Experience</h2>
          </div>
        </div>
      )}

      {/* HERO SCROLLYTELLING CONTAINER */}
      <div ref={containerRef} className="h-screen w-full relative bg-black text-white">

        {/* HIDDEN VIDEOS */}
        <div style={{ display: 'none' }}>
          <video ref={v1Ref} src={VIDEOS.v1} playsInline muted loop autoPlay preload="auto" aria-hidden="true" crossOrigin="anonymous" />
          <video ref={v2Ref} src={VIDEOS.v2} playsInline muted loop autoPlay preload="metadata" aria-hidden="true" crossOrigin="anonymous" />
          <video ref={v3Ref} src={VIDEOS.v3} playsInline muted loop autoPlay preload="metadata" aria-hidden="true" crossOrigin="anonymous" />
          <video ref={v4Ref} src={VIDEOS.v4} playsInline muted loop autoPlay preload="metadata" aria-hidden="true" crossOrigin="anonymous" />
        </div>

        {/* CANVAS LAYERS */}
        <canvas ref={c1Ref} className="absolute top-0 left-0 w-full h-full object-cover will-change-transform" />
        <canvas ref={c2Ref} className="absolute top-0 left-0 w-full h-full object-cover will-change-transform" style={{ opacity: 0 }} />
        <canvas ref={c3Ref} className="absolute top-0 left-0 w-full h-full object-cover will-change-transform" style={{ opacity: 0 }} />
        <canvas ref={c4Ref} className="absolute top-0 left-0 w-full h-full object-cover will-change-transform" style={{ opacity: 0 }} />

        {/* OVERLAY */}
        <div className="absolute inset-0 bg-black/40 z-10 pointer-events-none" />

        {/* SCENE 1 TEXT */}
        <div className="absolute inset-0 z-20 flex items-center justify-center pointer-events-none">
          <h2 className="text-1 text-anim opacity-0 text-5xl md:text-7xl font-light tracking-tight text-center px-4">
            Change begins with <span className="text-orange-300 font-medium">people</span>
          </h2>
        </div>

        {/* SCENE 2 TEXT */}
        <div className="absolute inset-0 z-20 flex items-center justify-center pointer-events-none">
          <h2 className="text-2 text-anim opacity-0 text-5xl md:text-7xl font-light tracking-tight text-center px-4 drop-shadow-2xl">
            Small actions grow into <br /><span className="text-primary font-medium">something bigger</span>
          </h2>
        </div>

        {/* SCENE 3 LEAVES */}
        <div className="absolute inset-0 z-30 pointer-events-none overflow-hidden">
          {leaves.map((leaf, i) => (
            <div
              key={i}
              className={`leaf opacity-0 absolute top-0 ${leaf.size}`}
              style={{ left: leaf.left }}
            >
              {leaf.icon ? <Leaf className="text-primary w-10 h-10" /> : leaf.text}
            </div>
          ))}
        </div>

        {/* SCENE 4 TEXT & CTA */}
        <div className="absolute inset-0 z-40 flex flex-col items-center justify-center px-4 pointer-events-none">
          <h2 className="text-4 text-anim opacity-0 text-5xl md:text-8xl font-medium tracking-tighter text-center mb-12 drop-shadow-2xl">
            Together, we can build a <br /><span className="text-sky-300">better tomorrow</span>
          </h2>

          <div className="flex gap-6 mt-8 pointer-events-auto">
            <Link href="/donate" className="cta-btn opacity-0 bg-white text-black px-8 py-4 rounded-full font-medium text-lg hover:scale-105 transition-transform flex items-center gap-2 shadow-[0_0_40px_rgba(255,255,255,0.3)]">
              Donate Now <HeartHandshake className="w-5 h-5" />
            </Link>
            <Link href="/about" className="cta-btn opacity-0 bg-transparent border border-white px-8 py-4 rounded-full font-medium text-lg hover:bg-white/10 transition-colors flex items-center gap-2">
              Our Mission <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>

        {/* Scroll instruction indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-50 pointer-events-none flex flex-col items-center opacity-70 animate-bounce">
          <span className="text-xs uppercase tracking-widest mb-2 font-light">Scroll</span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-white to-transparent" />
        </div>
      </div>

      {/* NEW CONTENT SECTION BELOW SCROLLYTELLING */}
      <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h3 className="text-sm font-medium text-primary uppercase tracking-widest mb-4">Our Impact</h3>
          <h2 className="text-4xl md:text-5xl font-light tracking-tight text-foreground">
            Measurable change across <span className="font-semibold">key areas</span>.
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { icon: Globe2, title: "Global Reach", desc: "Active in over 15 countries, providing essential resources and education." },
            { icon: Users, title: "Community Driven", desc: "Empowering local leaders to sustain long-term growth and development." },
            { icon: TreePine, title: "Eco-Sustainability", desc: "Planting over 1 million trees and protecting vulnerable ecosystems." },
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.2 }}
              className="bg-card border border-border p-8 rounded-3xl hover:shadow-xl transition-shadow group"
            >
              <div className="bg-primary/10 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <item.icon className="w-8 h-8 text-primary" />
              </div>
              <h4 className="text-2xl font-semibold mb-4 text-card-foreground">{item.title}</h4>
              <p className="text-muted-foreground leading-relaxed">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-24 bg-card/50 border-y border-border">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-5xl font-medium tracking-tight mb-6 text-foreground">
            Be part of the solution.
          </h2>
          <p className="text-muted-foreground mb-10 text-lg">
            Join our newsletter to receive monthly impact reports and learn how you can help.
          </p>
          <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto" onSubmit={(e) => e.preventDefault()}>
            <input 
              type="email" 
              placeholder="Enter your email" 
              className="flex-1 bg-background border border-border rounded-full px-6 py-4 focus:outline-none focus:ring-2 focus:ring-primary"
              required
            />
            <button className="bg-primary text-primary-foreground px-8 py-4 rounded-full font-medium hover:opacity-90 transition-opacity">
              Subscribe
            </button>
          </form>
        </div>
      </section>

    </main>
  );
}
