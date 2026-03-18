'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Star, ArrowRight } from 'lucide-react';

const Testimonials = () => {
  const allReviews = [
    { name: "Sarah Johnson", role: "Resident, Southbank", comment: "Absolutely flawless end-of-lease clean. Got my full bond back without any issues!", img: "15" },
    { name: "Mark Thompson", role: "Property Manager", comment: "The most reliable cleaning team in Melbourne. Consistent quality every time.", img: "32" },
    { name: "Emma Davis", role: "Homeowner, Toorak", comment: "A deep clean that actually feels deep. Every single detail was handled perfectly.", img: "44" },
    { name: "Michael Chen", role: "Office Manager", comment: "Transformed our workspace. Professional, punctual, and highly thorough.", img: "67" },
    { name: "Jessica Lee", role: "Tenant, Docklands", comment: "Amazing service! They even cleaned the window tracks and skirting boards.", img: "21" },
    { name: "David Wilson", role: "Real Estate Agent", comment: "I recommend Xtreme Bond to all my clients. They never disappoint.", img: "11" },
    { name: "Sophie Brown", role: "Stay-at-home Mom", comment: "Safe products and incredible results. My house has never looked this good.", img: "49" },
    { name: "James Miller", role: "Tech Lead", comment: "Highly efficient team. They fixed my last-minute cleaning disaster in hours.", img: "33" },
    { name: "Olivia Taylor", role: "Studio Owner", comment: "Pristine results for my yoga studio. Their attention to detail is unmatched.", img: "28" },
    { name: "Ryan Garcia", role: "Lawyer", comment: "Polite, professional, and powerful cleaning. Truly the best in the business.", img: "19" },
    { name: "Amelia Scott", role: "Store Owner", comment: "The sparkle they leave behind is real. My shop looks brand new every week.", img: "54" },
    { name: "Lucas White", role: "Airbnb Host", comment: "The perfect partner for my rentals. Guests always comment on the cleanliness.", img: "60" },
  ];

  const row1 = allReviews.slice(0, 6);
  const row2 = allReviews.slice(6, 12);

  const MarqueeRow = ({ reviews, direction = 1 }: { reviews: typeof allReviews, direction?: number }) => (
    <div className="flex overflow-hidden group py-4">
      <motion.div 
        animate={{ x: direction > 0 ? [0, -100 * reviews.length] : [-100 * reviews.length, 0] }}
        transition={{ 
          duration: 30 + (Math.random() * 10), 
          repeat: Infinity, 
          ease: "linear" 
        }}
        className="flex gap-8 whitespace-nowrap"
      >
        {[...reviews, ...reviews].map((review, idx) => (
          <div 
            key={idx}
            className="w-[400px] bg-white p-10 rounded-[40px] shadow-[0_10px_40px_-15px_rgba(0,0,0,0.05)] border border-gray-50 flex flex-col justify-between shrink-0 hover:border-accent/30 transition-colors"
          >
            <div className="space-y-6">
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star key={i} className="w-4 h-4 fill-accent text-accent" />
                ))}
              </div>
              <p className="text-primary text-lg font-bold italic leading-relaxed whitespace-normal break-words">
                "{review.comment}"
              </p>
            </div>
            <div className="flex items-center gap-4 mt-8 pt-6 border-t border-gray-50">
              <div className="w-12 h-12 rounded-full bg-gray-100 overflow-hidden ring-4 ring-gray-50">
                <img src={`https://i.pravatar.cc/150?u=${review.name}`} alt={review.name} className="w-full h-full object-cover" />
              </div>
              <div>
                <h4 className="font-black text-primary text-sm uppercase tracking-tight">{review.name}</h4>
                <p className="text-gray-400 text-[10px] font-black uppercase tracking-widest">{review.role}</p>
              </div>
            </div>
          </div>
        ))}
      </motion.div>
    </div>
  );

  return (
    <section id="testimonials" className="py-20 lg:py-32 bg-white relative overflow-hidden">
      {/* Subtle Background elements */}
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,rgba(46,204,113,0.03)_0%,transparent_70%)]"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16 lg:mb-24 space-y-4">
          <h4 className="text-accent font-black uppercase tracking-[0.4em] text-[10px] lg:text-xs">Customer Stories</h4>
          <h2 className="text-4xl lg:text-7xl font-black text-primary leading-[1] lg:leading-[0.9] tracking-tighter uppercase">
            Trusted by <br/><span className="text-gray-200">5,000+ Happy Residents</span>
          </h2>
        </div>
      </div>
      
      <div className="space-y-4 lg:space-y-6 relative z-10 max-w-[2000px] mx-auto px-2 lg:px-4">
        <div className="flex overflow-hidden group py-4">
          <motion.div 
            animate={{ x: [0, -100 * row1.length] }}
            transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
            className="flex gap-4 lg:gap-8 whitespace-nowrap"
          >
            {[...row1, ...row1].map((review, idx) => (
              <div 
                key={idx}
                className="w-[300px] lg:w-[450px] bg-white p-8 lg:p-12 rounded-[32px] lg:rounded-[50px] shadow-[0_10px_40px_-15px_rgba(0,0,0,0.05)] border border-gray-50 flex flex-col justify-between shrink-0 hover:border-accent/30 transition-colors"
              >
                <div className="space-y-4 lg:space-y-6">
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <Star key={i} className="w-3 h-3 lg:w-4 lg:h-4 fill-accent text-accent" />
                    ))}
                  </div>
                  <p className="text-primary text-sm lg:text-lg font-bold italic leading-relaxed whitespace-normal break-words">
                    "{review.comment}"
                  </p>
                </div>
                <div className="flex items-center gap-3 lg:gap-4 mt-6 lg:mt-10 pt-6 border-t border-gray-50">
                  <div className="w-10 h-10 lg:w-14 lg:h-14 rounded-full bg-gray-100 overflow-hidden ring-4 ring-gray-50">
                    <img src={`https://i.pravatar.cc/150?u=${review.name}`} alt={review.name} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <h4 className="font-black text-primary text-[10px] lg:text-sm uppercase tracking-tight">{review.name}</h4>
                    <p className="text-gray-400 text-[8px] lg:text-[10px] font-black uppercase tracking-widest">{review.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        <div className="flex overflow-hidden group py-4">
          <motion.div 
            animate={{ x: [-100 * row2.length, 0] }}
            transition={{ duration: 45, repeat: Infinity, ease: "linear" }}
            className="flex gap-4 lg:gap-8 whitespace-nowrap"
          >
            {[...row2, ...row2].map((review, idx) => (
              <div 
                key={idx}
                className="w-[300px] lg:w-[450px] bg-white p-8 lg:p-12 rounded-[32px] lg:rounded-[50px] shadow-[0_10px_40px_-15px_rgba(0,0,0,0.05)] border border-gray-50 flex flex-col justify-between shrink-0 hover:border-accent/30 transition-colors"
              >
                <div className="space-y-4 lg:space-y-6">
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <Star key={i} className="w-3 h-3 lg:w-4 lg:h-4 fill-accent text-accent" />
                    ))}
                  </div>
                  <p className="text-primary text-sm lg:text-lg font-bold italic leading-relaxed whitespace-normal break-words">
                    "{review.comment}"
                  </p>
                </div>
                <div className="flex items-center gap-3 lg:gap-4 mt-6 lg:mt-10 pt-6 border-t border-gray-50">
                  <div className="w-10 h-10 lg:w-14 lg:h-14 rounded-full bg-gray-100 overflow-hidden ring-4 ring-gray-50">
                    <img src={`https://i.pravatar.cc/150?u=${review.name}`} alt={review.name} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <h4 className="font-black text-primary text-[10px] lg:text-sm uppercase tracking-tight">{review.name}</h4>
                    <p className="text-gray-400 text-[8px] lg:text-[10px] font-black uppercase tracking-widest">{review.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
      
      <div className="text-center mt-16 lg:mt-24 px-6">
         <div className="inline-flex items-center gap-2 bg-primary text-white px-8 lg:px-12 py-4 lg:py-5 rounded-full text-[10px] lg:text-xs font-black uppercase tracking-widest cursor-pointer hover:scale-105 transition-all shadow-xl shadow-primary/20">
           View All 1,200+ Reviews On Google <ArrowRight className="w-4 h-4 ml-2 text-accent" />
         </div>
      </div>
    </section>
  );
};

export default Testimonials;
