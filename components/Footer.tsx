import { MapPin, Phone, Mail, Instagram, Facebook, Twitter, Linkedin, ArrowRight } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="py-20 lg:py-32 bg-primary text-white overflow-hidden relative">
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-20 mb-16 lg:mb-32">
          <div className="space-y-6 lg:space-y-10">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 lg:w-12 lg:h-12 bg-accent rounded-[12px] lg:rounded-[14px] flex items-center justify-center font-black text-xl lg:text-2xl tracking-tighter shadow-2xl shadow-accent/20">X</div>
              <span className="text-xl lg:text-2xl font-black tracking-tighter uppercase">Xtreme Bond</span>
            </div>
            <p className="text-primary-foreground/40 leading-relaxed font-medium text-xs lg:text-sm">
              The gold standard in bond cleaning. Providing uncompromised quality for Victoria's most prestigious residences and offices since 2019.
            </p>
            <div className="flex gap-3 lg:gap-4">
              {[Instagram, Facebook, Twitter, Linkedin].map((Icon, i) => (
                <div key={i} className="w-10 h-10 lg:w-12 lg:h-12 rounded-[12px] lg:rounded-[14px] bg-white/5 border border-white/5 flex items-center justify-center hover:bg-accent hover:text-white hover:scale-110 transition-all cursor-pointer group">
                  <Icon className="w-4 h-4 lg:w-5 lg:h-5 opacity-60 group-hover:opacity-100 transition-opacity" />
                </div>
              ))}
            </div>
          </div>
          
          <div>
            <h4 className="text-accent font-black mb-6 lg:mb-10 uppercase tracking-[0.3em] text-[10px]">Premium Services</h4>
            <ul className="space-y-4 lg:space-y-6 font-black uppercase text-[10px] lg:text-xs tracking-widest text-primary-foreground/30">
              {["End of Lease Elite", "Luxury Residential", "Commercial Grade", "Sanitization Pro"].map((service) => (
                <li key={service} className="hover:text-white cursor-pointer transition-colors flex items-center group">
                  <span className="w-0 group-hover:w-4 h-[2px] bg-accent mr-0 group-hover:mr-3 transition-all"></span>
                  {service}
                </li>
              ))}
            </ul>
          </div>
          
          <div className="space-y-6 lg:space-y-10">
            <h4 className="text-accent font-black mb-6 lg:mb-10 uppercase tracking-[0.4em] text-[10px]">Headquarters</h4>
            <div className="space-y-6 lg:space-y-8">
              <div className="flex items-start gap-3 lg:gap-4">
                <MapPin className="text-accent shrink-0 w-4 h-4 lg:w-5 lg:h-5" />
                <p className="text-primary-foreground/40 font-medium text-xs lg:text-sm leading-relaxed">
                  Collins Street Elite Center, <br/>Melbourne VIC 3000
                </p>
              </div>
              <div className="flex items-center gap-3 lg:gap-4">
                <Phone className="text-accent shrink-0 w-4 h-4 lg:w-5 lg:h-5" />
                <p className="text-primary-foreground/40 font-medium text-xs lg:text-sm">1800 253 268</p>
              </div>
              <div className="flex items-center gap-3 lg:gap-4">
                <Mail className="text-accent shrink-0 w-4 h-4 lg:w-5 lg:h-5" />
                <p className="text-primary-foreground/40 font-medium text-xs lg:text-sm">hello@xtremebond.com.au</p>
              </div>
            </div>
          </div>
          
          <div className="space-y-6 lg:space-y-10">
            <h4 className="text-accent font-black mb-6 lg:mb-10 uppercase tracking-[0.4em] text-[10px]">Pure Inbox</h4>
            <p className="text-primary-foreground/40 text-xs lg:text-sm font-medium leading-relaxed">Get our weekly cleaning hacks for an immaculate lifestyle.</p>
            <div className="relative group/input">
              <input 
                type="email" 
                placeholder="email@example.com" 
                className="w-full bg-white/5 border border-white/5 rounded-xl lg:rounded-2xl py-4 lg:py-5 pl-6 lg:pl-8 pr-16 focus:ring-1 focus:ring-accent outline-none font-bold text-xs lg:text-sm transition-all"
              />
              <button className="absolute right-2 lg:right-3 top-1/2 -translate-y-1/2 bg-accent text-white p-2.5 lg:p-3 rounded-lg lg:rounded-xl hover:scale-105 transition-transform">
                <ArrowRight className="w-4 h-4 lg:w-5 lg:h-5" />
              </button>
            </div>
          </div>
        </div>
        
        <div className="pt-8 lg:pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 lg:gap-8 text-[8px] lg:text-[10px] font-black uppercase tracking-[0.3em] lg:tracking-[0.4em] text-primary-foreground/20 text-center md:text-left">
          <p>© 2024 Xtreme Bond Cleaners. Established Victoria Excellence.</p>
          <div className="flex flex-wrap justify-center gap-6 lg:gap-12">
            {["Privacy Policy", "Terms of Service", "Cleaner Portal"].map((link) => (
              <span key={link} className="hover:text-white cursor-pointer transition-colors px-2">{link}</span>
            ))}
          </div>
        </div>
      </div>

      {/* Background Decor */}
      <div className="absolute bottom-0 right-0 w-1/3 h-1/3 bg-[radial-gradient(circle_at_bottom_right,rgba(46,204,113,0.03)_0%,transparent_70%)]"></div>
    </footer>
  );
};

export default Footer;
