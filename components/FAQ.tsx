'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const FAQ = () => {
  const faqs = [
    { q: "What is included in an end-of-lease clean?", a: "Our comprehensive clean includes all interior windows, window tracks, kitchen (oven, rangehood, cabinets), bathrooms, laundry, all surfaces, mirrors, skirting boards, and floors." },
    { q: "Do you offer a bond-back guarantee?", a: "Yes, 100%. If your property manager has any issues with our cleaning, we return within 48 hours to fix it free of charge." },
    { q: "How many cleaners will come?", a: "Typically 1-2 cleaners depending on the size of the property. For large homes or offices, we may send a larger team." },
    { q: "Are you insured and background checked?", a: "Absolutely. We are fully insured and all our cleaners undergo rigorous background checks for your safety." }
  ];

  const [open, setOpen] = useState(0);

  return (
    <section id="faq" className="py-20 lg:py-32 bg-white relative overflow-hidden">
      {/* Subtle Background elements */}
      <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(circle_at_bottom_right,rgba(46,204,113,0.03)_0%,transparent_70%)] opacity-30"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col items-center text-center mb-16 lg:mb-24 space-y-4 lg:space-y-6">
          <h4 className="text-accent font-black uppercase tracking-[0.4em] text-[10px] lg:text-xs">Clearing Doubts</h4>
          <h2 className="text-4xl lg:text-7xl font-black text-primary leading-[1] lg:leading-[0.9] tracking-tighter uppercase px-2 text-center">
            Commonly <br/><span className="text-gray-200">Enquired Details</span>
          </h2>
        </div>
        
        <div className="max-w-3xl mx-auto space-y-4 lg:space-y-6">
          {faqs.map((faq, idx) => (
            <motion.div
              layout
              key={idx}
              className={`bg-white rounded-[32px] lg:rounded-[40px] border transition-all duration-500 overflow-hidden ${open === idx ? 'border-accent/30 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.05)]' : 'border-gray-100 shadow-none'}`}
            >
              <button 
                onClick={() => setOpen(open === idx ? -1 : idx)}
                className="w-full p-6 lg:p-10 flex items-center justify-between text-left hover:bg-gray-50/50 transition-colors"
              >
                <span className="text-lg lg:text-2xl font-black text-primary uppercase tracking-tight leading-tight pr-8">{faq.q}</span>
                <div className={`shrink-0 w-8 h-8 lg:w-12 lg:h-12 rounded-full border border-gray-100 flex items-center justify-center transition-all duration-500 ${open === idx ? 'bg-accent text-white border-accent rotate-180' : 'text-primary'}`}>
                  <ChevronDown className="w-4 h-4 lg:w-6 lg:h-6" />
                </div>
              </button>
              <AnimatePresence>
                {open === idx && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.5, ease: [0.43, 0.13, 0.23, 0.96] }}
                  >
                    <div className="px-6 lg:px-10 pb-8 lg:pb-12 text-gray-500 text-sm lg:text-lg font-medium leading-relaxed max-w-2xl">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
