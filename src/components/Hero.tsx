import React from "react";
import { Trees, ShieldCheck, Sparkles, Brain, Phone, ArrowDown } from "lucide-react";

interface HeroProps {
  onScrollToSection: (elementId: string) => void;
}

export default function Hero({ onScrollToSection }: HeroProps) {
  return (
    <div className="relative overflow-hidden bg-[#F9FAF7] text-[#1B3022] py-20 lg:py-28 border-b border-[#E0E5D8]">
      {/* Background decoration with subtle forest textures */}
      <div className="absolute inset-0 z-0 opacity-[0.06] select-none pointer-events-none">
        <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none" stroke="currentColor">
          <path d="M0,80 C30,90 60,70 100,80 L100,100 L0,100 Z" fill="currentColor" />
          <path d="M0,50 C40,40 70,80 100,60" strokeWidth="0.5" fill="none" />
        </svg>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Premium Georgia Typography & Copy */}
          <div className="lg:col-span-7 space-y-6 lg:space-y-8 text-left">
            <span className="text-[#8D9977] font-bold uppercase tracking-[0.2em] text-xs block">
              Certified Arborists • ISA Certified
            </span>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl leading-[1.1] font-normal tracking-tight text-[#1B3022] font-serif">
              Precision <span className="italic font-light text-[#8D9977]">Care</span> for your Trees.
            </h1>

            <p className="font-sans text-sm sm:text-base lg:text-lg text-[#5A634D] max-w-2xl leading-relaxed">
              We preserve the health and beauty of your tree landscape through professional technical pruning, large-scale tree removal, and eco-friendly pest control, backed by our **TreeDoctor AI diagnostic system**.
            </p>

            {/* Quick stats grid corresponding to Bento boxes */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-2">
              <div className="bg-[#E8EBDD] p-5 rounded-[24px] flex flex-col justify-between text-[#1B3022] transition-transform hover:-translate-y-0.5">
                <span className="text-2xl sm:text-3xl font-serif font-medium text-[#1B3022]">98%</span>
                <span className="text-[10px] uppercase font-bold tracking-wider text-[#5A634D] mt-2">Customer Retention</span>
              </div>
              <div className="bg-[#D9C5B2] p-5 rounded-[24px] flex flex-col justify-between text-[#1B3022] transition-transform hover:-translate-y-0.5">
                <div className="w-6 h-6 bg-[#1B3022] rounded-full mb-2 flex items-center justify-center">
                  <Trees className="h-3 w-3 text-[#F9FAF7]" />
                </div>
                <span className="text-xs font-bold text-[#1B3022] leading-tight mt-1">Safe & Controlled Strategy</span>
              </div>
              <div className="hidden sm:flex bg-[#8D9977] p-5 rounded-[24px] flex-col justify-between text-[#F9FAF7] transition-transform hover:-translate-y-0.5">
                <span className="text-xl sm:text-2xl font-semibold font-mono tracking-tighter">$3.5M</span>
                <span className="text-[10px] uppercase tracking-wider text-[#F9FAF7]/90 mt-2">Liability Insurance Coverage</span>
              </div>
            </div>

            {/* Premium Pill Actions */}
            <div className="flex flex-col sm:flex-row gap-3 pt-4">
              <button
                onClick={() => onScrollToSection("calculator")}
                className="inline-flex items-center justify-center space-x-2 px-8 py-3.5 bg-[#1B3022] hover:bg-[#2D4536] text-[#F9FAF7] font-sans font-bold text-xs uppercase tracking-widest rounded-full transition-all duration-300 shadow-sm cursor-pointer"
              >
                <Sparkles className="h-4 w-4 text-[#8D9977]" />
                <span>Estimate Form</span>
              </button>

              <button
                onClick={() => onScrollToSection("treedoctor")}
                className="inline-flex items-center justify-center space-x-2 px-8 py-3.5 bg-[#F9FAF7] hover:bg-[#E8EBDD]/60 text-[#1B3022] font-sans font-bold text-xs uppercase tracking-widest rounded-full border-2 border-[#1B3022] transition-all duration-300 cursor-pointer"
              >
                <Brain className="h-4 w-4 text-[#8D9977]" />
                <span>Diagnose with AI</span>
              </button>
            </div>
          </div>

          {/* Right Column: Beautiful Bento Visual Highlight Card */}
          <div className="lg:col-span-5 h-full flex items-center justify-center">
            <div className="w-full bg-[#E8EBDD] rounded-[42px] border border-[#D1D8C5] p-8 relative overflow-hidden transition-all duration-300 hover:shadow-md flex flex-col justify-between min-h-[350px]">
              
              {/* Top design icon identifier */}
              <div className="flex justify-between items-start mb-6 w-full">
                <div className="w-12 h-12 bg-[#1B3022] rounded-full flex items-center justify-center text-[#F9FAF7]">
                  <Trees className="h-5 w-5 text-[#8D9977]" />
                </div>
                <div className="px-3 py-1 bg-[#1B3022]/10 rounded-full text-[#1B3022] font-semibold text-[10px] uppercase tracking-wider">
                  Free Inspection
                </div>
              </div>

              {/* Central textual value */}
              <div className="space-y-3 text-left">
                <span className="text-[#8D9977] text-xs font-bold uppercase tracking-wider block">Active Project</span>
                <h3 className="text-2xl font-serif text-[#1B3022] leading-tight">
                  Oak Restoration & Preservation in Historic Estates
                </h3>
                <p className="text-[#5A634D] text-xs font-sans leading-relaxed">
                  Advanced root preservation treatments and preventive removals using high-reach cranes and controlled rigging gear.
                </p>
              </div>

              {/* Bottom section element */}
              <div className="pt-6 mt-6 border-t border-[#D1D8C5] flex items-center justify-between">
                <div className="flex items-center space-x-2 text-[#5A634D] text-xs">
                  <Phone className="h-3.5 w-3.5 text-[#8D9977]" />
                  <span className="font-semibold uppercase tracking-wider text-[10px]">Hotline / Guard:</span>
                </div>
                <span className="font-mono text-sm sm:text-base font-extrabold text-[#1B3022]">
                  +34 900 838 123
                </span>
              </div>

            </div>
          </div>

        </div>

        {/* Scroll indicator prompt */}
        <div className="flex justify-center pt-16">
          <button
            onClick={() => onScrollToSection("services")}
            className="flex flex-col items-center space-y-1 text-[#5A634D] hover:text-[#1B3022] transition-colors cursor-pointer group"
          >
            <span className="text-[10px] font-sans font-bold tracking-widest uppercase">Explore Solutions</span>
            <ArrowDown className="h-4 w-4 text-[#8D9977] animate-bounce" />
          </button>
        </div>
      </div>
    </div>
  );
}
