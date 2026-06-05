import React, { useState, useEffect } from "react";
import { TreeSizeClass, ProximityRiskClass, LeadRequest } from "../types";
import { TREE_SIZE_OPTIONS, PROXIMITY_RISK_OPTIONS, SERVICES_DATA } from "../data/servicesData";
import { Calculator, Shield, HelpCircle, FileText, CheckCircle2, ChevronRight, Send, User, Mail, Phone, MapPin } from "lucide-react";

interface QuoteCalculatorProps {
  preSelectedServiceId: string | null;
  onClearPreSelected: () => void;
  onCreateLead: (lead: LeadRequest) => void;
}

export default function QuoteCalculator({
  preSelectedServiceId,
  onClearPreSelected,
  onCreateLead,
}: QuoteCalculatorProps) {
  // Calculator States
  const [sizeClass, setSizeClass] = useState<TreeSizeClass>("medium");
  const [selectedServices, setSelectedServices] = useState({
    tala: true,
    poda: false,
    destoconado: false,
    recogida: true,
  });
  const [proximityId, setProximityId] = useState<ProximityRiskClass>("none");

  // Booking states
  const [bookingName, setBookingName] = useState("");
  const [bookingEmail, setBookingEmail] = useState("");
  const [bookingPhone, setBookingPhone] = useState("");
  const [bookingAddress, setBookingAddress] = useState("");
  const [bookingNotes, setBookingNotes] = useState("");
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [generatedRefId, setGeneratedRefId] = useState("");

  // Auto-select option if user clicked CTA in ServicesGrid
  useEffect(() => {
    if (preSelectedServiceId) {
      if (preSelectedServiceId === "tala") {
        setSelectedServices((prev) => ({ ...prev, tala: true }));
      } else if (preSelectedServiceId === "poda") {
        setSelectedServices((prev) => ({ ...prev, poda: true }));
      } else if (preSelectedServiceId === "destoconado") {
        setSelectedServices((prev) => ({ ...prev, destoconado: true }));
      }
      onClearPreSelected();
      // Scroll smoothly to this calculator component
      const element = document.getElementById("calculator");
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }
  }, [preSelectedServiceId]);

  // Pricing math calculations
  const sizeOption = TREE_SIZE_OPTIONS.find((s) => s.id === sizeClass) || TREE_SIZE_OPTIONS[1];
  const riskOption = PROXIMITY_RISK_OPTIONS.find((p) => p.id === proximityId) || PROXIMITY_RISK_OPTIONS[0];

  // Base costs for services
  const calculateCosts = () => {
    let baseTala = 0;
    let basePoda = 0;
    let baseDestoconado = 0;
    let baseRecogida = 0;

    if (selectedServices.tala) {
      // Tala cost is sensitive to size and base rate
      baseTala = sizeOption.baseCost * sizeOption.multiplier;
    }
    if (selectedServices.poda) {
      // Pruning is also scaled
      basePoda = 90 * sizeOption.multiplier * 0.7;
    }
    if (selectedServices.destoconado) {
      // Stump grinding is sensitive to size
      baseDestoconado = 80 * (sizeClass === "small" ? 1 : sizeClass === "medium" ? 1.5 : sizeClass === "large" ? 2.5 : 4);
    }
    if (selectedServices.recogida) {
      // Site sweep and foliage recycling
      baseRecogida = 40 * (sizeClass === "small" ? 1 : sizeClass === "medium" ? 1.3 : sizeClass === "large" ? 2.0 : 3.5);
    }

    const subtotalServices = baseTala + basePoda + baseDestoconado + baseRecogida;
    const hazardFee = riskOption.flatFee;
    const totalBeforeTax = subtotalServices + hazardFee;

    // Estimate ranges (high and low thresholds)
    const minEstimate = Math.round(totalBeforeTax * 0.9);
    const maxEstimate = Math.round(totalBeforeTax * 1.15);

    return {
      tala: Math.round(baseTala),
      poda: Math.round(basePoda),
      destoconado: Math.round(baseDestoconado),
      recogida: Math.round(baseRecogida),
      hazard: hazardFee,
      totalBeforeTax: Math.round(totalBeforeTax),
      minEstimate,
      maxEstimate
    };
  };

  const costs = calculateCosts();

  // Handle Form Submission
  const handleSubmitLead = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookingName || !bookingEmail || !bookingPhone || !bookingAddress) {
      alert("Please fill in all mandatory fields in the form.");
      return;
    }

    const refId = "REF-" + Math.floor(100000 + Math.random() * 900000);
    setGeneratedRefId(refId);

    const activeServicesList: string[] = [];
    if (selectedServices.tala) activeServicesList.push("Controlled Felling");
    if (selectedServices.poda) activeServicesList.push("Crown Pruning");
    if (selectedServices.destoconado) activeServicesList.push("Stump Grinding");
    if (selectedServices.recogida) activeServicesList.push("Debris Cleanup & Removal");

    const newLead: LeadRequest = {
      id: refId,
      name: bookingName,
      email: bookingEmail,
      phone: bookingPhone,
      address: bookingAddress,
      treeSize: sizeClass,
      risks: [proximityId],
      selectedServices: activeServicesList,
      totalPriceEstimate: costs.minEstimate, // base estimate point
      dateCreated: new Date().toLocaleDateString("en-US"),
      status: "pending",
      additionalNotes: bookingNotes,
    };

    onCreateLead(newLead);
    setFormSubmitted(true);
  };

  const handleResetForm = () => {
    setFormSubmitted(false);
    setBookingName("");
    setBookingEmail("");
    setBookingPhone("");
    setBookingAddress("");
    setBookingNotes("");
  };

  return (
    <section id="calculator" className="py-20 bg-[#F9FAF7] border-b border-[#E0E5D8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 bg-[#E8EBDD] rounded-full text-[#1B3022] text-xs font-semibold tracking-wider uppercase mb-4 border border-[#D1D8C5]">
            <Calculator className="h-3.5 w-3.5 text-[#8D9977]" />
            <span>Transparent & Automated</span>
          </div>
          <h2 className="font-serif font-normal text-3xl sm:text-4xl text-[#1B3022] tracking-tight mb-4">
            Tree Service Estimator & Calculator
          </h2>
          <p className="font-sans text-[#5A634D] text-sm sm:text-base leading-relaxed">
            Configure your tree dimensions, service needs, and environmental conditions to calculate an instant, highly reliable estimation.
          </p>
        </div>

        {/* Dashboard Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT: Estimator parameters form */}
          <div className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-[32px] border border-[#E0E5D8] shadow-sm space-y-8 text-left">
            
            {/* Step 1: Select Tree Height size */}
            <div>
              <label className="block text-xs font-sans font-bold text-[#8D9977] uppercase tracking-widest mb-3">
                1. Tree Height & Canopy Classification
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {TREE_SIZE_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setSizeClass(opt.id)}
                    className={`p-4 rounded-[20px] border text-left flex flex-col justify-between h-full transition-all cursor-pointer ${
                      sizeClass === opt.id
                        ? "border-[#1B3022] bg-[#E8EBDD]/60 ring-1 ring-[#1B3022]"
                        : "border-[#E0E5D8] hover:border-[#D1D8C5] hover:bg-[#F9FAF7]"
                    }`}
                  >
                    <div>
                      <div className="font-serif text-[#1B3022] text-sm sm:text-base font-bold">
                        {opt.label}
                      </div>
                      <div className="font-sans text-xs text-[#5A634D] mt-1 leading-normal">
                        {opt.heightRange}
                      </div>
                    </div>
                    <div className="font-sans text-xs text-[#1B3022] font-semibold mt-3 bg-[#E8EBDD] inline-block px-2 py-0.5 rounded-full w-max">
                      Multiplier: ×{opt.multiplier.toFixed(1)}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 2: Select Services required */}
            <div>
              <label className="block text-xs font-sans font-bold text-[#8D9977] uppercase tracking-widest mb-3">
                2. Select On-Site Services Required
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <label className="relative flex items-center p-4 rounded-[20px] border border-[#E0E5D8] hover:bg-[#F9FAF7] cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={selectedServices.tala}
                    onChange={(e) => setSelectedServices({ ...selectedServices, tala: e.target.checked })}
                    className="h-5 w-5 rounded border-[#D1D8C5] text-[#1B3022] focus:ring-[#1B3022] mr-3 accent-[#1B3022]"
                  />
                  <div>
                    <div className="font-serif text-[#1B3022] text-sm font-bold">Controlled Large Felling</div>
                    <div className="font-sans text-xs text-[#5A634D]">Progressive safely descent and rigging</div>
                  </div>
                </label>

                <label className="relative flex items-center p-4 rounded-[20px] border border-[#E0E5D8] hover:bg-[#F9FAF7] cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={selectedServices.poda}
                    onChange={(e) => setSelectedServices({ ...selectedServices, poda: e.target.checked })}
                    className="h-5 w-5 rounded border-[#D1D8C5] text-[#1B3022] focus:ring-[#1B3022] mr-3 accent-[#1B3022]"
                  />
                  <div>
                    <div className="font-serif text-[#1B3022] text-sm font-bold">Standard Crown Clean & Prunings</div>
                    <div className="font-sans text-xs text-[#5A634D]">Foliage trimming & dead limb removal</div>
                  </div>
                </label>

                <label className="relative flex items-center p-4 rounded-[20px] border border-[#E0E5D8] hover:bg-[#F9FAF7] cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={selectedServices.destoconado}
                    onChange={(e) => setSelectedServices({ ...selectedServices, destoconado: e.target.checked })}
                    className="h-5 w-5 rounded border-[#D1D8C5] text-[#1B3022] focus:ring-[#1B3022] mr-3 accent-[#1B3022]"
                  />
                  <div>
                    <div className="font-serif text-[#1B3022] text-sm font-bold">Technical Stump Grinding</div>
                    <div className="font-sans text-xs text-[#5A634D]">Powerful hydraulic stump shaving below ground</div>
                  </div>
                </label>

                <label className="relative flex items-center p-4 rounded-[20px] border border-[#E0E5D8] hover:bg-[#F9FAF7] cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={selectedServices.recogida}
                    onChange={(e) => setSelectedServices({ ...selectedServices, recogida: e.target.checked })}
                    className="h-5 w-5 rounded border-[#D1D8C5] text-[#1B3022] focus:ring-[#1B3022] mr-3 accent-[#1B3022]"
                  />
                  <div>
                    <div className="font-serif text-[#1B3022] text-sm font-bold">Debris Cleanup & Sweeps</div>
                    <div className="font-sans text-xs text-[#5A634D]">Full site chipping, recycling, and sweep-up</div>
                  </div>
                </label>
              </div>
            </div>

            {/* Step 3: Proximity safety risk evaluation */}
            <div>
              <label className="block text-xs font-sans font-bold text-[#8D9977] uppercase tracking-widest mb-3">
                3. Risk Profile & Structural Hazards
              </label>
              <div className="space-y-2">
                {PROXIMITY_RISK_OPTIONS.map((risk) => (
                  <label
                    key={risk.id}
                    className={`flex items-start p-3.5 rounded-[18px] border cursor-pointer select-none transition-colors ${
                      proximityId === risk.id
                        ? "border-[#D9C5B2] bg-[#D9C5B2]/10"
                        : "border-[#E0E5D8] hover:bg-[#F9FAF7]"
                    }`}
                  >
                    <input
                      type="radio"
                      name="proximity"
                      value={risk.id}
                      checked={proximityId === risk.id}
                      onChange={() => setProximityId(risk.id)}
                      className="mt-1 mr-3 h-4 w-4 text-[#8D9977] focus:ring-[#8D9977] accent-[#1B3022]"
                    />
                    <div className="text-left">
                      <div className="font-serif text-xs sm:text-sm text-[#1B3022] font-bold">
                        {risk.label} {risk.flatFee > 0 && <span className="text-[#8D9977] font-mono text-xs">(+${risk.flatFee} fee)</span>}
                      </div>
                      <div className="font-sans text-xs text-[#5A634D] mt-0.5 leading-normal">
                        {risk.description}
                      </div>
                    </div>
                  </label>
                ))}
              </div>
            </div>

          </div>

          {/* RIGHT: Price Display & Booking form */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* The Price Box Card */}
            <div className="bg-[#1B3022] text-[#F9FAF7] rounded-[32px] p-6 sm:p-8 shadow-md border border-transparent text-left relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#8D9977]/15 rounded-full blur-3xl" />
              
              <div className="flex items-center space-x-2 text-[#D1D8C5] text-xs tracking-wider uppercase mb-4 font-bold">
                <FileText className="h-4 w-4 text-[#8D9977]" />
                <span>Suggested Cost Sheet</span>
              </div>

              {/* Range block */}
              <div className="space-y-1 mb-6">
                <div className="text-[#D1D8C5] text-xs font-sans">Estimated Cost Range (Taxes Included):</div>
                <div className="flex items-baseline space-x-2">
                  <span className="font-serif font-normal text-3xl sm:text-4xl text-[#E8EBDD]">
                    ${costs.minEstimate}
                  </span>
                  <span className="text-[#8D9977] font-serif text-sm font-medium">to</span>
                  <span className="font-serif font-normal text-3xl sm:text-4xl text-white">
                    ${costs.maxEstimate}
                  </span>
                </div>
                <div className="text-[10px] text-[#A3AF97] font-sans mt-1">
                  *This suggestion represents a reliable algorithmic estimate, not a binding final quote.
                </div>
              </div>

              {/* Itemized list details */}
              <div className="border-t border-[#2D4536] pt-4 space-y-2.5 text-xs font-sans">
                {selectedServices.tala && (
                  <div className="flex justify-between text-[#D1D8C5]">
                    <span>Felling rate ({sizeOption.label}):</span>
                    <span className="font-mono text-[#F9FAF7]">${costs.tala}</span>
                  </div>
                )}
                {selectedServices.poda && (
                  <div className="flex justify-between text-[#D1D8C5]">
                    <span>Crown & Sanitary Trimming:</span>
                    <span className="font-mono text-[#F9FAF7]">${costs.poda}</span>
                  </div>
                )}
                {selectedServices.destoconado && (
                  <div className="flex justify-between text-[#D1D8C5]">
                    <span>Stump Grinding Shave:</span>
                    <span className="font-mono text-[#F9FAF7]">${costs.destoconado}</span>
                  </div>
                )}
                {selectedServices.recogida && (
                  <div className="flex justify-between text-[#D1D8C5]">
                    <span>Foliage Cleanup & Removal:</span>
                    <span className="font-mono text-[#F9FAF7]">${costs.recogida}</span>
                  </div>
                )}
                {costs.hazard > 0 && (
                  <div className="flex justify-between text-[#D9C5B2] font-semibold">
                    <span>Surrounding Hazards Fee:</span>
                    <span className="font-mono">${costs.hazard}</span>
                  </div>
                )}
                
                <div className="border-t border-[#2D4536] pt-3 flex justify-between text-[#A3AF97] text-[11px]">
                  <span>Subtotal:</span>
                  <span className="font-mono">${costs.totalBeforeTax}</span>
                </div>
                <div className="flex justify-between text-[#A3AF97] text-[11px]">
                  <span>State Taxes & Fees:</span>
                  <span className="font-mono">Included</span>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-[#2D4536] flex items-center space-x-2 text-[10px] text-[#D1D8C5] bg-[#2D4536]/40 p-3 rounded-[16px]">
                <Shield className="h-4 w-4 text-[#8D9977] shrink-0" />
                <span>Our certified arborists schedule on-site verification visits prior to final contracting.</span>
              </div>
            </div>

            {/* Quick Booking Request Form Box */}
            <div className="bg-white rounded-[32px] p-6 sm:p-8 border border-[#E0E5D8] shadow-sm text-left">
              {!formSubmitted ? (
                <form onSubmit={handleSubmitLead} className="space-y-4">
                  <h3 className="font-serif text-[#1B3022] text-xl font-bold">
                    Schedule Free Assessment
                  </h3>
                  <p className="font-sans text-[#5A634D] text-xs leading-normal mb-4">
                    Fill out the scheduling form to book a free, no-obligation site diagnostic and exact written estimate.
                  </p>

                  <div className="space-y-3.5 text-xs font-sans">
                    
                    {/* Name input */}
                    <div>
                      <label className="block text-[#1B3022] font-bold mb-1">Full Name *</label>
                      <div className="relative">
                        <User className="absolute left-3 top-3 h-4 w-4 text-[#8D9977]" />
                        <input
                          type="text"
                          required
                          placeholder="John Doe"
                          value={bookingName}
                          onChange={(e) => setBookingName(e.target.value)}
                          className="w-full pl-9 pr-4 py-2.5 bg-[#F9FAF7] border border-[#D1D8C5] rounded-full focus:outline-none focus:border-[#1B3022] focus:bg-white text-sm"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {/* Email input */}
                      <div>
                        <label className="block text-[#1B3022] font-bold mb-1">Email Address *</label>
                        <div className="relative">
                          <Mail className="absolute left-3 top-3 h-4 w-4 text-[#8D9977]" />
                          <input
                            type="email"
                            required
                            placeholder="john.doe@example.com"
                            value={bookingEmail}
                            onChange={(e) => setBookingEmail(e.target.value)}
                            className="w-full pl-9 pr-4 py-2.5 bg-[#F9FAF7] border border-[#D1D8C5] rounded-full focus:outline-none focus:border-[#1B3022] focus:bg-white text-sm"
                          />
                        </div>
                      </div>

                      {/* Phone input */}
                      <div>
                        <label className="block text-[#1B3022] font-bold mb-1">Phone Number *</label>
                        <div className="relative">
                          <Phone className="absolute left-3 top-3 h-4 w-4 text-[#8D9977]" />
                          <input
                            type="tel"
                            required
                            placeholder="(555) 019-2834"
                            value={bookingPhone}
                            onChange={(e) => setBookingPhone(e.target.value)}
                            className="w-full pl-9 pr-4 py-2.5 bg-[#F9FAF7] border border-[#D1D8C5] rounded-full focus:outline-none focus:border-[#1B3022] focus:bg-white text-sm"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Address input */}
                    <div>
                      <label className="block text-[#1B3022] font-bold mb-1">Full Address / Location *</label>
                      <div className="relative">
                        <MapPin className="absolute left-3 top-3 h-4 w-4 text-[#8D9977]" />
                        <input
                          type="text"
                          required
                          placeholder="742 Evergreen Terrace, Dallas, TX"
                          value={bookingAddress}
                          onChange={(e) => setBookingAddress(e.target.value)}
                          className="w-full pl-9 pr-4 py-2.5 bg-[#F9FAF7] border border-[#D1D8C5] rounded-full focus:outline-none focus:border-[#1B3022] focus:bg-white text-sm"
                        />
                      </div>
                    </div>

                    {/* Additional Notes area */}
                    <div>
                      <label className="block text-[#1B3022] font-bold mb-1">Special Instructions / Site Notes</label>
                      <textarea
                        rows={2}
                        placeholder="e.g., Tree leans heavily over the garage rooftop..."
                        value={bookingNotes}
                        onChange={(e) => setBookingNotes(e.target.value)}
                        className="w-full px-4 py-2.5 bg-[#F9FAF7] border border-[#D1D8C5] rounded-[16px] focus:outline-none focus:border-[#1B3022] focus:bg-white text-sm"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center space-x-2 py-3.5 bg-[#1B3022] hover:bg-[#2D4536] active:bg-[#1B3022] text-[#F9FAF7] rounded-full font-sans font-bold text-xs uppercase tracking-widest shadow-sm transition-all cursor-pointer"
                  >
                    <Send className="h-4 w-4 text-[#8D9977]" />
                    <span>Schedule Free Assessment</span>
                  </button>
                </form>
              ) : (
                <div className="py-6 text-center space-y-4">
                  <div className="w-12 h-12 bg-[#E8EBDD] text-[#1B3022] rounded-full flex items-center justify-center mx-auto">
                    <CheckCircle2 className="h-6 w-6 text-[#8D9977]" />
                  </div>
                  <div className="space-y-1">
                    <h4 className="font-serif text-[#1B3022] text-lg font-bold">Assessment Successfully Booked!</h4>
                    <p className="font-sans text-[#5A634D] text-xs max-w-sm mx-auto leading-normal">
                      We have registered your site request. A local representative of Tree Services Experts will call you within two business hours.
                    </p>
                  </div>

                  <div className="bg-[#E8EBDD] p-3 rounded-full border border-[#D1D8C5] inline-block font-mono text-xs text-[#1B3022] px-5">
                    Reference LinkID: <span className="font-bold">{generatedRefId}</span>
                  </div>

                  <div className="pt-2">
                    <button
                      onClick={handleResetForm}
                      className="text-xs font-sans font-bold uppercase tracking-wider text-[#1B3022] hover:text-[#2D4536] cursor-pointer underline"
                    >
                      Calculate Another Tree
                    </button>
                  </div>
                </div>
              )}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
