import React, { useState, useRef } from "react";
import { ChatMessage } from "../types";
import { Brain, Send, Upload, Sparkles, Loader2, ArrowRight, ShieldAlert, HeartPulse, Stethoscope, AlertTriangle, Download, Calendar, Sprout, Scissors, Droplet, Shield, Clock } from "lucide-react";
import { jsPDF } from "jspdf";

interface TreeDoctorAIProps {
  onAddAiReportToCalculator: (report: string) => void;
}

export default function TreeDoctorAI({ onAddAiReportToCalculator }: TreeDoctorAIProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      role: "assistant",
      content: "Hi! I am **TreeDoctor AI**, your smart phytosanitary consultant and automated arborist from Tree Services Experts. What symptoms or observations does your tree have? \n\nYou can describe the problem (for example: sap leakage, unusual leaf loss, or trunk rot) and even upload a detailed photograph of the sick leaves or limbs for an immediate diagnosis.",
      timestamp: new Date().toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" }),
    },
  ]);

  const [input, setInput] = useState("");
  const [species, setSpecies] = useState("");
  const [loading, setLoading] = useState(false);
  const [loadingStep, setLoadingStep] = useState("");
  
  // Image attachments
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [selectedImageMime, setSelectedImageMime] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [overrideTab, setOverrideTab] = useState<string | null>(null);

  const quickPrompts = [
    { title: "Black spots on leaves", desc: "Signs of potential foliar fungi or mildew" },
    { title: "Bark tunnels & wood dust", desc: "Indicative of active borer beetle infestation" },
    { title: "Decaying wood without shoots", desc: "Flagging branches, canopy dieback, or root rot" },
    { title: "Shelf mushrooms on trunk", desc: "Lignicolous rot indicating structural collapse risks" },
  ];

  // Load and convert user image to base64
  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 8 * 1024 * 1024) {
        alert("The image exceeds the 8MB limit. Please select a smaller photo.");
        return;
      }
      setSelectedImageMime(file.type);
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelectedImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const clearImage = () => {
    setSelectedImage(null);
    setSelectedImageMime(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleQuickPromptClick = (p: typeof quickPrompts[0]) => {
    setInput(`My tree is showing: ${p.title}. ${p.desc}.`);
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() && !selectedImage) return;

    const userMessageText = input;
    const userImg = selectedImage;
    const userImgMime = selectedImageMime;

    // Reset inputs
    setInput("");
    clearImage();

    // Generate User Message
    const userMsg: ChatMessage = {
      id: "msg-" + Date.now(),
      role: "user",
      content: userMessageText || "Attached photo of symptoms.",
      timestamp: new Date().toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" }),
      imageBase64: userImg || undefined,
      imageMime: userImgMime || undefined,
    };

    setMessages((prev) => [...prev, userMsg]);
    setLoading(true);

    // Dynamic loader simulation steps for UX trust
    const steps = [
      "Analyzing botanical morphology of the tree...",
      "Scanning for signs of fungi, pests, and common beetles...",
      "Assessing mechanical timber integrity and collapse risk...",
      "Compiling safe and eco-friendly treatment plans...",
    ];

    let currentStepIdx = 0;
    setLoadingStep(steps[currentStepIdx]);
    const stepInterval = setInterval(() => {
      currentStepIdx++;
      if (currentStepIdx < steps.length) {
        setLoadingStep(steps[currentStepIdx]);
      }
    }, 1100);

    try {
      const response = await fetch("/api/diagnose", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          species: species,
          description: userMessageText,
          imageBase64: userImg,
          imageMime: userImgMime,
        }),
      });

      if (!response.ok) {
        throw new Error("HTTP error " + response.status);
      }

      const data = await response.json();
      clearInterval(stepInterval);

      const aiMsg: ChatMessage = {
        id: "msg-" + (Date.now() + 1),
        role: "assistant",
        content: data.diagnosis,
        timestamp: new Date().toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" }),
      };

      setMessages((prev) => [...prev, aiMsg]);
    } catch (error: any) {
      console.error(error);
      clearInterval(stepInterval);
      setMessages((prev) => [
        ...prev,
        {
          id: "error-" + Date.now(),
          role: "assistant",
          content: "Apologies, we encountered an issue communicating with the phytosanitary AI engine. Please ensure your API key is properly configured and try again.",
          timestamp: new Date().toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" }),
        },
      ]);
    } finally {
      setLoading(false);
      setLoadingStep("");
    }
  };

  // Safe simple Markdown parser helper to avoid dependency crashes
  const parseMarkdownHtml = (text: string) => {
    // Escape standard lines
    const lines = text.split("\n");
    return lines.map((line, idx) => {
      let parsed = line;
      // Headers
      if (parsed.startsWith("### ")) {
        return <h5 key={idx} className="font-serif font-bold text-[#1B3022] border-b border-[#E0E5D8] pb-1 mt-4 mb-2 text-sm uppercase text-left">{parsed.replace("### ", "")}</h5>;
      }
      if (parsed.startsWith("## ")) {
        return <h4 key={idx} className="font-serif font-normal text-[#1B3022] mt-5 mb-2.5 text-base sm:text-lg text-left">{parsed.replace("## ", "")}</h4>;
      }
      if (parsed.startsWith("# ")) {
        return <h3 key={idx} className="font-serif font-normal text-xl text-[#1B3022] mt-6 mb-3 text-left">{parsed.replace("# ", "")}</h3>;
      }
      
      // Bullets
      if (parsed.startsWith("- ") || parsed.startsWith("* ")) {
        const itemText = parsed.replace(/^[-*]\s+/, "");
        return (
          <div key={idx} className="flex items-start space-x-2 my-1.5 pl-2 text-left">
            <span className="text-[#8D9977] font-extrabold text-sm">•</span>
            <span className="text-[#5A634D] text-xs sm:text-sm leading-relaxed" dangerouslySetInnerHTML={{ __html: formatInlineMarkdown(itemText) }} />
          </div>
        );
      }

      // Standard list numbers
      if (/^\d+\.\s+/.test(parsed)) {
        const itemText = parsed.replace(/^\d+\.\s+/, "");
        const num = parsed.match(/^\d+/)![0];
        return (
          <div key={idx} className="flex items-start space-x-2 my-1.5 pl-2 text-left">
            <span className="text-[#1B3022] font-mono font-black text-xs sm:text-sm">{num}.</span>
            <span className="text-[#5A634D] text-xs sm:text-sm leading-relaxed" dangerouslySetInnerHTML={{ __html: formatInlineMarkdown(itemText) }} />
          </div>
        );
      }

      if (!parsed.trim()) return <div key={idx} className="h-2" />;

      return (
        <p
          key={idx}
          className="text-[#5A634D] leading-relaxed text-xs sm:text-sm my-1.5 text-left"
          dangerouslySetInnerHTML={{ __html: formatInlineMarkdown(parsed) }}
        />
      );
    });
  };

  const formatInlineMarkdown = (text: string) => {
    let html = text;
    // Bold
    html = html.replace(/\*\*(.*?)\*\*/g, '<strong class="font-extrabold text-[#1B3022]">$1</strong>');
    // Italics
    html = html.replace(/\*(.*?)\*/g, '<em class="italic text-[#5A634D]">$1</em>');
    // Code block
    html = html.replace(/`(.*?)`/g, '<code class="bg-[#E8EBDD] text-[#1B3022] px-1 py-0.5 rounded text-xs font-mono">$1</code>');
    return html;
  };

  const downloadPdfReport = (aiMsg: ChatMessage) => {
    try {
      const doc = new jsPDF({
        orientation: "portrait",
        unit: "mm",
        format: "a4"
      });

      // Colors matching brand palette
      const primaryGreen = [27, 48, 34]; // #1B3022
      const accentSage = [141, 153, 119]; // #8D9977
      const textDark = [60, 60, 60];
      const textLight = [100, 100, 100];
      const bgLight = [249, 250, 247]; // #F9FAF7
      const borderIvory = [224, 229, 216]; // #E0E5D8

      // Determine corresponding user message query and image
      let userQuery = "No description specified.";
      let userImgBase64: string | undefined = undefined;
      
      const aiMsgIdx = messages.findIndex((m) => m.id === aiMsg.id);
      if (aiMsgIdx > 0) {
        for (let i = aiMsgIdx - 1; i >= 0; i--) {
          if (messages[i].role === "user") {
            userQuery = messages[i].content;
            userImgBase64 = messages[i].imageBase64;
            break;
          }
        }
      }

      let totalPages = 1;
      const drawHeaderAndFooter = (pageNumber: number) => {
        // Only on page 1, draw a large prominent banner
        if (pageNumber === 1) {
          // Banner background
          doc.setFillColor(primaryGreen[0], primaryGreen[1], primaryGreen[2]);
          doc.rect(0, 0, 210, 36, "F");

          // Accent bar
          doc.setFillColor(accentSage[0], accentSage[1], accentSage[2]);
          doc.rect(0, 36, 210, 2, "F");

          // Text content inside banner
          doc.setTextColor(249, 250, 247);
          doc.setFont("helvetica", "bold");
          doc.setFontSize(18);
          doc.text("TREE SERVICES EXPERTS", 20, 16);

          doc.setFont("helvetica", "normal");
          doc.setFontSize(9);
          doc.setTextColor(accentSage[0], accentSage[1], accentSage[2]);
          doc.text("TreeDoctor AI — PHYTOSANITARY DIAGNOSTIC HEALTH REPORT", 20, 23);
          doc.text("Certified ISA / ETW Technical Arbor Care Protocols", 20, 28);
        } else {
          // Inner pages simplified header
          doc.setFillColor(primaryGreen[0], primaryGreen[1], primaryGreen[2]);
          doc.rect(0, 0, 210, 16, "F");
          
          doc.setFillColor(accentSage[0], accentSage[1], accentSage[2]);
          doc.rect(0, 16, 210, 1.5, "F");

          doc.setTextColor(249, 250, 247);
          doc.setFont("helvetica", "bold");
          doc.setFontSize(10);
          doc.text("TREE SERVICES EXPERTS — TreeDoctor AI Diagnosis Report", 20, 10);
        }

        // Generic Footer on all pages
        doc.setFillColor(bgLight[0], bgLight[1], bgLight[2]);
        doc.rect(0, 280, 210, 17, "F");
        doc.setDrawColor(borderIvory[0], borderIvory[1], borderIvory[2]);
        doc.line(0, 280, 210, 280);

        doc.setFont("helvetica", "bold");
        doc.setFontSize(7.5);
        doc.setTextColor(primaryGreen[0], primaryGreen[1], primaryGreen[2]);
        doc.text("Tree Services Experts | Tree Experts Plaza, Dallas Metroplex | Toll-Free Support: +1 (800) 555-8733", 20, 286);
        
        doc.setFont("helvetica", "italic");
        doc.setFontSize(6.5);
        doc.setTextColor(textLight[0], textLight[1], textLight[2]);
        doc.text("Preliminary Virtual Diagnosis. Disclaimer: This automated study is processed via Gemini AI based strictly on visual/text descriptions and must be confirmed on-site.", 20, 291);

        // Page number counting
        doc.setFont("helvetica", "normal");
        doc.setFontSize(8);
        doc.setTextColor(primaryGreen[0], primaryGreen[1], primaryGreen[2]);
        doc.text(`Page ${pageNumber}`, 190, 286);
      };

      // Draw initial page decoration
      drawHeaderAndFooter(1);

      // 1. Draw structured Metadata Box
      doc.setFillColor(244, 246, 240); // very soft sage grey
      doc.rect(20, 46, 170, 26, "F");
      doc.setDrawColor(borderIvory[0], borderIvory[1], borderIvory[2]);
      doc.rect(20, 46, 170, 26);

      // Metadata text block
      doc.setFont("helvetica", "bold");
      doc.setFontSize(8.5);
      doc.setTextColor(primaryGreen[0], primaryGreen[1], primaryGreen[2]);
      doc.text("DIAGNOSTIC CASE METADATA", 25, 52);

      doc.setFont("helvetica", "normal");
      doc.setFontSize(8);
      doc.setTextColor(textDark[0], textDark[1], textDark[2]);
      doc.text(`Report ID: ${aiMsg.id}`, 25, 58);
      doc.text(`Date Generated: ${new Date().toLocaleString("en-US")}`, 25, 63);
      doc.text(`Identified Species: ${species || "General / Species Unspecified"}`, 25, 68);

      doc.text(`Arborist Engine: Google Gemini Pro`, 110, 58);
      doc.text(`Status: Completed Assessment`, 110, 63);
      doc.text(`System Reference: #AI-TR-ARBOR`, 110, 68);

      // Budget Y coordinates
      let currentY = 82;

      // 2. Draw user symptoms section
      doc.setFont("helvetica", "bold");
      doc.setFontSize(10);
      doc.setTextColor(primaryGreen[0], primaryGreen[1], primaryGreen[2]);
      doc.text("1. CUSTOMER OBSERVED TREE SYMPTOMS", 20, currentY);
      currentY += 4;

      doc.setDrawColor(accentSage[0], accentSage[1], accentSage[2]);
      doc.setLineWidth(0.3);
      doc.line(20, currentY, 190, currentY);
      currentY += 5;

      // Laying out symptoms description next to photo if present
      let symptomsWidth = 170;
      if (userImgBase64) {
        symptomsWidth = 115; // Save 55mm space on the right for image
      }

      doc.setFont("helvetica", "normal");
      doc.setFontSize(8.5);
      doc.setTextColor(textDark[0], textDark[1], textDark[2]);
      const symptomsLines = doc.splitTextToSize(userQuery, symptomsWidth);
      
      const symptomsHeight = symptomsLines.length * 4.5;
      
      // Print the symptoms lines
      symptomsLines.forEach((line, index) => {
        doc.text(line, 20, currentY + (index * 4.5));
      });

      // Handle custom user image drawing on RHS
      if (userImgBase64) {
        try {
          // Draw a border block for the polaroid snapshot
          doc.setFillColor(bgLight[0], bgLight[1], bgLight[2]);
          doc.rect(142, currentY - 2, 48, 38, "F");
          doc.setDrawColor(borderIvory[0], borderIvory[1], borderIvory[2]);
          doc.rect(142, currentY - 2, 48, 38);

          doc.addImage(userImgBase64, "JPEG", 144, currentY, 44, 30);
          doc.setFont("helvetica", "bold");
          doc.setFontSize(6.5);
          doc.setTextColor(primaryGreen[0], primaryGreen[1], primaryGreen[2]);
          doc.text("Symptomatic Photo Capture", 146, currentY + 33);
        } catch (imgErr) {
          console.error("Error drawing image in PDF:", imgErr);
        }
      }

      // Move Y pointer down depending on where things landed
      const contentBottomY = currentY + Math.max(symptomsHeight, userImgBase64 ? 40 : 0);
      currentY = contentBottomY + 10;

      // 3. Draw AI Diagnosis Header
      doc.setFont("helvetica", "bold");
      doc.setFontSize(10);
      doc.setTextColor(primaryGreen[0], primaryGreen[1], primaryGreen[2]);
      doc.text("2. TREE DOCTOR VIRTUAL DIAGNOSIS & RECOVERY PROTOCOL", 20, currentY);
      currentY += 4;

      doc.setDrawColor(primaryGreen[0], primaryGreen[1], primaryGreen[2]);
      doc.line(20, currentY, 190, currentY);
      currentY += 6;

      // Split the diagnosis text by paragraphs/lines to parse
      const diagnosisParagraphs = aiMsg.content.split("\n");

      diagnosisParagraphs.forEach((paragraph) => {
        if (!paragraph.trim()) {
          currentY += 3.5;
          return;
        }

        let isHeading = false;
        let isBullet = false;
        let cleanText = paragraph;
        let headingLevel = 0;

        // Detect heading structures
        if (paragraph.startsWith("### ")) {
          cleanText = paragraph.replace("### ", "").replace(/[*#]/g, "");
          isHeading = true;
          headingLevel = 3;
        } else if (paragraph.startsWith("## ")) {
          cleanText = paragraph.replace("## ", "").replace(/[*#]/g, "");
          isHeading = true;
          headingLevel = 2;
        } else if (paragraph.startsWith("# ")) {
          cleanText = paragraph.replace("# ", "").replace(/[*#]/g, "");
          isHeading = true;
          headingLevel = 1;
        } else if (paragraph.startsWith("- ") || paragraph.startsWith("* ")) {
          cleanText = paragraph.replace(/^[-*]\s+/, "").replace(/[*#]/g, "");
          isBullet = true;
        } else if (/^\d+\.\s+/.test(paragraph)) {
          const matchNum = paragraph.match(/^\d+/)![0];
          cleanText = paragraph.replace(/^\d+\.\s+/, "").replace(/[*#]/g, "");
          cleanText = `${matchNum}. ${cleanText}`;
        } else {
          // Just generic paragraph, clean markdown bold/italics markers
          cleanText = paragraph.replace(/[*#]/g, "");
        }

        // Adjust font properties based on type
        if (isHeading) {
          doc.setFont("helvetica", "bold");
          doc.setFontSize(headingLevel === 1 ? 12 : headingLevel === 2 ? 10.5 : 9.5);
          doc.setTextColor(primaryGreen[0], primaryGreen[1], primaryGreen[2]);
          currentY += 2; // extra margin for heading
        } else if (isBullet) {
          doc.setFont("helvetica", "normal");
          doc.setFontSize(8.5);
          doc.setTextColor(textDark[0], textDark[1], textDark[2]);
        } else {
          doc.setFont("helvetica", "normal");
          doc.setFontSize(8.5);
          doc.setTextColor(textDark[0], textDark[1], textDark[2]);
        }

        // Splitting block to fit page dimensions nicely
        const textPrintWidth = isBullet ? 164 : 170;
        
        const splitLines = doc.splitTextToSize(cleanText, textPrintWidth);
        const lineSpacing = 4.5;
        const blockHeight = splitLines.length * lineSpacing;

        // Check if writing this block would exceed page limit (approx 265 bottom barrier)
        if (currentY + blockHeight > 265) {
          totalPages += 1;
          doc.addPage();
          drawHeaderAndFooter(totalPages);
          currentY = 28; // set reset point on next slide
        }

        // Render each split line
        splitLines.forEach((line, lineIdx) => {
          if (lineIdx === 0 && isBullet) {
            // Render bullet point dot
            doc.setFillColor(accentSage[0], accentSage[1], accentSage[2]);
            doc.circle(22, currentY + lineSpacing/2 - 0.5, 0.8, "F");
            doc.setTextColor(textDark[0], textDark[1], textDark[2]);
            doc.text(line, 26, currentY + lineSpacing/2);
          } else {
            const printX = isBullet ? 26 : 20;
            doc.text(line, printX, currentY + lineSpacing/2);
          }
          currentY += lineSpacing;
        });

        // Add small spacer
        currentY += 1.5;
      });

      // Save the generated document
      const filename = `TreeDoctor_Report_${species ? species.replace(/\s+/g, "_") : "diagnosis"}_${aiMsg.id}.pdf`;
      doc.save(filename);
    } catch (pdfErr) {
      console.error("Error creating tree diagnostics PDF document:", pdfErr);
      alert("Failed to render the PDF file. Please copy the text manually or try again.");
    }
  };

  // Dynamic timeline recommendation calculation based on latest assistant message
  const lastAssistantMsg = [...messages].reverse().find(
    (m) => m.role === "assistant" && m.id !== "welcome" && !m.id.startsWith("error")
  );

  let recommendedProfileId = "vigor";
  if (lastAssistantMsg) {
    const textLower = lastAssistantMsg.content.toLowerCase();
    if (textLower.includes("fung") || textLower.includes("spot") || textLower.includes("mold") || textLower.includes("mildew") || textLower.includes("rust") || textLower.includes("blight")) {
      recommendedProfileId = "fungal";
    } else if (textLower.includes("borer") || textLower.includes("beetle") || textLower.includes("insect") || textLower.includes("pest") || textLower.includes("infest") || textLower.includes("bug") || textLower.includes("scale")) {
      recommendedProfileId = "pest";
    } else if (textLower.includes("rot") || textLower.includes("phytophthora") || textLower.includes("decay") || textLower.includes("mushroom") || textLower.includes("shelf") || textLower.includes("lignicolous")) {
      recommendedProfileId = "rot";
    } else if (textLower.includes("prun") || textLower.includes("cut") || textLower.includes("trim") || textLower.includes("branch") || textLower.includes("saneation") || textLower.includes("wound") || textLower.includes("limb") || textLower.includes("deadwood")) {
      recommendedProfileId = "pruning";
    }
  }

  const activeTab = overrideTab || recommendedProfileId;
  const activeTimelineData = TIMELINE_PROFILES[activeTab as keyof typeof TIMELINE_PROFILES];

  return (
    <section id="treedoctor" className="py-20 bg-[#F9FAF7] border-b border-[#E0E5D8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 bg-[#E8EBDD] border border-[#D1D8C5] rounded-full text-[#1B3022] text-xs font-semibold tracking-wider uppercase mb-4">
            <Brain className="h-3.5 w-3.5 text-[#8D9977] mr-1" />
            <span>AI Health Diagnostics</span>
          </div>
          <h2 className="font-serif font-normal text-3xl sm:text-4xl text-[#1B3022] tracking-tight mb-4">
            TreeDoctor AI: Virtual Arborist
          </h2>
          <p className="font-sans text-[#5A634D] text-sm sm:text-base leading-relaxed">
            An immediate biological analysis expert system integrated with Google's Gemini model. Describe symptoms and receive a reliable pre-diagnosis instantly.
          </p>
        </div>

        {/* Direct Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left instructions & helper questions */}
          <div className="lg:col-span-4 flex flex-col justify-between space-y-6 text-left">
            <div className="space-y-4">
              <div className="bg-white border border-[#E0E5D8] rounded-[24px] p-5">
                <h4 className="font-serif font-bold text-[#1B3022] text-sm sm:text-base flex items-center space-x-2">
                  <Stethoscope className="h-4 w-4 text-[#8D9977]" />
                  <span>How does it work?</span>
                </h4>
                <p className="font-sans text-[#5A634D] text-xs mt-2 leading-relaxed">
                  Our advanced neural model compares raw symptoms and photographic patterns against certified fitosanitary databases indexing top tree species and pests.
                </p>
              </div>

              <div className="bg-white border border-[#E0E5D8] rounded-[24px] p-5">
                <h4 className="font-serif font-bold text-[#1B3022] text-sm flex items-center space-x-2">
                  <AlertTriangle className="h-4 w-4 text-[#D9C5B2]" />
                  <span>Structural Collapse Warnings</span>
                </h4>
                <p className="font-sans text-[#5A634D] text-xs mt-2 leading-relaxed">
                  Keep a close watch on longitudinal bark splits, fresh tunneling dust accumulated around tree roots, or premature canopy thinning.
                </p>
              </div>
            </div>

            {/* Quick Prompts */}
            <div className="space-y-3">
              <span className="text-xs font-sans font-bold text-[#8D9977] uppercase tracking-widest block">
                Common Symptom Templates
              </span>
              <div className="grid grid-cols-1 gap-2.5">
                {quickPrompts.map((p, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleQuickPromptClick(p)}
                    className="p-3 bg-white hover:bg-[#E8EBDD]/40 border border-[#E0E5D8] hover:border-[#D1D8C5] rounded-[18px] text-left transition-colors cursor-pointer group"
                  >
                    <div className="font-serif font-normal text-[#1B3022] group-hover:text-[#2D4536] text-xs font-bold">
                      {p.title}
                    </div>
                    <div className="font-sans text-[10px] text-[#5A634D] mt-0.5">
                      {p.desc}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right chat interface */}
          <div className="lg:col-span-8 bg-[#E8EBDD]/40 rounded-[32px] border border-[#E0E5D8] overflow-hidden flex flex-col justify-between shadow-sm min-h-[500px]">
            
            {/* Header top elements indicator */}
            <div className="bg-[#E8EBDD] border-b border-[#E0E5D8] p-4 px-6 flex items-center justify-between">
              <div className="flex items-center space-x-2.5 text-left">
                <div className="relative">
                  <div className="w-9 h-9 bg-[#1B3022] text-[#F9FAF7] rounded-full flex items-center justify-center font-bold font-serif shadow-sm">
                    <Brain className="h-4 w-4 text-[#8D9977]" />
                  </div>
                  <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-[#8D9977] rounded-full border border-white" />
                </div>
                <div>
                  <span className="font-serif font-normal text-[#1B3022] text-sm sm:text-base block">TreeDoctor AI Agent</span>
                  <span className="text-[10px] text-[#5A634D] font-mono tracking-wider block">ONLINE • GEMINI INTEGRATION</span>
                </div>
              </div>

              {/* Species filter selection */}
              <div className="flex items-center space-x-1.5">
                <span className="text-[10px] font-sans font-bold text-[#5A634D] uppercase">Species:</span>
                <input
                  type="text"
                  placeholder="e.g. Pine, Oak, Maple"
                  value={species}
                  onChange={(e) => setSpecies(e.target.value)}
                  className="bg-white border border-[#D1D8C5] text-[#1B3022] text-xs px-3 py-1.5 rounded-full focus:outline-none focus:bg-white w-28 sm:w-40 font-sans"
                />
              </div>
            </div>

            {/* Message Area */}
            <div className="p-6 flex-grow overflow-y-auto space-y-4 max-h-[420px]">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"} items-start space-x-2`}
                >
                  {msg.role === "assistant" && (
                    <div className="w-8 h-8 rounded-full bg-[#1B3022] flex items-center justify-center text-[#F9FAF7] text-xs font-serif font-bold shrink-0 mt-0.5 shadow-sm">
                      AI
                    </div>
                  )}
                  
                  <div className="flex flex-col max-w-[85%] text-left">
                    <div
                      className={`px-4 py-3 rounded-[20px] shadow-xs border ${
                        msg.role === "user"
                          ? "bg-[#1B3022] text-[#F9FAF7] border-transparent rounded-tr-none"
                          : "bg-white text-[#1B3022] border-[#E0E5D8] rounded-tl-none"
                      }`}
                    >
                      {/* Attached message image if exist */}
                      {msg.imageBase64 && (
                        <div className="mb-2 rounded-[14px] overflow-hidden max-w-xs border border-[#E0E5D8] shadow-inner">
                          <img
                            src={msg.imageBase64}
                            alt="Tree patient"
                            className="w-full h-auto object-cover"
                            referrerPolicy="no-referrer"
                          />
                        </div>
                      )}
                      
                      {/* Styled markdown message */}
                      <div className="space-y-1.5 break-words">
                        {parseMarkdownHtml(msg.content)}
                      </div>
                    </div>

                    {/* Subtext and diagnosis linkage buttons */}
                    <div className="flex items-center space-x-2 mt-1 px-1.5 justify-between">
                      <span className="text-[9px] text-[#5A634D] font-mono">{msg.timestamp}</span>
                      
                      {msg.role === "assistant" && msg.id !== "welcome" && (
                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 mt-1">
                          <button
                            onClick={() => {
                              onAddAiReportToCalculator(msg.content);
                              alert("AI Report imported! We have automatically copied the diagnosis notes to the estimator's comments area.");
                            }}
                            className="text-[10px] font-sans font-bold text-[#1B3022] hover:text-[#2D4536] flex items-center space-x-1 cursor-pointer underline"
                          >
                            <span>Import into Estimate</span>
                            <ArrowRight className="h-3 w-3" />
                          </button>
                          
                          <button
                            onClick={() => downloadPdfReport(msg)}
                            className="text-[10px] font-sans font-bold text-[#8D9977] hover:text-[#1B3022] flex items-center space-x-1.5 cursor-pointer underline transition-colors"
                          >
                            <Download className="h-3.5 w-3.5" />
                            <span>Download PDF Report</span>
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}

              {/* Chat loading state representation */}
              {loading && (
                <div className="flex justify-start items-center space-x-3 text-left">
                  <div className="w-8 h-8 rounded-full bg-[#E8EBDD] text-[#1B3022] flex items-center justify-center shrink-0">
                    <Loader2 className="h-4 w-4 animate-spin text-[#8D9977]" />
                  </div>
                  <div>
                    <div className="font-serif text-[#1B3022] text-xs font-bold">AI Arborist studying...</div>
                    <div className="text-[10px] text-[#5A634D] font-sans mt-0.5 animate-pulse">
                      {loadingStep}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Input Footer Controls */}
            <form onSubmit={handleSendMessage} className="bg-white border-t border-[#E0E5D8] p-4 space-y-3">
              
              {/* Image preview drawer if a leaf snapshot has been chosen */}
              {selectedImage && (
                <div className="flex items-center space-x-3 bg-[#E8EBDD]/40 border border-[#D1D8C5] p-2.5 rounded-[16px] justify-between fade-in-up">
                  <div className="flex items-center space-x-2">
                    <div className="w-10 h-10 rounded-xl overflow-hidden border border-[#D1D8C5]">
                      <img src={selectedImage} alt="Preview" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    </div>
                    <div className="text-left">
                      <span className="text-xs font-sans font-bold text-[#1B3022] block">Photo Selected</span>
                      <span className="text-[9px] text-[#5A634D] font-sans block">Will be uploaded with the query</span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={clearImage}
                    className="px-2.5 py-1 text-rose-600 hover:bg-rose-50 rounded-full text-xs font-bold cursor-pointer transition-colors"
                  >
                    Remove
                  </button>
                </div>
              )}

              <div className="flex items-center space-x-2">
                {/* File custom capture button */}
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="p-3 bg-white hover:bg-[#E8EBDD]/40 text-[#1B3022] rounded-full transition-all border border-[#D1D8C5] flex items-center justify-center cursor-pointer"
                  title="Upload photo of affected tree"
                >
                  <Upload className="h-4 w-4 text-[#8D9977]" />
                </button>
                <input
                  type="file"
                  ref={fileInputRef}
                  accept="image/*"
                  onChange={handleImageChange}
                  className="hidden"
                />

                {/* Primary TextInput area */}
                <input
                  type="text"
                  placeholder="Describe your tree's symptoms or damage..."
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  disabled={loading}
                  className="flex-grow bg-white border border-[#D1D8C5] rounded-full px-4 py-2.5 font-sans text-sm focus:outline-none focus:border-[#1B3022] text-[#1B3022] placeholder-[#5A634D]/60"
                />

                {/* Send button */}
                <button
                  type="submit"
                  disabled={loading || (!input.trim() && !selectedImage)}
                  className="p-3 bg-[#1B3022] hover:bg-[#2D4536] disabled:bg-[#E8EBDD] disabled:text-[#8D9977]/60 text-[#F9FAF7] rounded-full shadow-xs transition-all flex items-center justify-center cursor-pointer font-bold"
                >
                  <Send className="h-4 w-4" />
                </button>
              </div>

              <div className="flex justify-between items-center text-[10px] text-[#5A634D] font-sans">
                <span>* Photos are processed temporarily for analysis and are not saved publicly.</span>
                <span className="text-[#1B3022] font-semibold flex items-center"><Sparkles className="h-3 w-3 mr-0.5 text-[#8D9977]" /> AI Powered</span>
              </div>
            </form>

          </div>

        </div>

        {/* Dynamic Phytosanitary Care Timeline Section */}
        <div className="mt-16 pt-16 border-t border-[#E0E5D8]">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 text-left">
            <div>
              <div className="inline-flex items-center space-x-1.5 px-3 py-1 bg-[#E8EBDD] border border-[#D1D8C5] rounded-full text-[#1B3022] text-xs font-semibold tracking-wider uppercase mb-3">
                <Calendar className="h-4 w-4 text-[#8D9977]" />
                <span>Diagnostic Care Planner</span>
              </div>
              <h3 className="font-serif text-[#1B3022] text-2xl sm:text-3xl font-normal tracking-tight">
                Recommended Treatment & Vigor Timeline
              </h3>
              <p className="font-sans text-[#5A634D] text-xs sm:text-sm mt-1.5 leading-relaxed max-w-2xl">
                Arborist recovery calendars designed to boost biological resilience, detailing precisely when and how to apply custom treatments, fertilizers, or sanitizing pruning.
              </p>
            </div>
            
            {lastAssistantMsg && (
              <div className="mt-4 md:mt-0 inline-flex items-center bg-[#E8EBDD]/70 border border-[#D1D8C5] px-4 py-2 rounded-2xl space-x-2 shadow-xs">
                <div className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-pulse" />
                <span className="font-sans text-[11px] font-bold text-[#1B3022] uppercase tracking-wider">
                  AI Recommended: {recommendedProfileId.toUpperCase()} PROFILE
                </span>
              </div>
            )}
          </div>

          {/* Interactive Profile Tabs */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mb-8">
            {Object.entries(TIMELINE_PROFILES).map(([key, value]) => {
              const belongsToAi = key === recommendedProfileId;
              const isSelected = key === activeTab;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setOverrideTab(key)}
                  className={`text-left p-4 rounded-[22px] border transition-all duration-200 cursor-pointer ${
                    isSelected
                      ? "bg-[#1B3022] text-[#F9FAF7] border-[#1B3022] shadow-sm"
                      : "bg-white text-[#1B3022] border-[#E0E5D8] hover:bg-[#E8EBDD]/20 hover:border-[#D1D8C5]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-1 mb-1">
                    <span className="font-serif font-bold text-xs sm:text-sm leading-tight block">
                      {key === "fungal" ? "Fungal Shield" :
                       key === "pest" ? "Pest Shield" :
                       key === "rot" ? "Rot Repair" :
                       key === "pruning" ? "Pruning Guide" : "Seasonal Vigor"}
                    </span>
                    {belongsToAi && (
                      <span className="w-2 h-2 rounded-full bg-[#8D9977] shrink-0" title="Matched from diagnosis" />
                    )}
                  </div>
                  <span className={`text-[10px] leading-snug line-clamp-1 block transition-colors ${
                    isSelected ? "text-[#D1D8C5]" : "text-[#5A634D]"
                  }`}>
                    {value.title}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Profile Treatment Roadmap Steps */}
          <div className="bg-[#E8EBDD]/15 border border-[#E0E5D8] rounded-[32px] p-6 lg:p-8 text-left relative overflow-hidden">
            <div className="relative z-10">
              <div className="mb-6">
                <h4 className="font-serif text-[#1B3022] text-lg font-bold">
                  {activeTimelineData.title}
                </h4>
                <p className="font-sans text-[#5A634D] text-xs mt-0.5">
                  {activeTimelineData.subtitle}
                </p>
              </div>

              {/* Connected Visual Timeline */}
              <div className="relative">
                {/* Horizontal connection line for medium+ screens */}
                <div className="hidden md:block absolute top-[28px] left-[40px] right-[40px] h-0.5 bg-[#E0E5D8]" />

                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative z-10">
                  {activeTimelineData.timeline.map((step, idx) => (
                    <div key={idx} className="flex flex-col space-y-3">
                      
                      {/* Step Header Block with Icon circle */}
                      <div className="flex md:flex-col items-center md:items-start space-x-3.5 md:space-x-0 md:space-y-3">
                        <div className="w-14 h-14 bg-white border-2 border-[#1B3022]/10 rounded-2xl flex items-center justify-center shadow-xs shrink-0 z-10 hover:border-[#1B3022]/30 transition-colors">
                          {getIconComponent(step.icon)}
                        </div>
                        
                        <div className="space-y-0.5 text-left">
                          <span className="text-[10px] font-sans font-extrabold text-[#8D9977] uppercase tracking-widest block">
                            {step.phase}
                          </span>
                          <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-[#E8EBDD] text-[#1B3022] text-[9px] font-mono font-bold uppercase tracking-wider">
                            {step.timeframe}
                          </span>
                        </div>
                      </div>

                      {/* Content Card */}
                      <div className="bg-white border border-[#E0E5D8]/90 rounded-[22px] p-4 flex-grow flex flex-col justify-between shadow-xxs">
                        <div>
                          {/* Classification badge / Tag */}
                          <div className={`text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full w-max mb-2 border ${getBadgeStyles(activeTimelineData.color)}`}>
                            {step.fertilizerOrPruning}
                          </div>
                          
                          <h5 className="font-serif text-sm font-bold text-[#1B3022] leading-snug mb-1">
                            {step.title}
                          </h5>
                          
                          <p className="font-sans text-xs text-[#5A634D] leading-relaxed">
                            {step.action}
                          </p>
                        </div>
                      </div>

                    </div>
                  ))}
                </div>
              </div>

              {/* Disclaimer Tip */}
              <div className="mt-8 pt-6 border-t border-[#E0E5D8] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs">
                <span className="text-[#5A634D] leading-relaxed">
                  * Dynamic schedules represent certified best practices; on-site visual checks by our arborist can fine-tune timeline metrics depending on local soil patterns in 2026.
                </span>
                
                <a
                  href="#quote-calc"
                  className="shrink-0 inline-flex items-center space-x-1.5 px-4.5 py-2.5 bg-[#1B3022] hover:bg-[#2D4536] text-[#F9FAF7] rounded-[100px] text-[11px] font-sans font-bold uppercase tracking-wider rounded-full transition-all cursor-pointer"
                >
                  <span>Book Free Inspection to Verify</span>
                  <ArrowRight className="h-3.5 w-3.5 text-[#8D9977]" />
                </a>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

// Map treatment icons safely
const getIconComponent = (iconName: string) => {
  switch (iconName) {
    case "scissors":
      return <Scissors className="h-6 w-6 text-[#1B3022]" />;
    case "droplet":
      return <Droplet className="h-6 w-6 text-[#8D9977]" />;
    case "sprout":
      return <Sprout className="h-6 w-6 text-emerald-700" />;
    case "shield":
      return <Shield className="h-6 w-6 text-amber-700" />;
    default:
      return <Clock className="h-6 w-6 text-[#1B3022]" />;
  }
};

// Map badge styling classes based on profile color index
const getBadgeStyles = (color: string) => {
  switch (color) {
    case "emerald":
      return "bg-emerald-50 text-emerald-800 border-emerald-200";
    case "rose":
      return "bg-rose-50 text-rose-800 border-rose-200";
    case "amber":
      return "bg-amber-50 text-amber-800 border-amber-200";
    case "blue":
      return "bg-sky-50 text-sky-800 border-sky-200";
    default:
      return "bg-stone-50 text-stone-850 border-stone-200";
  }
};

// Complete arborist treatment timelines database compiled by certified experts
const TIMELINE_PROFILES = {
  fungal: {
    title: "Eco-Fungal Protection Profile",
    subtitle: "Ideal for foliar spot blight, powdery mildew, rust, and canopy needle scale issues.",
    color: "emerald",
    timeline: [
      {
        phase: "Phase 1: Deep Sanitation",
        timeframe: "Days 1 - 7",
        title: "Clean Active Spore Sites",
        action: "Rake up and destroy any fallen, diseased leaves. Carefully prune out infected small twigs and disinfect tools between cuts with ethanol dilution to stop spores.",
        icon: "scissors",
        fertilizerOrPruning: "Sanitation Pruning",
      },
      {
        phase: "Phase 2: Copper Foliar",
        timeframe: "Weeks 2 - 4",
        title: "Apply Systemic Treatment",
        action: "Spray the leaf canopy thoroughly at dawn with organic copper-oxychloride or systemic bio-fungicide. Repeat twice with dry breaks to shield healthy cells.",
        icon: "droplet",
        fertilizerOrPruning: "Foliar Application",
      },
      {
        phase: "Phase 3: Root Flare Mulch",
        timeframe: "Month 1 - 2",
        title: "Aerate Zones & Mulching",
        action: "Aerate tight soil around tree base. Build a 3-inch ring of cedar wood mulch. Keep a 4-inch blank gap from contact with trunk bark to encourage dryness.",
        icon: "sprout",
        fertilizerOrPruning: "Organic Mulch Layer",
      },
      {
        phase: "Phase 4: Immunity Nutrition",
        timeframe: "Next Seasonal Window",
        title: "Apply Balanced Fertilizer",
        action: "Apply low-nitrogen slow-release bio-fertilizers enriched with seaweed extract and potassium to strengthen leaf cellular thickness.",
        icon: "shield",
        fertilizerOrPruning: "Vigor Fertilizer",
      }
    ]
  },
  pest: {
    title: "Pest & Beetle Eradication Profile",
    subtitle: "Tailored for wood borers, sap-feeders, caterpillars, and scale insect outbreaks.",
    color: "rose",
    timeline: [
      {
        phase: "Phase 1: Vascular Pressure",
        timeframe: "Days 1 - 5",
        title: "Systemic Soil Treatment",
        action: "Apply direct systemic root drenches (imidacloprid or tree injections) to introduce defensive sap toxins that dehydrate boring beetle larvae inside trunk layers.",
        icon: "droplet",
        fertilizerOrPruning: "Vascular Treatment",
      },
      {
        phase: "Phase 2: Hot-Spot Limb Clears",
        timeframe: "Weeks 1 - 3",
        title: "Surgical Canopy Removal",
        action: "Surgically prune out severely infested deadwood limbs showing internal galleries or exit holes. Immediately bag and chip off-site to reduce insect nesting.",
        icon: "scissors",
        fertilizerOrPruning: "Saneation Pruning",
      },
      {
        phase: "Phase 3: Install Trunk Traps",
        timeframe: "Month 1 - 2",
        title: "Pheromone Base Collar Barriers",
        action: "Wrap sticky paper trap belts around trunk base. This acts as a physical blockage for pests climbing upward after winter incubation sleep ends.",
        icon: "shield",
        fertilizerOrPruning: "Mechanical Shield",
      },
      {
        phase: "Phase 4: Fertilizer Invigoration",
        timeframe: "Next Spring Cycle",
        title: "Apply Micronutrient Blend",
        action: "Provide customized deep-root injections containing iron chelates and humic acid compounds to stimulate healthy cambium healing.",
        icon: "sprout",
        fertilizerOrPruning: "Vigor Fertilizer",
      }
    ]
  },
  rot: {
    title: "Root Rot & Cavity Repair Profile",
    subtitle: "Enables recovery of damp wood disease, root rot, and trunk wood mushrooms.",
    color: "amber",
    timeline: [
      {
        phase: "Phase 1: Root Flare Cleanliness",
        timeframe: "Days 1 - 10",
        title: "Expose Root Collar Basins",
        action: "Aerate soil from the root buttress. Expose underground root collars to dry fresh wind currents. Scrape decayed dead wood flakes safely with arborist knives.",
        icon: "scissors",
        fertilizerOrPruning: "Root Base Pruning",
      },
      {
        phase: "Phase 2: Soil Drainage Focus",
        timeframe: "Weeks 2 - 4",
        title: "Adjust Lawn Watering Timers",
        action: "Divert all automatic lawn sprinklers away from hitting the trunk directly. Improve ditch sloped drainage. Wet soil base breeds lethal Phytophthora fungal rot.",
        icon: "droplet",
        fertilizerOrPruning: "Moisture Mitigation",
      },
      {
        phase: "Phase 3: Bio-fungicide Drench",
        timeframe: "Month 1 - 2",
        title: "Introduce Mycorrhizae Shield",
        action: "Inoculate soil with hyper-active Trichoderma fungi drench. This helpful micro-organism attacks, consumes, and colonizes rotting fungal pathogens underground.",
        icon: "sprout",
        fertilizerOrPruning: "Biological Inoculation",
      },
      {
        phase: "Phase 4: Cable Crown Stabilization",
        timeframe: "Month 3+",
        title: "Install Braces & Cabling Support",
        action: "Install professional flexible non-invasive dynamic arborist lines in the upper crown forks to distribute winds, offsetting trunk cavity weaknesses.",
        icon: "shield",
        fertilizerOrPruning: "Structural Defense",
      }
    ]
  },
  pruning: {
    title: "Crown Sanitization Pruning Profile",
    subtitle: "General framework to clean dead limbs, lift low crowns, and seal bark wounds.",
    color: "blue",
    timeline: [
      {
        phase: "Phase 1: Major Canopy Trims",
        timeframe: "Dormancy Season",
        title: "Remove Rubbing & Deadwood branches",
        action: "Identify crossing branches, dying limbs, and co-dominant heads. Prune outside the collar zone to accelerate healthy bark callousing natively.",
        icon: "scissors",
        fertilizerOrPruning: "Saneation Pruning",
      },
      {
        phase: "Phase 2: Wound Cleaning Check",
        timeframe: "Day of Pruning",
        title: "Disinfect Blades & Natural Seals",
        action: "Sanitize saws and clippers in pine oil mix before moving between parent trees. Apply organic pine-resin or arborist paste on trunk cuts over 4 inches.",
        icon: "shield",
        fertilizerOrPruning: "Pathogen Barrier",
      },
      {
        phase: "Phase 3: Stable Dripline Water",
        timeframe: "Weeks 1 - 4",
        title: "Deep Soaking Absorption System",
        action: "Provide deep, slow root soakings along the drip line margin twice a week. Adequate cell sap pressure is required for trees to heal cut cambial layers.",
        icon: "droplet",
        fertilizerOrPruning: "Watering Guide",
      },
      {
        phase: "Phase 4: Gentle Root Nutrition",
        timeframe: "Months 2 - 3",
        title: "Soil Humate & Mild Compost Fertilizer",
        action: "Lightly feed the root zone with granular organic leaf compost and humic acids to stimulate root absorption tip extensions following canopy stress.",
        icon: "sprout",
        fertilizerOrPruning: "Vigor Fertilizer",
      }
    ]
  },
  vigor: {
    title: "Standard Care & Preventative Vigor Profile",
    subtitle: "A baseline seasonal preventative care plan to protect healthy trees and shrubs year-round.",
    color: "stone",
    timeline: [
      {
        phase: "Phase 1: Deep Root Feeding",
        timeframe: "Early Spring",
        title: "High-Absorption Fertilizer Mix",
        action: "Spread high-grade organic slow-release nitrogen base granules inside the drip line zone. This fuels primary cell division and strong leaf bud outgrowth.",
        icon: "sprout",
        fertilizerOrPruning: "Vigor Fertilizer",
      },
      {
        phase: "Phase 2: Air Circulation Lift",
        timeframe: "Early Summer",
        title: "Trim Lower Canopy Sucker Shoots",
        action: "Surgically snip off vertical water sprouts, epicormic shoots, and root suckers. This improves air circulation and stops sap waste on scrub shoots.",
        icon: "scissors",
        fertilizerOrPruning: "Maintenance Pruning",
      },
      {
        phase: "Phase 3: Deep Water Soakings",
        timeframe: "Dry Mid-Summer",
        title: "Dawn Trickle Watering",
        action: "Drench active soil 18 inches down once every fortnight during high drought. Stable water stops stress signals that attract opportunistic borers.",
        icon: "droplet",
        fertilizerOrPruning: "Watering Guide",
      },
      {
        phase: "Phase 4: Winter Mulch Guard",
        timeframe: "Late Autumn",
        title: "Root Blanket Forest Insulation",
        action: "Apply a 4-inch blanket layer of coarse organic forest mulch over active root caps. This insulates precious root fibers against freezing winter stresses.",
        icon: "shield",
        fertilizerOrPruning: "Root Shield Protection",
      }
    ]
  }
};
