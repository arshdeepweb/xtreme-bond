'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    const handleResize = () => {
      setIsMobile(window.innerWidth < 1024);
    };
    
    handleScroll();
    handleResize();
    
    window.addEventListener('scroll', handleScroll);
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <nav className="fixed top-0 left-0 right-0 z-[100] py-4 lg:py-8 pointer-events-none">
      <div className="container mx-auto px-4 lg:px-6 flex justify-center">
        <motion.div
          layout
          initial={false}
          animate={{
            width: isScrolled ? (isMobile ? "95%" : "80%") : (isMobile ? "100%" : "95%"),
            backgroundColor: isScrolled ? "rgba(255, 255, 255, 0.85)" : "rgba(255, 255, 255, 0)",
            backdropFilter: isScrolled ? "blur(24px)" : "blur(0px)",
            paddingLeft: isScrolled ? (isMobile ? "1.25rem" : "3rem") : (isMobile ? "0.5rem" : "0"),
            paddingRight: isScrolled ? (isMobile ? "1.25rem" : "3rem") : (isMobile ? "0.5rem" : "0"),
            paddingTop: isScrolled ? (isMobile ? "0.6rem" : "0.7rem") : "0",
            paddingBottom: isScrolled ? (isMobile ? "0.6rem" : "0.7rem") : "0",
            borderRadius: isScrolled ? "100px" : "0px",
            border: isScrolled ? "1px solid rgba(255, 255, 255, 0.4)" : "1px solid rgba(255, 255, 255, 0)",
            boxShadow: isScrolled ? "0 25px 50px -12px rgba(15, 61, 62, 0.15), inset 0 0 20px rgba(255,255,255,0.2)" : "none",
          }}
          transition={{
            type: "spring",
            stiffness: 260,
            damping: 30,
            mass: 1,
          }}
          className={`flex items-center justify-between transition-all pointer-events-auto ${isScrolled ? 'max-w-6xl' : 'w-full'}`}
        >
          {/* Logo Section */}
          <div className="flex items-center gap-2 lg:gap-3 group cursor-pointer shrink-0">
            <motion.div
              animate={{ scale: isScrolled ? 0.8 : 1 }}
              className="relative w-8 h-8 lg:w-10 lg:h-10 transition-all duration-700"
            >
              <Image src="/images/logo.png" alt="Xtreme Bond" fill className="object-contain" />
            </motion.div>
            <span className={`text-lg lg:text-xl font-black tracking-tighter transition-colors duration-700 ${isScrolled ? 'text-primary' : 'text-white'}`}>
              XTREME<span className="text-accent underline decoration-accent/30 decoration-2 underline-offset-4 ml-1">BOND</span>
            </span>
          </div>

          {/* Desktop Navigation */}
          <div className={`hidden lg:flex items-center gap-8 font-extrabold transition-colors duration-700 ${isScrolled ? 'text-primary' : 'text-white/90'}`}>
            {['Services', 'Why Us', 'Testimonials', 'FAQ'].map((item) => (
              <motion.a
                key={item}
                href={`#${item.toLowerCase().replace(' ', '-')}`}
                whileHover={{ y: -1, scale: 1.05 }}
                className="hover:text-accent transition-all relative text-[10px] uppercase tracking-[0.25em] group/link whitespace-nowrap"
              >
                {item}
                <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-0 h-1 bg-accent rounded-full transition-all group-hover/link:w-4"></span>
              </motion.a>
            ))}

            <motion.button
              onClick={() => document.getElementById('book')?.scrollIntoView({ behavior: 'smooth' })}
              whileHover={{ scale: 1.05, boxShadow: "0 15px 30px rgba(46, 204, 113, 0.3)" }}
              whileTap={{ scale: 0.95 }}
              className={`px-8 py-3.5 rounded-full font-black text-[10px] uppercase tracking-[0.2em] transition-all whitespace-nowrap ${isScrolled ? 'bg-primary text-white shadow-xl shadow-primary/10' : 'bg-accent text-white shadow-xl shadow-accent/20'}`}
            >
              Get Quote
            </motion.button>
          </div>

          {/* Mobile Menu Toggle */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={`lg:hidden p-3 rounded-full transition-all ${isScrolled ? 'text-primary bg-primary/5' : 'text-white bg-white/10'}`}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </motion.button>
        </motion.div>
      </div>

      {/* Mobile Menu - Enhanced Presence */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, backdropFilter: "blur(0px)" }}
            animate={{ opacity: 1, backdropFilter: "blur(20px)" }}
            exit={{ opacity: 0, backdropFilter: "blur(0px)" }}
            className="fixed inset-0 z-[101] flex items-center justify-center p-4 lg:hidden pointer-events-auto bg-primary/10"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="w-full max-w-sm bg-white rounded-[40px] p-8 lg:p-12 shadow-[0_50px_100px_-20px_rgba(15,61,62,0.5)] border border-primary/5 relative overflow-hidden"
            >
              {/* Close Button Inside Menu */}
              <button
                className="absolute top-6 right-6 text-primary/20 hover:text-primary transition-colors p-2"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <X size={24} />
              </button>

              <div className="flex flex-col gap-8 text-center py-6">
                {['Services', 'Why Us', 'Testimonials', 'FAQ'].map((item, i) => (
                  <motion.a
                    key={item}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * 0.05 }}
                    href={`#${item.toLowerCase().replace(' ', '-')}`}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="text-3xl font-black text-primary hover:text-accent transition-colors tracking-tighter uppercase"
                  >
                    {item}
                  </motion.a>
                ))}
                <motion.button
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    document.getElementById('book')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="bg-primary text-white py-5 rounded-2xl text-lg font-black shadow-2xl shadow-primary/30 mt-4 uppercase tracking-widest"
                >
                  Free Quote
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
