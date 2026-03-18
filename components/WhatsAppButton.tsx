'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { MessageSquare } from 'lucide-react';

const WhatsAppButton = () => {
  return (
    <motion.a 
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      href="https://wa.me/1234567890"
      className="fixed bottom-6 right-6 lg:bottom-10 lg:right-10 z-[100] bg-[#25D366] text-white p-4 lg:p-5 rounded-full shadow-2xl flex items-center justify-center hover:scale-110 active:scale-90 transition-all"
    >
      <MessageSquare className="w-6 h-6 lg:w-8 lg:h-8 fill-white" />
    </motion.a>
  );
};

export default WhatsAppButton;
