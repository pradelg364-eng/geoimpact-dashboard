export type ImpactLevel = "Low" | "Medium" | "High";
export type Confidence = "Low" | "Medium" | "High";
export type AlertStatus = "New" | "Under Review" | "Reviewed";

export type Category =
  | "Export Controls"
  | "Sanctions"
  | "Trade Policy"
  | "Healthcare Regulation"
  | "Medical Device Regulation"
  | "Government Policy"
  | "Industrial Policy"
  | "Supply Chain"
  | "Political Development"
  | "Cybersecurity"
  | "Public Procurement"
  | "Environmental Regulation";

export type BusinessArea =
  | "Manufacturing"
  | "Production Sites"
  | "Supply Chain"
  | "Procurement"
  | "Medical Imaging"
  | "Diagnostics"
  | "Advanced Therapies"
  | "Varian"
  | "Digital Health"
  | "Components"
  | "Rare Earth Materials"
  | "Semiconductors"
  | "Electronics"
  | "International Trade"
  | "Regulatory Compliance"
  | "Market Access"
  | "Sales"
  | "Country Operations"
  | "Research & Development";

export type EvidenceType = "Direct evidence" | "Reasonable inference" | "Speculation";

export interface ImpactArea {
  area: BusinessArea;
  evidence: EvidenceType;
  note: string;
}

export interface Alert {
  id: string;
  title: string;
  country: string;
  region: string;
  category: Category;
  publicationDate: string; // ISO
  sourceName: string;
  sourceLogo?: string; // emoji or letter fallback
  sourceUrl: string;
  status: AlertStatus;
  impactLevel: ImpactLevel;
  confidence: Confidence;

  summary: string[]; // <= 6 bullets
  impactAreas: ImpactArea[];
  noConnection?: boolean;
  reasoning: string[];
  executiveMessage: string;
  impactRationale: string;
  confidenceRationale: string;
  stakeholders: string[];
  recommendedActions: string[];

  pinned?: boolean;
  flagged?: boolean;
  reviewedAt?: string;
  notes?: string;
}
