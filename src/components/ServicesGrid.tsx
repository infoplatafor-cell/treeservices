import React, { useState } from "react";
import { SERVICES_DATA } from "../data/servicesData";
import { ServiceItem } from "../types";
import * as LucideIcons from "lucide-react";
import { Info, HelpCircle, ArrowRight, ShieldCheck, Clock, Layers, Sparkles } from "lucide-react";

interface ServicesGridProps {
  onSelectService: (serviceId: string) => void;
}

export default function ServicesGrid({ onSelectService }: ServicesGridProps) {
  const [selectedSpec, setSelectedSpec] = useState<ServiceItem | null>(null);

  // Dynamic Icon loader helper
  const renderIcon = (iconName: string) => {
    const IconComponent = (LucideIcons as any)[iconName] || LucideIcons.Trees;
    return <IconComponent className="h-6 w-6 text-emerald-600" />;
  };

  return (
    <section id="services" className="py-20 bg-[#F9FAF7] border-t border-[#E0E5D8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 bg-[#E8EBDD] border border-[#D1D8C5] rounded-full text-[#1B3022] text-xs font-semibold tracking-wider uppercase mb-4">
            <Sparkles className="h-3 w-3 text-[#8D9977]" />
            <span>Our Technical Specialties</span>
          </div>
          <h2 className="font-serif font-normal text-3xl sm:text-4xl text-[#1B3022] tracking-tight mb-4">
            Professional Tree Services & Arboricultural Care
          </h2>
          <p className="font-sans text-[#5A634D] text-sm sm:text-base leading-relaxed">
            We handle highly complex operations where others cannot reach. State-of-the-art machinery, ISA-certified safety protocols, and deeply trained technical arborists.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES_DATA.map((service) => (
            <div
              key={service.id}
              className="bg-white rounded-[32px] border border-[#E0E5D8] shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 flex flex-col overflow-hidden group"
            >
              <div className="p-6 sm:p-8 flex-grow flex flex-col justify-between space-y-6">
                <div>
                  {/* Icon & Heading */}
                  <div className="flex justify-between items-start mb-4">
                    <div className="p-3 bg-[#E8EBDD] group-hover:bg-[#D1D8C5]/50 rounded-[18px] border border-transparent transition-all">
                      {React.cloneElement(renderIcon(service.iconName), { className: "h-5 w-5 text-[#1B3022]" })}
                    </div>
                    {service.id === "emergencia" && (
                      <span className="bg-[#D9C5B2] text-[#1B3022] text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider animate-pulse">
                        24/7 Urgent
                      </span>
                    )}
                  </div>

                  <h3 className="font-serif font-normal text-xl text-[#1B3022] group-hover:text-[#2D4536] transition-colors mb-2.5">
                    {service.title}
                  </h3>

                  <p className="font-sans text-[#5A634D] text-xs sm:text-sm leading-relaxed mb-6">
                    {service.shortDescription}
                  </p>

                  {/* Highlights Bullet-points */}
                  <ul className="space-y-2 mb-6">
                    {service.benefits.slice(0, 3).map((benefit, idx) => (
                      <li key={idx} className="flex items-start text-xs text-[#5A634D] font-sans">
                        <span className="text-[#8D9977] mr-2 uppercase font-extrabold shrink-0">✓</span>
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Card footer details & trigger buttons */}
                <div className="pt-4 border-t border-[#E0E5D8] flex flex-col space-y-3">
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="text-[#5A634D] font-sans font-semibold">Estimated Price:</span>
                    <span className="text-[#1B3022] font-bold bg-[#E8EBDD]/60 px-2.5 py-1 rounded-full border border-[#D1D8C5]">
                      From ${service.basePrice} / {service.priceUnit}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2 pt-2">
                    <button
                      onClick={() => setSelectedSpec(service)}
                      className="inline-flex items-center justify-center space-x-1.5 py-2.5 px-3 bg-[#E8EBDD]/70 hover:bg-[#D1D8C5]/80 text-[#1B3022] rounded-full font-sans font-bold text-[10px] uppercase tracking-wider transition-colors cursor-pointer"
                    >
                      <Info className="h-3.5 w-3.5 text-[#8D9977]" />
                      <span>Learn More</span>
                    </button>

                    <button
                      onClick={() => onSelectService(service.id)}
                      className="inline-flex items-center justify-center space-x-1.5 py-2.5 px-3 bg-[#1B3022] hover:bg-[#2D4536] text-[#F9FAF7] rounded-full font-sans font-bold text-[10px] uppercase tracking-wider transition-all cursor-pointer"
                    >
                      <span>Add</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

              </div>
            </div>
          ))}
        </div>

        {/* Informative Security Disclaimer */}
        <div className="mt-16 bg-[#E8EBDD] border border-[#D1D8C5] rounded-[40px] p-6 sm:p-8 flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="flex items-start space-x-4">
            <div className="bg-[#1B3022] text-[#F9FAF7] p-3 rounded-full mt-1 self-start">
              <HelpCircle className="h-6 w-6 text-[#8D9977]" />
            </div>
            <div className="text-left">
              <h4 className="font-serif text-[#1B3022] text-lg">Unsure what care your tree requires?</h4>
              <p className="font-sans text-[#5A634D] text-sm mt-1 max-w-3xl leading-relaxed">
                Use our innovative <span className="text-[#1B3022] font-semibold cursor-pointer underline hover:text-[#2D4536]" onClick={() => {
                  const el = document.getElementById("treedoctor");
                  if (el) el.scrollIntoView({ behavior: "smooth" });
                }}>Artificial Intelligence Assistant (TreeDoctor AI)</span>. Upload a photo of the symptoms or describe the trunk or pest details for an immediate diagnosis.
              </p>
            </div>
          </div>
          <button
            onClick={() => {
              const el = document.getElementById("treedoctor");
              if (el) el.scrollIntoView({ behavior: "smooth" });
            }}
            className="flex-shrink-0 inline-flex items-center space-x-2 px-6 py-3.5 bg-[#1B3022] hover:bg-[#2D4536] text-[#F9FAF7] rounded-full font-sans font-bold text-xs uppercase tracking-widest transition-all cursor-pointer shadow-sm"
          >
            <span>Try TreeDoctor AI</span>
            <ArrowRight className="h-4 w-4 text-[#8D9977]" />
          </button>
        </div>

      </div>

      {/* Interactive Detail Modal / Dialog */}
      {selectedSpec && (
        <div className="fixed inset-0 z-50 bg-[#1B3022]/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-[#F9FAF7] rounded-[40px] max-w-2xl w-full max-h-[85vh] overflow-y-auto shadow-2xl border border-[#E0E5D8] flex flex-col text-[#1B3022]">
            
            {/* Modal Header */}
            <div className="p-6 sm:p-8 border-b border-[#E0E5D8] flex justify-between items-start">
              <div className="flex items-center space-x-3.5">
                <div className="p-3.5 bg-[#E8EBDD] rounded-full text-[#1B3022]">
                  {React.cloneElement(renderIcon(selectedSpec.iconName), { className: "h-5 w-5 text-[#1B3022]" })}
                </div>
                <div className="text-left">
                  <h3 className="font-serif text-xl sm:text-2xl text-[#1B3022]">
                    {selectedSpec.title}
                  </h3>
                  <p className="text-xs text-[#5A634D] font-sans">Professional Protocol Details • ISA</p>
                </div>
              </div>
              <button
                onClick={() => setSelectedSpec(null)}
                className="p-2 rounded-full hover:bg-[#E8EBDD] text-[#1B3022] transition-colors cursor-pointer"
              >
                <LucideIcons.X className="h-5 w-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 sm:p-8 space-y-6 flex-grow overflow-y-auto">
              <div className="text-left animate-fade-in">
                <h4 className="font-sans font-bold text-xs uppercase tracking-widest text-[#8D9977] mb-2">Overview</h4>
                <p className="font-sans text-[#5A634D] text-sm leading-relaxed">
                  {selectedSpec.longDescription}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 text-left">
                <div className="flex items-center space-x-3 bg-white p-4 border border-[#E0E5D8] rounded-[24px]">
                  <Clock className="h-5 w-5 text-[#8D9977]" />
                  <div>
                    <div className="text-[10px] text-[#5A634D] font-sans font-bold uppercase tracking-wider">Duration:</div>
                    <div className="text-sm font-bold text-[#1B3022]">{selectedSpec.duration}</div>
                  </div>
                </div>
                <div className="flex items-center space-x-3 bg-white p-4 border border-[#E0E5D8] rounded-[24px]">
                  <ShieldCheck className="h-5 w-5 text-[#8D9977]" />
                  <div>
                    <div className="text-[10px] text-[#5A634D] font-sans font-bold uppercase tracking-wider">Safety:</div>
                    <div className="text-sm font-bold text-[#1B3022]">Certified ISO / EN-358</div>
                  </div>
                </div>
              </div>

              <div className="text-left">
                <h4 className="font-sans font-bold text-xs uppercase tracking-widest text-[#8D9977] mb-3">Key Benefits</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {selectedSpec.benefits.map((benefit, idx) => (
                    <div key={idx} className="flex items-start space-x-2 text-xs sm:text-sm text-[#5A634D] font-sans">
                      <span className="text-[#8D9977] font-bold">✓</span>
                      <span>{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="p-6 bg-[#E8EBDD] border-t border-[#E0E5D8] rounded-b-[40px] flex justify-end space-x-3">
              <button
                onClick={() => setSelectedSpec(null)}
                className="px-5 py-2.5 text-xs uppercase tracking-widest font-sans font-bold text-[#5A634D] hover:text-[#1B3022] cursor-pointer"
              >
                Close
              </button>
              <button
                onClick={() => {
                  onSelectService(selectedSpec.id);
                  setSelectedSpec(null);
                }}
                className="px-6 py-2.5 bg-[#1B3022] hover:bg-[#2D4536] text-[#F9FAF7] rounded-full font-sans font-bold text-xs uppercase tracking-widest transition-all cursor-pointer shadow-sm"
              >
                Select
              </button>
            </div>

          </div>
        </div>
      )}

    </section>
  );
}
