import React from "react";
import { LeadRequest } from "../types";
import { ClipboardList, Trees, Calendar, ArrowRight, Trash2, X, AlertOctagon, CheckCircle2 } from "lucide-react";

interface LeadPanelProps {
  isOpen: boolean;
  onClose: () => void;
  leads: LeadRequest[];
  onDeleteLead: (leadId: string) => void;
}

export default function LeadPanel({ isOpen, onClose, leads, onDeleteLead }: LeadPanelProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden font-sans">
      {/* Dark blur background */}
      <div className="absolute inset-0 bg-[#1B3022]/60 backdrop-blur-xs transition-opacity" onClick={onClose} />

      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-[#F9FAF7] shadow-xl border-l border-[#E0E5D8] flex flex-col h-full transform transition-all duration-300">
          
          {/* Header */}
          <div className="p-6 bg-[#1B3022] text-[#F9FAF7] flex justify-between items-center">
            <div className="flex items-center space-x-2.5 text-left">
              <ClipboardList className="h-5 w-5 text-[#8D9977]" />
              <div>
                <h3 className="font-serif font-normal text-lg">My Request Panel</h3>
                <p className="text-[10px] text-[#D1D8C5]">Local technical inspections</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-full bg-[#2D4536] hover:bg-[#2C4032] text-[#D1D8C5] hover:text-[#F9FAF7] cursor-pointer transition-colors"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Body List */}
          <div className="flex-grow p-6 overflow-y-auto space-y-6">
            {leads.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                <div className="w-16 h-16 bg-white border border-[#E0E5D8] rounded-full flex items-center justify-center text-[#8D9977]">
                  <Trees className="h-7 w-7" />
                </div>
                <div className="space-y-1">
                  <h4 className="font-serif font-bold text-[#1B3022] text-sm">No Active Requests</h4>
                  <p className="text-xs text-[#5A634D] max-w-xs mx-auto leading-relaxed">
                    Any estimates or free site inspections you schedule will be registered here for convenient follow-up tracking.
                  </p>
                </div>
                <button
                  onClick={onClose}
                  className="px-5 py-2.5 bg-[#1B3022] text-[#F9FAF7] rounded-full text-xs font-sans font-bold uppercase tracking-wider cursor-pointer hover:bg-[#2D4536] transition-colors"
                >
                  Back to Homepage
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                <span className="text-xs font-sans font-bold text-[#8D9977] uppercase tracking-widest block text-left">
                  Request Summary ({leads.length})
                </span>
                
                {leads.map((lead) => (
                  <div
                    key={lead.id}
                    className="bg-white border border-[#E0E5D8] rounded-[24px] p-5 space-y-3.5 relative hover:border-[#D1D8C5] transition-colors text-left"
                  >
                    {/* Delete button of specific lead item */}
                    <button
                      onClick={() => onDeleteLead(lead.id)}
                      className="absolute top-4 right-4 p-2 text-[#5A634D] hover:text-rose-600 hover:bg-rose-50 rounded-full transition-colors cursor-pointer"
                      title="Remove from my history"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>

                    <div className="flex justify-between items-start text-left">
                      <div>
                        <div className="font-mono text-[9px] text-[#5A634D] uppercase tracking-wider">Request ID: {lead.id}</div>
                        <h4 className="font-serif font-bold text-[#1B3022] text-base mt-1">{lead.name}</h4>
                        <p className="text-xs text-[#5A634D] font-sans mt-0.5">{lead.address}</p>
                      </div>
                    </div>

                    {/* Services and Pricing Badge lists */}
                    <div className="border-t border-b border-[#E0E5D8] py-2.5 flex flex-wrap gap-1">
                      {lead.selectedServices.map((srv, idx) => (
                        <span
                          key={idx}
                          className="bg-[#E8EBDD] text-[#1B3022] text-[10px] font-sans font-medium px-2.5 py-0.5 rounded-full"
                        >
                          {srv}
                        </span>
                      ))}
                    </div>

                    <div className="flex justify-between items-center text-xs">
                      <div>
                        <span className="text-[#5A634D] text-[9px] block">Initial estimate:</span>
                        <span className="font-serif font-bold text-[#1B3022] text-sm">~${lead.totalPriceEstimate}</span>
                      </div>

                      <div className="flex items-center space-x-1.5 text-[9px] font-sans font-bold uppercase tracking-wider">
                        <CheckCircle2 className="h-4 w-4 text-[#8D9977] animate-pulse" />
                        <span className="text-[#1B3022]">Site Visit Scheduled</span>
                      </div>
                    </div>

                    {/* AI Diagnosis report attached snippet */}
                    {lead.additionalNotes && (
                      <div className="bg-[#F9FAF7] p-2.5 rounded-[16px] border border-[#E0E5D8] text-[11px] text-[#5A634D] leading-relaxed text-left max-h-24 overflow-y-auto">
                        <strong className="text-[#1B3022] font-bold">Detail/Symptom:</strong> {lead.additionalNotes}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Footer Contact Details */}
          <div className="p-6 bg-[#E8EBDD] border-t border-[#E0E5D8] space-y-3.5 text-left text-xs font-sans">
            <div>
              <strong className="text-[#1B3022] font-serif block text-sm">Questions regarding your appointment?</strong>
              <span className="text-[#5A634D] mt-0.5 block leading-relaxed">
                Our technical arbor care experts process telephone support inquiries Monday to Saturday from 8 AM to 8 PM.
              </span>
            </div>

            <div className="flex items-center justify-between pt-1 font-sans font-bold text-[#1B3022]">
              <span>Technical Care:</span>
              <span className="text-[#1B3022]">+1 (800) 555-8733</span>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
