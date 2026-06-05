export interface ServiceItem {
  id: string;
  title: string;
  shortDescription: string;
  longDescription: string;
  iconName: string;
  basePrice: number;
  priceUnit: string;
  duration: string;
  benefits: string[];
}

export type TreeSizeClass = "small" | "medium" | "large" | "colossal";

export interface TreeSizeOption {
  id: TreeSizeClass;
  label: string;
  heightRange: string;
  multiplier: number;
  baseCost: number;
}

export type ProximityRiskClass = "none" | "low" | "medium" | "high";

export interface ProximityRiskOption {
  id: ProximityRiskClass;
  label: string;
  description: string;
  flatFee: number;
}

export interface SelectedServiceOptions {
  tala: boolean;
  poda: boolean;
  destoconado: boolean;
  recogida: boolean;
}

export interface LeadRequest {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  treeSize: TreeSizeClass;
  risks: ProximityRiskClass[];
  selectedServices: string[];
  totalPriceEstimate: number;
  dateCreated: string;
  status: "pending" | "confirmed" | "completed";
  additionalNotes: string;
  aiDiagnosisReport?: string;
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
  imageBase64?: string;
  imageMime?: string;
}
