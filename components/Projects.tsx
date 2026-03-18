'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const Projects = () => {
  const projects = [
    { title: "Elite Penthouse Bloom", category: "Deep Clean", span: "md:col-span-2 md:row-span-2", img: "https://plus.unsplash.com/premium_photo-1683141043361-b927d1cb8694?q=80&w=1169&auto=format&fit=crop" },
    { title: "Gourmet Kitchen Shine", category: "End of Lease", span: "col-span-1", img: "https://plus.unsplash.com/premium_photo-1661964027195-4df42ba76842?q=80&w=1074&auto=format&fit=crop" },
    { title: "High-Rise Office Care", category: "Commercial", span: "col-span-1", img: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80" },
    { title: "Eco-Friendly Master Suite", category: "Residential", span: "md:col-span-2", img: "https://images.unsplash.com/photo-1560184897-502a475f7a0d?q=80&w=1170&auto=format&fit=crop" },
    { title: "Modern Spa Sanctuary", category: "Sanitization", span: "col-span-1", img: "https://images.unsplash.com/photo-1584132915807-fd1f5fbc078f?auto=format&fit=crop&q=80" },
    { title: "Melbourne HQ Tower", category: "Commercial", span: "col-span-1", img: "https://images.unsplash.com/photo-1773098587044-0c830e398428?q=80&w=1170&auto=format&fit=crop" },
  ];

  return (
    <section id="projects" className="py-20 lg:py-32 bg-primary relative overflow-hidden">
      {/* Decorative Glows */}
      <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(circle_at_top_right,rgba(46,204,113,0.05)_0%,transparent_70%)] opacity-30"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col items-center text-center mb-16 lg:mb-24 space-y-4 lg:space-y-6">
          <h4 className="text-accent font-black uppercase tracking-[0.4em] text-[10px] lg:text-xs">The Portfolio</h4>
          <h2 className="text-4xl lg:text-7xl font-black text-white leading-[1] lg:leading-[0.9] tracking-tighter uppercase px-2 text-center">
            Curated <br/><span className="text-primary-foreground/20 whitespace-nowrap">Transformations</span>
          </h2>
          <div className="flex flex-col sm:flex-row justify-center gap-4 lg:gap-6 pt-4 lg:pt-6 w-full sm:w-auto px-4 sm:px-0">
            <button className="bg-accent text-white px-8 lg:px-10 py-4 rounded-full text-[10px] lg:text-xs font-black uppercase tracking-widest shadow-xl shadow-accent/20 hover:scale-105 transition-all w-full sm:w-auto">Full Case Studies</button>
            <button className="bg-white/5 border border-white/10 text-white px-8 lg:px-10 py-4 rounded-full text-[10px] lg:text-xs font-black uppercase tracking-widest hover:bg-white/10 transition-all w-full sm:w-auto">Watch Showreel</button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-6 auto-rows-[250px] lg:auto-rows-[300px]">
          {projects.map((project, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.1, duration: 0.8 }}
              viewport={{ once: true }}
              className={`relative group overflow-hidden rounded-[32px] lg:rounded-[50px] cursor-pointer ${project.span}`}
            >
              <Image
                src={project.img}
                alt={project.title}
                fill
                className="object-cover transition-transform duration-[2s] ease-out group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-700"></div>
              
              <div className="absolute inset-0 p-6 lg:p-8 flex flex-col justify-end items-start space-y-1 lg:space-y-2">
                <div className="bg-accent/20 backdrop-blur-md border border-white/10 px-3 py-1 lg:px-4 lg:py-1.5 rounded-full">
                  <span className="text-accent text-[7px] lg:text-[8px] font-black uppercase tracking-[0.3em]">{project.category}</span>
                </div>
                <h4 className="text-white text-lg lg:text-3xl font-black uppercase tracking-tight leading-tight transition-transform group-hover:-translate-y-2">{project.title}</h4>
              </div>

              {/* View Indicator */}
              <div className="absolute top-6 lg:top-8 right-6 lg:right-8 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <div className="w-10 h-10 lg:w-12 lg:h-12 bg-white rounded-full flex items-center justify-center text-primary">
                  <ArrowRight size={18} className="-rotate-45" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
