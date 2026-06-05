import React, { useState } from "react";
import { Trees, ClipboardList, Sparkles, PhoneCall } from "lucide-react";

interface NavbarProps {
  onOpenLeadsPanel: () => void;
  activeLeadsCount: number;
}

export default function Navbar({ onOpenLeadsPanel, activeLeadsCount }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: "Professional Services", href: "#services" },
    { name: "Interactive Estimator", href: "#calculator" },
    { name: "AI Assistant", href: "#treedoctor" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-[#F9FAF7]/90 backdrop-blur-md border-b border-[#E0E5D8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo Brand with Natural Tones details */}
          <a href="#" className="flex items-center space-x-2.5 group">
            <div className="bg-[#1B3022] group-hover:bg-[#2D4536] text-[#F9FAF7] p-2.5 rounded-full transition-all duration-300 shadow-sm">
              <Trees className="h-5 w-5" id="nav-logo-icon" />
            </div>
            <span className="font-serif font-bold text-xl tracking-tight text-[#1B3022] group-hover:text-[#2D4536] transition-colors uppercase">
              Tree Services <span className="text-[#8D9977] font-sans font-medium text-xs tracking-widest lowercase">Experts</span>
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8 items-center">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-sans font-semibold text-xs tracking-widest text-[#5A634D] hover:text-[#1B3022] uppercase transition-colors duration-200"
              >
                {link.name}
              </a>
            ))}

            {/* Leads Toggle Button */}
            <button
              onClick={onOpenLeadsPanel}
              className="relative flex items-center space-x-1.5 px-3.5 py-2 rounded-full bg-[#E8EBDD]/70 hover:bg-[#D1D8C5]/80 text-[#1B3022] font-sans font-bold text-xs tracking-wider uppercase transition-all cursor-pointer border border-[#D1D8C5]"
              title="My saved requests"
            >
              <ClipboardList className="h-4 w-4" />
              <span>My Estimates</span>
              {activeLeadsCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-[#8D9977] text-white text-[10px] font-bold w-4.5 h-4.5 rounded-full flex items-center justify-center animate-pulse">
                  {activeLeadsCount}
                </span>
              )}
            </button>

            {/* Quick Consultation CTA */}
            <a
              href="#calculator"
              className="flex items-center space-x-1.5 px-6 py-2.5 bg-[#1B3022] hover:bg-[#2D4536] text-[#F9FAF7] font-sans font-bold text-xs uppercase tracking-widest rounded-full transition-all duration-300 shadow-sm hover:shadow"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#8D9977]" />
              <span>Estimate Tool</span>
            </a>
          </nav>

          {/* Mobile menu button */}
          <div className="flex md:hidden items-center space-x-4">
            <button
              onClick={onOpenLeadsPanel}
              className="relative p-2.5 rounded-full bg-[#E8EBDD] text-[#1B3022] border border-[#D1D8C5]"
            >
              <ClipboardList className="h-4 w-4" />
              {activeLeadsCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#8D9977] text-white text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {activeLeadsCount}
                </span>
              )}
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-[#1B3022] hover:text-[#2D4536] focus:outline-none"
            >
              <MenuToggle isOpen={mobileMenuOpen} />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#F9FAF7] border-b border-[#E0E5D8] fade-in-up">
          <div className="px-4 pt-2 pb-6 space-y-2">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2.5 rounded-xl text-[#1B3022] hover:bg-[#E8EBDD]/60 font-sans font-semibold text-sm transition-colors uppercase tracking-wider"
              >
                {link.name}
              </a>
            ))}
            <div className="pt-4 border-t border-[#E0E5D8] flex flex-col space-y-3">
              <a
                href="#calculator"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full flex items-center justify-center space-x-2 px-6 py-3 bg-[#1B3022] text-[#F9FAF7] font-sans font-bold text-xs uppercase tracking-widest rounded-full"
              >
                <Sparkles className="h-4 w-4 text-[#8D9977]" />
                <span>Estimate Tool</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

function MenuToggle({ isOpen }: { isOpen: boolean }) {
  return (
    <svg className="h-6 w-6" stroke="currentColor" fill="none" viewBox="0 0 24 24">
      {isOpen ? (
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
      ) : (
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
      )}
    </svg>
  );
}
