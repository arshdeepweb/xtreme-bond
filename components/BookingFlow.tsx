'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, ArrowRight, Sparkles, ChevronDown } from 'lucide-react';

const BookingFlow = () => {
  const [step, setStep] = useState(1);
  const [data, setData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    premisesType: 'Apartment',
    bedrooms: '1 Bedroom',
    bathrooms: '1 Bathroom',
    furnished: 'Unfurnished',
    carpetCleaning: 'No',
    pestControl: 'No',
    livingArea: 'Standard',
    date: ''
  });

  const nextStep = () => setStep(prev => Math.min(prev + 1, 4));
  const prevStep = () => setStep(prev => Math.max(prev - 1, 1));

  const progress = (step / 4) * 100;

  return (
    <section id="book" className="py-20 lg:py-32 bg-gray-50/50 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-[radial-gradient(circle_at_top_right,rgba(46,204,113,0.05)_0%,transparent_70%)]"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12 lg:mb-16 space-y-4 lg:space-y-6">
            <h4 className="text-accent font-black uppercase tracking-[0.4em] text-[10px] lg:text-xs">Instant Quote</h4>
            <h2 className="text-4xl lg:text-7xl font-black text-primary leading-[1] lg:leading-[0.9] tracking-tighter uppercase">
              Get Your <br /><span className="text-gray-300 whitespace-nowrap">Free Estimate</span>
            </h2>
          </div>

          <div className="bg-white rounded-[32px] lg:rounded-[60px] shadow-[0_40px_100px_-20px_rgba(0,0,0,0.1)] border border-white p-1.5 lg:p-4">
            <div className="bg-white rounded-[26px] lg:rounded-[50px] p-6 lg:p-16 space-y-10 lg:space-y-12 min-h-[500px] lg:min-h-[600px] flex flex-col justify-between">
              
              <div className="space-y-8 lg:space-y-12">
                {/* Progress Header */}
                <div className="space-y-4 lg:space-y-6">
                  <div className="flex justify-between items-end">
                    <div className="space-y-1">
                      <span className="text-[10px] font-black uppercase tracking-[0.3em] text-accent">Step 0{step} of 04</span>
                      <h3 className="text-xl lg:text-2xl font-black text-primary uppercase tracking-tight">
                        {step === 1 && "Personal Details"}
                        {step === 2 && "Property Specifics"}
                        {step === 3 && "Service Add-ons"}
                        {step === 4 && "Final Review"}
                      </h3>
                    </div>
                    <span className="text-2xl lg:text-3xl font-black text-primary/10 tracking-tighter">{Math.round(progress)}%</span>
                  </div>
                  <div className="h-1.5 w-full bg-gray-100 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${progress}%` }}
                      className="h-full bg-accent"
                    />
                  </div>
                </div>

                <AnimatePresence mode="wait">
                  {step === 1 && (
                    <motion.div
                      key="step1"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-8"
                    >
                      {[
                        { label: 'Full Name', key: 'name', placeholder: 'Your Name', type: 'text' },
                        { label: 'Email Address', key: 'email', placeholder: 'email@example.com', type: 'email' },
                        { label: 'Phone Number', key: 'phone', placeholder: '+61 XXX XXX XXX', type: 'tel' },
                        { label: 'Property Address', key: 'address', placeholder: '123 Melbourne St, VIC', type: 'text' },
                      ].map((field) => (
                        <div key={field.key} className="space-y-2 lg:space-y-3">
                          <label className="text-[10px] lg:text-xs font-black uppercase tracking-widest text-primary/40 ml-3 lg:ml-4">{field.label}</label>
                          <input
                            type={field.type}
                            placeholder={field.placeholder}
                            className="w-full px-6 lg:px-8 py-4 lg:py-5 rounded-2xl lg:rounded-3xl bg-gray-50 border-2 border-transparent focus:border-accent/10 focus:bg-white focus:ring-4 focus:ring-accent/5 transition-all font-bold text-primary placeholder:text-gray-300 outline-none text-sm lg:text-base"
                            onChange={(e) => setData({ ...data, [field.key]: e.target.value })}
                            value={data[field.key as keyof typeof data]}
                          />
                        </div>
                      ))}
                    </motion.div>
                  )}

                  {step === 2 && (
                    <motion.div
                      key="step2"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-8"
                    >
                      {[
                        { label: 'Premises Type', key: 'premisesType', options: ['Apartment', 'House', 'Studio', 'Office'] },
                        { label: 'No. of Bedrooms', key: 'bedrooms', options: ['Studio', '1 Bedroom', '2 Bedrooms', '3 Bedrooms', '4+ Bedrooms'] },
                        { label: 'No. of Bathrooms', key: 'bathrooms', options: ['1 Bathroom', '2 Bathrooms', '3+ Bathrooms'] },
                        { label: 'Living Area Size', key: 'livingArea', options: ['Standard', 'Large / Open Plan', 'Extra Large'] },
                      ].map((field) => (
                        <div key={field.key} className="space-y-2 lg:space-y-3 relative">
                          <label className="text-[10px] lg:text-xs font-black uppercase tracking-widest text-primary/40 ml-3 lg:ml-4">{field.label}</label>
                          <div className="relative group">
                            <select
                              className="w-full px-6 lg:px-8 py-4 lg:py-5 rounded-2xl lg:rounded-3xl bg-gray-50 border-2 border-transparent focus:border-accent/10 focus:bg-white focus:ring-4 focus:ring-accent/5 transition-all font-bold text-primary appearance-none cursor-pointer outline-none text-sm lg:text-base"
                              onChange={(e) => setData({ ...data, [field.key]: e.target.value })}
                              value={data[field.key as keyof typeof data]}
                            >
                              {field.options.map(opt => <option key={opt}>{opt}</option>)}
                            </select>
                            <ChevronDown className="absolute right-5 lg:right-6 top-1/2 -translate-y-1/2 pointer-events-none text-primary/20 group-hover:text-accent transition-colors" size={18} />
                          </div>
                        </div>
                      ))}
                    </motion.div>
                  )}

                  {step === 3 && (
                    <motion.div
                      key="step3"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-8"
                    >
                      {[
                        { label: 'Furnished Status', key: 'furnished', options: ['Furnished', 'Unfurnished'] },
                        { label: 'Steam Carpet Cleaning', key: 'carpetCleaning', options: ['Yes', 'No'] },
                        { label: 'End of Lease Pest Control', key: 'pestControl', options: ['Yes', 'No'] },
                      ].map((field) => (
                        <div key={field.key} className="space-y-2 lg:space-y-3">
                          <label className="text-[10px] lg:text-xs font-black uppercase tracking-widest text-primary/40 ml-3 lg:ml-4">{field.label}</label>
                          <div className="grid grid-cols-2 gap-3 lg:gap-4">
                            {field.options.map(opt => (
                              <button
                                key={opt}
                                onClick={() => setData({ ...data, [field.key]: opt })}
                                className={`py-3 lg:py-4 rounded-xl lg:rounded-2xl text-[10px] lg:text-xs font-black uppercase transition-all border-2 ${data[field.key as keyof typeof data] === opt ? 'border-accent bg-accent text-white shadow-lg shadow-accent/20' : 'border-gray-50 bg-gray-50 text-gray-400 hover:border-gray-200'}`}
                              >
                                {opt}
                              </button>
                            ))}
                          </div>
                        </div>
                      ))}
                      <div className="space-y-2 lg:space-y-3">
                        <label className="text-[10px] lg:text-xs font-black uppercase tracking-widest text-primary/40 ml-3 lg:ml-4">Preferred Cleaning Date</label>
                        <input
                          type="date"
                          className="w-full px-6 lg:px-8 py-4 lg:py-5 rounded-2xl lg:rounded-3xl bg-gray-50 border-2 border-transparent focus:border-accent/10 focus:bg-white transition-all font-bold text-primary outline-none text-sm lg:text-base"
                          onChange={(e) => setData({ ...data, date: e.target.value })}
                          value={data.date}
                        />
                      </div>
                    </motion.div>
                  )}

                  {step === 4 && (
                    <motion.div
                      key="step4"
                      initial={{ opacity: 0, scale: 0.98 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="text-center space-y-8 lg:space-y-10"
                    >
                      <div className="bg-accent/10 w-20 h-20 lg:w-24 lg:h-24 rounded-[30px] lg:rounded-[40px] flex items-center justify-center text-accent mx-auto">
                        <Sparkles size={32} className="animate-pulse lg:hidden" />
                        <Sparkles size={40} className="animate-pulse hidden lg:block" />
                      </div>
                      <div className="space-y-2">
                        <h3 className="text-2xl lg:text-3xl font-black text-primary uppercase tracking-tight">Everything Looks Perfect!</h3>
                        <p className="text-gray-500 text-sm lg:text-base font-medium leading-relaxed px-4 lg:px-0">Your customized cleaning strategy for <span className="text-primary font-bold">{data.address || 'your property'}</span> is ready for activation.</p>
                      </div>

                      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-4 p-6 lg:p-8 bg-gray-50 rounded-[30px] lg:rounded-[40px] border border-gray-100">
                        <div className="text-left lg:text-center"><div className="text-[8px] lg:text-[10px] font-black uppercase text-gray-400 tracking-widest">Type</div><div className="text-xs lg:text-sm font-black text-primary mt-1">{data.premisesType}</div></div>
                        <div className="text-left lg:text-center"><div className="text-[8px] lg:text-[10px] font-black uppercase text-gray-400 tracking-widest">Bed/Bath</div><div className="text-xs lg:text-sm font-black text-primary mt-1">{data.bedrooms.split(' ')[0]}/{data.bathrooms.split(' ')[0]}</div></div>
                        <div className="text-left lg:text-center"><div className="text-[8px] lg:text-[10px] font-black uppercase text-gray-400 tracking-widest">Carpet</div><div className="text-xs lg:text-sm font-black text-primary mt-1">{data.carpetCleaning}</div></div>
                        <div className="text-left lg:text-center"><div className="text-[8px] lg:text-[10px] font-black uppercase text-gray-400 tracking-widest">Pest</div><div className="text-xs lg:text-sm font-black text-primary mt-1">{data.pestControl}</div></div>
                      </div>

                      <div className="bg-primary p-8 lg:p-12 rounded-[36px] lg:rounded-[48px] text-white shadow-2xl shadow-primary/30 relative overflow-hidden group">
                        <div className="relative z-10">
                          <div className="text-[10px] lg:text-xs font-black uppercase tracking-[0.4em] mb-4 text-white/40">Estimated Investment</div>
                          <div className="text-4xl lg:text-7xl font-black tracking-tighter">$480 - $620</div>
                          <p className="text-[8px] lg:text-[10px] font-bold mt-4 lg:mt-6 text-white/30 uppercase tracking-widest px-4 lg:px-0">Pricing subject to site inspection and specific requirements.</p>
                        </div>
                        <div className="absolute top-0 right-0 w-64 h-64 bg-accent/10 rounded-full -mr-32 -mt-32 blur-3xl group-hover:bg-accent/20 transition-colors"></div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Navigation */}
              <div className="flex flex-col sm:flex-row gap-4 lg:gap-6 pt-10 mt-auto">
                {step > 1 && (
                  <button
                    onClick={prevStep}
                    className="flex-1 px-8 lg:px-10 py-4 lg:py-5 rounded-2xl lg:rounded-3xl text-[10px] lg:text-xs font-black uppercase tracking-[0.2em] text-primary/40 hover:text-primary transition-all border border-transparent hover:border-gray-100"
                  >
                    Go Back
                  </button>
                )}
                {step < 4 ? (
                  <button
                    onClick={nextStep}
                    className="flex-[2] bg-primary text-white px-8 lg:px-10 py-5 lg:py-6 rounded-2xl lg:rounded-3xl text-xs lg:text-sm font-black uppercase tracking-widest hover:scale-[1.02] active:scale-95 shadow-2xl shadow-primary/20 transition-all flex items-center justify-center gap-3 group"
                  >
                    Next Step <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                  </button>
                ) : (
                  <button
                    className="flex-[2] bg-accent text-white px-8 lg:px-10 py-5 lg:py-6 rounded-2xl lg:rounded-3xl text-xs lg:text-sm font-black uppercase tracking-widest hover:scale-[1.02] active:scale-95 shadow-2xl shadow-accent/40 transition-all"
                  >
                    Complete Booking
                  </button>
                )}
              </div>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BookingFlow;
