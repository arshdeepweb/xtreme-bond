'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';

const BeforeAfter = () => {
  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto text-center mb-12 lg:mb-16 space-y-3 lg:space-y-4">
          <h2 className="text-3xl lg:text-4xl font-black text-primary tracking-tight uppercase px-4 text-center">See the Difference</h2>
          <p className="text-gray-500 text-sm lg:text-lg font-medium px-4">We don't just clean; we restore your space to its showroom glory.</p>
        </div>

        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative aspect-[4/3] sm:aspect-[16/9] rounded-[24px] lg:rounded-[32px] overflow-hidden shadow-2xl ring-4 lg:ring-8 ring-gray-50 bg-gray-100"
          >
            <Image
              src="/images/before_after.png"
              alt="Professional Cleaning Outcome"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 flex">
              <div className="flex-1 bg-black/10 flex items-start p-4 lg:p-6">
                <span className="bg-white/90 backdrop-blur-sm text-primary px-3 py-1 lg:px-4 lg:py-1.5 rounded-full text-[10px] lg:text-sm font-black shadow-sm uppercase tracking-widest underline decoration-accent/30 decoration-2 underline-offset-2">BEFORE</span>
              </div>
              <div className="flex-1 bg-transparent flex items-start justify-end p-4 lg:p-6">
                <span className="bg-accent text-white px-3 py-1 lg:px-4 lg:py-1.5 rounded-full text-[10px] lg:text-sm font-black shadow-lg shadow-accent/20 uppercase tracking-widest">AFTER</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default BeforeAfter;
