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
    <section id="services" className="py-24 lg:py-40 bg-white relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(circle_at_top_right,rgba(46,204,113,0.05)_0%,transparent_70%)]"></div>
      
      {/* Massive Background Text */}
      <div className="absolute -bottom-10 left-0 w-full select-none pointer-events-none opacity-[0.02] overflow-hidden whitespace-nowrap">
        <h2 className="text-[20vw] font-black uppercase tracking-tighter leading-none">EXCELLENCE</h2>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col items-center text-center mb-20 lg:mb-32 space-y-4 lg:space-y-6">
          <h4 className="text-accent font-black uppercase tracking-[0.4em] text-[10px] lg:text-xs">Curated Expertise</h4>
          <h2 className="text-4xl lg:text-8xl font-black text-primary leading-[1] lg:leading-[0.8] tracking-tighter uppercase max-w-4xl">
            PREMIUM <br /><span className="text-gray-200">CLEANING SOLUTIONS</span>
          </h2>
          <div className="flex flex-wrap justify-center gap-2 lg:gap-3 pt-6 lg:pt-8 translate-y-2">
            {["Residential", "Commercial", "Deep", "Eco"].map((type, i) => (
              <button key={type} className={`px-6 lg:px-12 py-3 lg:py-5 rounded-full text-[10px] lg:text-xs font-black uppercase tracking-[0.2em] transition-all border ${i === 0 ? 'bg-primary text-white border-primary shadow-[0_20px_40px_-10px_rgba(15,61,62,0.3)]' : 'bg-transparent border-gray-100 text-gray-400 hover:border-accent hover:text-accent'}`}>
                {type}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {services.map((service, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1, duration: 0.8 }}
              viewport={{ once: true }}
              whileHover={{ y: -12 }}
              className="group relative bg-white/40 backdrop-blur-sm p-10 lg:p-14 rounded-[40px] lg:rounded-[60px] border border-gray-100 hover:border-accent/30 transition-all duration-500 flex flex-col items-start overflow-hidden shadow-sm hover:shadow-[0_40px_100px_-20px_rgba(46,204,113,0.15)]"
            >
              {/* Card Background Accent */}
              <div className={`absolute top-0 right-0 w-32 h-32 ${service.lightColor} blur-[80px] opacity-0 group-hover:opacity-100 transition-opacity duration-700`}></div>

              <div className={`${service.lightColor} w-20 h-20 lg:w-28 lg:h-28 rounded-[24px] lg:rounded-[36px] flex items-center justify-center mb-8 lg:mb-12 group-hover:rotate-6 transition-all duration-700 relative z-10`}>
                <service.icon className={`w-10 h-10 lg:w-14 lg:h-14 ${service.color.replace('bg-', 'text-')}`} />
              </div>

              <h3 className="text-2xl lg:text-3xl font-black text-primary mb-4 lg:mb-6 leading-tight uppercase tracking-tight relative z-10">{service.title}</h3>
              <p className="text-gray-500 font-medium leading-relaxed mb-10 lg:mb-16 text-sm lg:text-base opacity-70 group-hover:opacity-100 transition-opacity relative z-10">{service.desc}</p>

              <div className="mt-auto flex items-center text-primary font-black group/link cursor-pointer text-[10px] lg:text-xs uppercase tracking-[0.3em] pt-6 border-t border-gray-100/30 w-full relative z-10">
                Explore <ArrowRight className="w-4 h-4 lg:w-5 lg:h-5 ml-3 group-hover/link:translate-x-3 transition-transform text-accent" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
