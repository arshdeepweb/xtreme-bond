'use client';

import React from 'react';
import { motion } from 'framer-motion';

const Stats = () => {
  const stats = [
    { label: "Elite Homes Cleaned", value: "850+", desc: "Excellence across Melbourne." },
    { label: "Satisfaction Rate", value: "99.8%", desc: "Verified by post-clean audits." },
    { label: "Verified Reviews", value: "450+", desc: "Real people, real results." },
    { label: "Years of Mastery", value: "10+", desc: "A decade of industry leading." }
  ];

  return (
    <section className="py-16 lg:py-32 bg-primary text-white relative overflow-hidden">
      {/* Premium Texture & Mesh */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_center,rgba(46,204,113,0.08)_0%,transparent_65%)]"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-24">
          {stats.map((stat, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1, duration: 1, ease: "circOut" }}
              viewport={{ once: true }}
              className="text-center group"
            >
              <div className="text-4xl sm:text-6xl lg:text-[90px] font-black text-white leading-none tracking-tighter mb-4 lg:mb-6 transition-transform group-hover:scale-105 duration-700">
                {stat.value}
              </div>
              <div className="space-y-2 lg:space-y-4">
                <h4 className="text-accent text-[8px] lg:text-[9px] font-black uppercase tracking-[0.4em] lg:tracking-[0.6em] mb-1 lg:mb-2">{stat.label}</h4>
                <p className="text-primary-foreground/30 text-[9px] lg:text-[11px] font-bold italic tracking-wide lowercase">{stat.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
