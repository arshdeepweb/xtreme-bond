'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Shield, DollarSign, Users, Leaf, Clock, Star, MessageSquare } from 'lucide-react';

const WhyChooseUs = () => {
  const highlights = [
    { title: "Bond Back Guarantee", desc: "100% success rate on all lease cleans for complete peace of mind.", icon: Shield },
    { title: "Transparent Pricing", desc: "No hidden fees. Upfront fixed quotes for every single project.", icon: DollarSign },
    { title: "Verified Elite Team", desc: "Every cleaner is police checked and industry certified.", icon: Users },
    { title: "Eco-Safe Formula", desc: "Premium hospital-grade products safe for kids and pets.", icon: Leaf },
    { title: "24/7 Rapid Response", desc: "Dedicated emergency teams available for same-day bookings.", icon: Clock },
    { title: "Elite Standard", desc: "We don't just clean; we restore spaces to their showroom glory.", icon: MessageSquare },
  ];

  return (
    <section id="why-us" className="py-20 lg:py-32 bg-primary text-white relative overflow-hidden">
      {/* Decorative Glows */}
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,rgba(46,204,113,0.05)_0%,transparent_70%)]"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col items-center text-center mb-16 lg:mb-24 space-y-4 lg:space-y-6">
          <h4 className="text-accent font-black uppercase tracking-[0.4em] text-[10px] lg:text-xs">Standard of Excellence</h4>
          <h2 className="text-4xl lg:text-7xl font-black leading-[1] lg:leading-[0.9] tracking-tighter uppercase px-2">
            Why Professionals <br/><span className="text-primary-foreground/40">Choose Xtreme Bond</span>
          </h2>
          <div className="flex flex-col sm:flex-row justify-center gap-4 lg:gap-6 pt-4 lg:pt-6 w-full sm:w-auto px-4 sm:px-0">
            <button className="bg-accent text-white px-8 lg:px-10 py-4 rounded-full text-[10px] lg:text-xs font-black uppercase tracking-widest shadow-xl shadow-accent/20 hover:scale-105 transition-all w-full sm:w-auto">Our 5-Step Process</button>
            <button className="bg-white/5 border border-white/10 text-white px-8 lg:px-10 py-4 rounded-full text-[10px] lg:text-xs font-black uppercase tracking-widest hover:bg-white/10 transition-all w-full sm:w-auto">Read Reviews</button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {highlights.map((item, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.1, duration: 0.6 }}
              viewport={{ once: true }}
              whileHover={{ y: -5, backgroundColor: "rgba(255,255,255,0.06)" }}
              className="group p-8 lg:p-12 rounded-[40px] lg:rounded-[50px] bg-white/5 border border-white/5 hover:border-accent/20 transition-all space-y-6 lg:space-y-8"
            >
              <div className="bg-accent/10 text-accent w-16 h-16 lg:w-20 lg:h-20 rounded-[18px] lg:rounded-[24px] flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                <item.icon className="w-8 h-8 lg:w-10 lg:h-10" />
              </div>
              <div className="space-y-3 lg:space-y-4">
                <h4 className="text-xl lg:text-2xl font-black uppercase tracking-tight leading-tight">{item.title}</h4>
                <p className="text-primary-foreground/40 leading-relaxed font-medium text-xs lg:text-sm group-hover:text-primary-foreground/60 transition-colors">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
