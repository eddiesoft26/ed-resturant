"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Clock, Bell, Zap, ClipboardList } from "lucide-react";

const SLIDES = [
  { id: 1, image: "/jollof.jpg" },
  { id: 2, image: "/egusi.jpg" },
  { id: 3, image: "/fish.jpg" },
];

export default function Hero() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      setCurrent((prev) => (prev + 1) % SLIDES.length);
    }, 6000);
    return () => clearTimeout(timer);
  }, [current]);

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden bg-white">
      {/* Background Slider - Light Theme Optimized */}
      <div className="absolute inset-0 z-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={SLIDES[current].image}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5 }}
            className="absolute inset-0"
          >
            <Image 
                src={SLIDES[current].image} 
                alt="Fresh Food" 
                fill 
                className="object-cover" 
                priority 
            />
          </motion.div>
        </AnimatePresence>
        
        {/* Subtle Light Overlay to make text readable on any image */}
        <div className="absolute inset-0 bg-white/60 backdrop-blur-[2px]" />
        
        {/* Soft Bottom Gradient for transition to the white background */}
        <div className="absolute inset-0 bg-gradient-to-t from-white via-white/20 to-transparent" />
      </div>

      {/* Content Area */}
      <div className="relative z-10 text-center px-6 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 bg-restaurant-primary/10 border border-restaurant-primary/20 px-4 py-2 mb-8 rounded-full"
        >
          <Zap size={14} className="text-restaurant-primary" />
          <span className="text-restaurant-primary uppercase text-[10px] tracking-[0.3em] font-black">
            Zero Waiting. Just Eating.
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-7xl font-bold text-restaurant-text mb-6 leading-tight"
        >
          Order Ahead. <br />
          <span className="text-restaurant-primary italic">Skip the Queue.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-gray-600 text-sm md:text-lg mb-10 max-w-2xl mx-auto font-medium"
        >
          Schedule your meal for a specific time. We&apos;ll notify you 5 minutes
          before it&apos;s ready. Walk in, sit down, and enjoy—no queues, no delays.
        </motion.p>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Link href="/menu">
            <button className="w-full sm:w-auto bg-restaurant-primary text-white px-10 py-4 font-bold uppercase text-xs tracking-widest hover:shadow-lg hover:shadow-restaurant-primary/30 transition-all flex items-center justify-center gap-2 rounded-xl">
              <Clock size={16} /> Pre-Order Now
            </button>
          </Link>
          <Link href="/reservations">
            <button className="w-full sm:w-auto bg-white border-2 border-gray-100 text-restaurant-text px-10 py-4 font-bold uppercase text-xs tracking-widest hover:bg-gray-50 transition-all flex items-center justify-center gap-2 rounded-xl">
              <Bell size={16} /> Book a Table
            </button>
          </Link>
        </motion.div>

        {/* --- Feature Grid (Mobile Optimized) --- */}
        <div className="mt-12 md:mt-20 grid grid-cols-3 gap-2 md:gap-8 border-t border-gray-100 pt-10 pb-20 md:pb-0">
          <div className="flex flex-col items-center gap-2 text-center">
            <div className="h-10 w-10 md:h-12 md:w-12 rounded-2xl bg-restaurant-primary/10 flex items-center justify-center text-restaurant-primary shrink-0">
              <Clock size={20} />
            </div>
            <div>
              <h4 className="text-restaurant-text text-[10px] md:text-xs font-black uppercase tracking-wider leading-tight">
                Scheduled <br className="md:hidden" /> Pickup
              </h4>
            </div>
          </div>

          <div className="flex flex-col items-center gap-2 text-center">
            <div className="h-10 w-10 md:h-12 md:w-12 rounded-2xl bg-restaurant-secondary/10 flex items-center justify-center text-restaurant-secondary shrink-0">
              <Bell size={20} />
            </div>
            <div>
              <h4 className="text-restaurant-text text-[10px] md:text-xs font-black uppercase tracking-wider leading-tight">
                Smart <br className="md:hidden" /> Alerts
              </h4>
            </div>
          </div>

          <div className="flex flex-col items-center gap-2 text-center">
            <div className="h-10 w-10 md:h-12 md:w-12 rounded-2xl bg-restaurant-primary/10 flex items-center justify-center text-restaurant-primary shrink-0">
              <ClipboardList size={20} />
            </div>
            <div>
              <h4 className="text-restaurant-text text-[10px] md:text-xs font-black uppercase tracking-wider leading-tight">
                Hybrid <br className="md:hidden" /> Ordering
              </h4>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}