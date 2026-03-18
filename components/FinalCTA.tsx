'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';

const FinalCTA = () => {
  return (
    <section className="py-16 lg:py-24 bg-white relative overflow-hidden">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative bg-primary rounded-[32px] lg:rounded-[60px] p-8 lg:p-24 overflow-hidden text-center"
        >
          {/* Decorative Glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_center,rgba(46,204,113,0.15)_0%,transparent_70%)] opacity-50"></div>

          <div className="max-w-3xl mx-auto space-y-8 lg:space-y-10 relative z-10">
            <h4 className="text-accent font-black uppercase tracking-[0.4em] text-[10px] lg:text-xs">Final Call for Quality</h4>
            <h2 className="text-4xl lg:text-7xl font-black text-white leading-[1] lg:leading-[0.9] tracking-tighter uppercase px-2">
              READY FOR A <br /><span className="text-primary-foreground/40">TRANSFORMATION?</span>
            </h2>
            <p className="text-sm lg:text-xl text-primary-foreground/60 max-w-xl mx-auto font-medium leading-relaxed px-4 lg:px-0">
              Join Melbourne's elite homeowners who trust Xtreme Bond for uncompromised quality. Your spotless home is just 60 seconds away.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-6">
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(46, 204, 113, 0.4)" }}
                whileTap={{ scale: 0.95 }}
                onClick={() => document.getElementById('book')?.scrollIntoView({ behavior: 'smooth' })}
                className="w-full sm:w-auto bg-accent text-white px-12 py-6 rounded-2xl text-xl font-black transition-all shadow-2xl shadow-accent/20"
              >
                Book Your Clean
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,0.1)" }}
                whileTap={{ scale: 0.95 }}
                className="w-full sm:w-auto bg-white/5 border border-white/10 text-white px-12 py-6 rounded-2xl text-xl font-black backdrop-blur-md transition-all"
              >
                Call 1800 CLEAN
              </motion.button>
            </div>

            <p className="text-primary-foreground/40 text-xs font-bold uppercase tracking-widest pt-10">
              Free re-cleans within 48h if you're not 100% satisfied.
            </p>
          </div>

          {/* Abstract Corner Shapes */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-accent/10 blur-3xl rounded-full"></div>
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-accent/5 blur-3xl rounded-full"></div>
        </motion.div>
      </div>
    </section>
  );
};

export default FinalCTA;
