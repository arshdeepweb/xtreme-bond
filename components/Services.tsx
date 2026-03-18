'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Sparkles, Shield, Clock, ArrowRight } from 'lucide-react';

const Services = () => {
  const services = [
    {
      title: "Bond Back Cleaning",
      desc: "Comprehensive room-to-room transformation with our 100% bond-back success guarantee.",
      icon: CheckCircle2,
      color: "bg-blue-500",
      lightColor: "bg-blue-50"
    },
    {
      title: "Commercial Office",
      desc: "Tailored sanitization for modern workspaces. Clean environments for maximum productivity.",
      icon: Shield,
      color: "bg-accent",
      lightColor: "bg-accent/10"
    },
    {
      title: "Deep Home Care",
      desc: "Our signature treatment for homes that deserve a new lease on life. Total restoration.",
      icon: Sparkles,
      color: "bg-purple-500",
      lightColor: "bg-purple-50"
    },
    {
      title: "Same Day Express",
      desc: "Urgent cleaning needs? Our rapid response teams are available across Melbourne 24/7.",
      icon: Clock,
      color: "bg-orange-500",
      lightColor: "bg-orange-50"
    }
  ];

  return (
    <section id="services" className="py-20 lg:py-32 bg-white relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-[radial-gradient(circle_at_top_right,rgba(46,204,113,0.03)_0%,transparent_70%)]"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-16 lg:mb-24 gap-10">
          <div className="max-w-2xl space-y-4 lg:space-y-6">
            <h4 className="text-gray-400 font-black uppercase tracking-[0.3em] text-[10px] lg:text-xs">Our Expertise</h4>
            <h2 className="text-4xl lg:text-7xl font-black text-primary leading-[1] lg:leading-[0.9] tracking-tighter uppercase px-1">
              Premium <br /><span className="text-[#2ECC71]">Cleaning Solutions</span>
            </h2>
          </div>
          <div className="flex flex-wrap gap-3 lg:gap-4 pb-2">
            {["Residential", "Commercial", "Deep", "Eco"].map((type, i) => (
              <button key={type} className={`px-6 lg:px-10 py-3 lg:py-4 rounded-full text-[10px] lg:text-xs font-black uppercase tracking-widest transition-all ${i === 0 ? 'bg-primary text-white shadow-xl shadow-primary/20 scale-105' : 'bg-gray-50 text-gray-400 hover:bg-gray-100'}`}>
                {type}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-10">
          {services.map((service, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1, duration: 0.8 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="bg-white p-8 lg:p-12 rounded-[40px] lg:rounded-[50px] shadow-[0_20px_60px_-15px_rgba(0,0,0,0.05)] hover:shadow-[0_40px_100px_-20px_rgba(15,61,62,0.1)] transition-all border border-gray-50 relative group overflow-hidden flex flex-col items-start"
            >
              <div className={`${service.lightColor} w-16 h-16 lg:w-24 lg:h-24 rounded-[20px] lg:rounded-[30px] flex items-center justify-center mb-6 lg:mb-10 group-hover:scale-110 transition-transform duration-500`}>
                <service.icon className={`w-8 h-8 lg:w-12 lg:h-12 ${service.color.replace('bg-', 'text-')}`} />
              </div>
              <h3 className="text-xl lg:text-2xl font-black text-primary mb-4 lg:mb-6 leading-tight uppercase tracking-tight">{service.title}</h3>
              <p className="text-gray-500 font-medium leading-relaxed mb-8 lg:mb-10 text-xs lg:text-sm opacity-80 group-hover:opacity-100 transition-opacity">{service.desc}</p>

              <div className="mt-auto flex items-center text-primary font-black group/link cursor-pointer text-[10px] uppercase tracking-[0.2em] pt-4 border-t border-gray-100/50 w-full">
                Explore Details <ArrowRight className="w-3 h-3 lg:w-4 lg:h-4 ml-2 group-hover/link:translate-x-2 transition-transform text-accent" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
