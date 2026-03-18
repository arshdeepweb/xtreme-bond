'use client';

import React from 'react';
import Navbar from './Navbar';
import Hero from './Hero';
import BeforeAfter from './BeforeAfter';
import Services from './Services';
import WhyChooseUs from './WhyChooseUs';
import Stats from './Stats';
import Projects from './Projects';
import Testimonials from './Testimonials';
import BookingFlow from './BookingFlow';
import FAQ from './FAQ';
import FinalCTA from './FinalCTA';
import Footer from './Footer';
import WhatsAppButton from './WhatsAppButton';

export default function LandingPage() {
  return (
    <div className="min-h-screen font-sans selection:bg-accent/30">
      <Navbar />
      <Hero />
      <BeforeAfter />
      <Services />
      <WhyChooseUs />
      <Stats />
      <Projects />
      <Testimonials />
      <BookingFlow />
      <FAQ />
      <FinalCTA />
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
