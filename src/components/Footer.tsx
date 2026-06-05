import React from "react";
import { Trees, Shield, Sparkles, Mail, Phone, MapPin, Clock } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="contact" className="bg-[#1B3022] text-[#F9FAF7] pt-16 pb-8 border-t border-[#2D4536] font-sans text-left">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          
          {/* Brand Info segment */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2.5">
              <div className="bg-[#2D4536] text-[#F9FAF7] p-2.5 rounded-full">
                <Trees className="h-5 w-5" />
              </div>
              <span className="font-serif font-bold text-xl text-white tracking-tight uppercase">
                Tree Services <span className="text-[#8D9977] font-sans font-medium text-xs tracking-widest lowercase">Experts</span>
              </span>
            </div>
            <p className="text-xs text-[#D1D8C5] leading-relaxed max-w-sm">
              National leaders in professional large-scale tree removal utilizing precision climbing and rigging technology, crown pruning, and smart AI phytosanitary diagnosis.
            </p>
            <div className="flex space-x-3.5 pt-2">
              {/* Trust/Seal indicators */}
              <div className="border border-[#2D4536] bg-[#2D4536]/40 p-1.5 px-2.5 rounded-full text-[9px] font-sans uppercase tracking-wider text-[#E8EBDD] shrink-0 font-semibold">
                ISA Member
              </div>
              <div className="border border-[#2D4536] bg-[#2D4536]/40 p-1.5 px-2.5 rounded-full text-[9px] font-sans uppercase tracking-wider text-[#E8EBDD] shrink-0 font-semibold">
                ETW Certified
              </div>
            </div>
          </div>

          {/* Quick links of categories */}
          <div className="space-y-4">
            <h4 className="font-serif text-[#D9C5B2] text-xs uppercase tracking-widest">Core Services</h4>
            <ul className="space-y-2 text-xs">
              <li><a href="#services" className="text-[#D1D8C5] hover:text-[#F9FAF7] transition-colors">• Controlled Felling & Rigging</a></li>
              <li><a href="#services" className="text-[#D1D8C5] hover:text-[#F9FAF7] transition-colors">• Health & Canopy Crown Pruning</a></li>
              <li><a href="#services" className="text-[#D1D8C5] hover:text-[#F9FAF7] transition-colors">• Stump Grinding & Root Extraction</a></li>
              <li><a href="#services" className="text-[#D1D8C5] hover:text-[#F9FAF7] transition-colors">• Technical Endotherapy Micro-Injections</a></li>
              <li><a href="#services" className="text-[#D1D8C5] hover:text-[#F9FAF7] transition-colors">• 24/7 Emergency Tree Cleanups</a></li>
            </ul>
          </div>

          {/* Support and Operations area */}
          <div className="space-y-4">
            <h4 className="font-serif text-[#D9C5B2] text-xs uppercase tracking-widest">Office & Dispatch</h4>
            <ul className="space-y-3.5 text-xs text-[#D1D8C5]">
              <li className="flex items-start space-x-2.5">
                <Clock className="h-4 w-4 text-[#8D9977] shrink-0 mt-0.5" />
                <div>
                  <div className="font-bold text-white">General Support Hours:</div>
                  <div className="text-[11px] mt-0.5">Monday to Saturday: 8:30 AM - 8:30 PM</div>
                </div>
              </li>
              <li className="flex items-start space-x-2.5">
                <Shield className="h-4 w-4 text-[#8D9977] shrink-0 mt-0.5" />
                <div>
                  <div className="font-bold text-white">Tree Emergencies:</div>
                  <div className="text-[11px] mt-0.5 text-rose-300 font-semibold flex items-center animate-pulse">
                    ● Emergency Dispatch Hotline 24/7/365
                  </div>
                </div>
              </li>
            </ul>
          </div>

          {/* Direct channels and Contact */}
          <div className="space-y-4">
            <h4 className="font-serif text-[#D9C5B2] text-xs uppercase tracking-widest">Direct Channels</h4>
            <ul className="space-y-3.5 text-xs text-[#D1D8C5]">
              <li className="flex items-center space-x-2.5">
                <Phone className="h-4 w-4 text-[#8D9977] shrink-0" />
                <span className="font-sans text-white font-bold">+1 (800) 555-8733</span>
              </li>
              <li className="flex items-center space-x-2.5">
                <Mail className="h-4 w-4 text-[#8D9977] shrink-0" />
                <span className="hover:text-white transition-colors">info@tree-services-experts.pro</span>
              </li>
              <li className="flex items-start space-x-2.5">
                <MapPin className="h-4 w-4 text-[#8D9977] shrink-0 mt-0.5" />
                <span>Operational HQ: Tree Experts Plaza, Dallas Metroplex, USA</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Service locations disclaimer */}
        <div className="border-t border-[#2D4536] py-6 text-xs text-[#A3AF97] hover:text-[#D1D8C5] transition-colors text-center">
          <div className="flex flex-wrap gap-x-2.5 gap-y-1 justify-center leading-relaxed">
            <span className="font-bold text-white">Regions with Active Technical Units:</span>
            <span>Texas</span>•<span>California</span>•<span>Florida</span>•<span>New York</span>•<span>Illinois</span>•<span>Georgia</span>•<span>North Carolina</span>•<span>Ohio</span>•<span>Washington</span>•<span>Colorado</span>•<span>Arizona</span>•<span>Oregon</span>
          </div>
        </div>

        {/* Legal copyright footer */}
        <div className="border-t border-[#2D4536]/40 pt-6 flex flex-col sm:flex-row items-center justify-between text-[11px] text-[#A3AF97]">
          <div>
            &copy; {currentYear} Tree Services Experts Professional Arbor Care. All rights reserved.
          </div>
          <div className="flex space-x-4 mt-3 sm:mt-0">
            <a href="#services" className="hover:underline">Legal Disclaimer</a>
            <a href="#services" className="hover:underline">Privacy Policy</a>
            <a href="#services" className="hover:underline">Cookie Settings</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
