'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { CheckCircle2, Phone, ArrowRight, Star, Clock, Shield } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative bg-primary text-white pt-32 lg:pt-40 pb-64 lg:pb-96 overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] right-[-10%] w-[60%] h-[60%] bg-accent/20 blur-[120px] rounded-full opacity-50"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[50%] h-[50%] bg-accent/10 blur-[100px] rounded-full opacity-30"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_center,rgba(46,204,113,0.05)_0%,transparent_70%)]"></div>
      </div>

      <div className="container mx-auto px-6 text-center relative z-10 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="space-y-6 lg:space-y-10"
        >
          <div className="inline-flex items-center justify-center gap-3 bg-white/5 border border-white/10 px-4 lg:px-5 py-2 rounded-full text-primary-foreground/80 font-bold uppercase tracking-[0.2em] text-[8px] lg:text-[10px] backdrop-blur-sm">
            <span className="w-1.5 h-1.5 bg-accent rounded-full animate-pulse"></span>
            <span>Melbourne's Professional Cleaners</span>
            <span className="w-1.5 h-1.5 bg-accent rounded-full animate-pulse"></span>
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-[100px] font-black leading-[1] lg:leading-[0.9] tracking-tighter uppercase px-2">
            THE PUREST <br className="hidden sm:block" />
            <span className="text-accent underline decoration-accent/20 decoration-4 lg:decoration-8 underline-offset-[-5px] lg:underline-offset-[-10px]">CLEAN</span> EVER.
          </h1>

          <p className="text-base lg:text-2xl text-primary-foreground/60 max-w-2xl mx-auto leading-relaxed font-medium px-4">
            Melbourne's choice for Bond, End-of-Lease & Premium Home Cleaning.
            <span className="text-white sm:block mt-2 opacity-100 italic">Bond back guarantee, every single time.</span>
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 lg:gap-6 pt-4 lg:pt-6 px-4 sm:px-0">
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(46, 204, 113, 0.4)" }}
              whileTap={{ scale: 0.95 }}
              className="w-full sm:w-auto bg-accent text-white px-8 lg:px-12 py-5 lg:py-6 rounded-2xl text-lg lg:text-xl font-black transition-all shadow-xl shadow-accent/20"
              onClick={() => document.getElementById('book')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Book My Clean
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,0.15)" }}
              whileTap={{ scale: 0.95 }}
              className="w-full sm:w-auto bg-white/10 border border-white/10 text-white px-8 lg:px-12 py-5 lg:py-6 rounded-2xl text-lg lg:text-xl font-black backdrop-blur-md transition-all"
              onClick={() => window.location.href = "tel:+61412345678"}
            >
              Call Us Now
            </motion.button>
          </div>

          {/* Trust Badges */}
          <div className="flex flex-wrap justify-center gap-x-6 lg:gap-x-12 gap-y-4 opacity-40 lg:opacity-60 pt-6 lg:pt-10">
            <div className="flex items-center gap-2 font-bold text-[10px] uppercase tracking-widest"><Shield size={14} className="text-accent" /> 100% Bond Back</div>
            <div className="flex items-center gap-2 font-bold text-[10px] uppercase tracking-widest"><Star size={14} className="text-accent" /> 4.9/5 Rating</div>
            <div className="flex items-center gap-2 font-bold text-[10px] uppercase tracking-widest"><Clock size={14} className="text-accent" /> 24h Support</div>
          </div>
        </motion.div>
      </div>

      {/* Hero Video Container - Ultra Premium */}
      <div className="container mx-auto px-4 lg:px-6 relative lg:absolute left-0 right-0 top-12 lg:top-[65%] z-20 mt-12 lg:mt-0">
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 100 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 1, ease: "circOut" }}
          className="relative max-w-6xl mx-auto aspect-video lg:aspect-[21/9] bg-primary/40 rounded-[30px] lg:rounded-[60px] shadow-[0_50px_200px_-50px_rgba(0,0,0,0.5)] overflow-hidden border border-white/10 lg:border-white/20 p-1 lg:p-2"
        >
          <div className="relative w-full h-full rounded-[28px] lg:rounded-[50px] overflow-hidden group bg-black/50">
            <Image
              src="https://images.unsplash.com/photo-1527515545081-5db817172677?auto=format&fit=crop&q=80"
              alt="Professional Cleaning"
              fill
              className="object-cover opacity-20 transition-opacity duration-1000 group-hover:opacity-40"
              priority
            />
            <video
              id="hero-video"
              src="https://res.cloudinary.com/dscevkncm/video/upload/v1773858674/4109358-uhd_4096_2160_25fps_egwlqk.mp4"
              autoPlay
              loop
              muted
              playsInline
              preload="auto"
              className="absolute inset-0 w-full h-full object-cover z-30"
            />

            {/* Play/Interaction Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent flex items-center justify-center pointer-events-none z-40">
              <motion.div
                animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.6, 0.3] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="w-16 h-16 lg:w-24 lg:h-24 bg-white/10 backdrop-blur-xl rounded-full flex items-center justify-center border border-white/20 shadow-2xl relative"
              >
                <div className="w-0 h-0 border-t-[10px] lg:border-t-[15px] border-t-transparent border-l-[16px] lg:border-l-[24px] border-l-white border-b-[10px] lg:border-b-[15px] border-b-transparent ml-1 lg:ml-2"></div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};


export default Hero;
