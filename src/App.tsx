import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ServicesGrid from "./components/ServicesGrid";
import QuoteCalculator from "./components/QuoteCalculator";
import TreeDoctorAI from "./components/TreeDoctorAI";
import ServiceMap from "./components/ServiceMap";
import LeadPanel from "./components/LeadPanel";
import Footer from "./components/Footer";
import { LeadRequest } from "./types";
import { Trees, ShieldAlert, BadgeInfo, CheckCircle } from "lucide-react";

export default function App() {
  const [leads, setLeads] = useState<LeadRequest[]>([]);
  const [isLeadsPanelOpen, setIsLeadsPanelOpen] = useState(false);
  const [preSelectedServiceId, setPreSelectedServiceId] = useState<string | null>(null);

  // Load leads securely from localStorage on mount
  useEffect(() => {
    try {
      const storedLeads = localStorage.getItem("tree_services_leads");
      if (storedLeads) {
        setLeads(JSON.parse(storedLeads));
      }
    } catch (error) {
      console.error("Failed to load local lead schedules:", error);
    }
  }, []);

  // Save leads to localStorage on update
  const saveLeadsToStorage = (updatedLeads: LeadRequest[]) => {
    try {
      localStorage.setItem("tree_services_leads", JSON.stringify(updatedLeads));
      setLeads(updatedLeads);
    } catch (error) {
      console.error("Failed to persist lead schedules:", error);
    }
  };

  // Select service from the grid, which redirects and highlights inside the calculator
  const handleSelectService = (serviceId: string) => {
    setPreSelectedServiceId(serviceId);
  };

  const handleClearPreSelected = () => {
    setPreSelectedServiceId(null);
  };

  // Add a new quote lead schedule
  const handleCreateLead = (lead: LeadRequest) => {
    const updatedLeads = [lead, ...leads];
    saveLeadsToStorage(updatedLeads);
  };

  // Delete specific lead item
  const handleDeleteLead = (leadId: string) => {
    const updatedLeads = leads.filter((l) => l.id !== leadId);
    saveLeadsToStorage(updatedLeads);
  };

  // Append fitosanitario report dynamically into the quote planner notes so booking is enriched
  const handleAddAiReportToCalculator = (report: string) => {
    // Scroll to calculator
    const calcElement = document.getElementById("calculator");
    if (calcElement) {
      calcElement.scrollIntoView({ behavior: "smooth" });
    }

    // Set a temporary input inside the calculator notes
    const textarea = document.querySelector("textarea") as HTMLTextAreaElement;
    if (textarea) {
      const originalVal = textarea.value;
      const cleanReportExcerpt = report
        .replace(/[*#]/g, "") // remove hashes/stars to be clean standard text
        .substring(0, 300) + "...";
      
      textarea.value = (originalVal ? originalVal + "\n\n" : "") + "[IMPORTED AI ARBOR CARE DIAGNOSIS]:\n" + cleanReportExcerpt;
      // Trigger native input event so react updates state if it binds
      const event = new Event("input", { bubbles: true });
      textarea.dispatchEvent(event);
    }
  };

  // Global anchor-scrolling helper
  const handleScrollToSection = (elementId: string) => {
    const el = document.getElementById(elementId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-stone-50 flex flex-col justify-between selection:bg-emerald-200 selection:text-emerald-900 overflow-x-hidden">
      
      {/* 1. Header Toolbar */}
      <Navbar
        onOpenLeadsPanel={() => setIsLeadsPanelOpen(true)}
        activeLeadsCount={leads.length}
      />

      {/* 2. Hero Interactive Billboard */}
      <Hero onScrollToSection={handleScrollToSection} />

      {/* Trust reassurance banner */}
      <div className="bg-stone-900 border-t border-b border-stone-850 py-4 text-stone-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center space-x-2 text-center text-xs sm:text-sm font-sans">
              <span className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-ping" />
              <span className="font-bold text-white">Service Status:</span>
              <span>Operating normally. Free assessments are bookable today across our service coverage area.</span>
            </div>
            <div className="flex items-center space-x-1 font-mono text-[11px] bg-stone-950 p-2 rounded-xl border border-stone-800">
              <span className="text-emerald-400 font-bold">Secured Assessment Booking</span>
            </div>
          </div>
        </div>
      </div>

      {/* 3. Services Directory Section */}
      <ServicesGrid onSelectService={handleSelectService} />

      {/* 4. TreeDoctor AI: Health diagnostics module */}
      <TreeDoctorAI onAddAiReportToCalculator={handleAddAiReportToCalculator} />

      {/* 5. Quote Calculator: price range simulation */}
      <QuoteCalculator
        preSelectedServiceId={preSelectedServiceId}
        onClearPreSelected={handleClearPreSelected}
        onCreateLead={handleCreateLead}
      />

      {/* 6. Static Map / Service Area Reassurance */}
      <div className="bg-white border-t border-b border-stone-200 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <div className="max-w-2xl mx-auto text-center">
            <h3 className="font-display font-extrabold text-stone-900 text-xl sm:text-2xl mb-2">
              Nationwide Local Coverage Area
            </h3>
            <p className="font-sans text-stone-500 text-xs sm:text-sm leading-relaxed">
              We operate strategically positioned logistical hubs and modern heavy chipping trucks to reach your property or site promptly. No extra mileage surcharges.
            </p>
          </div>

          <ServiceMap />
        </div>
      </div>

      {/* 7. Footer details */}
      <Footer />

      {/* Local state persistence Leads drawer panel */}
      <LeadPanel
        isOpen={isLeadsPanelOpen}
        onClose={() => setIsLeadsPanelOpen(false)}
        leads={leads}
        onDeleteLead={handleDeleteLead}
      />

    </div>
  );
}
