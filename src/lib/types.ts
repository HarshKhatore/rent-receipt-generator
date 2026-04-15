// ============================================================================
// Shared Types for Rent Receipt Generator
// ============================================================================

// --- Tax Calculator Types ---

export type TaxRegime = 'old' | 'new';
export type City = 'metro' | 'non-metro';

export type HraInput = {
  basicSalary: number;
  da: number;
  hraReceived: number;
  rentPaid: number;
  city: City;
};

export type HraResult = {
  exemptHra: number;
  taxableHra: number;
  actualHra: number;
  salaryPercent: number;
  rentMinus10: number;
};

export type RegimeComparisonInput = {
  basicSalary: number;
  da: number;
  hraReceived: number;
  rentPaid: number;
  city: City;
  section80C: number;
  section80D: number;
  homeLoanInterest: number;
  otherDeductions: number;
  employerNps: number;
};

export type RegimeComparisonResult = {
  oldRegimeTax: number;
  newRegimeTax: number;
  savings: number;
  recommendedRegime: TaxRegime;
  needsRentReceipts: boolean;
  hraExemption: number;
  totalOldDeductions: number;
};

// --- PDF Generator Types ---

export type ReceiptData = {
  tenantName: string;
  landlordName: string;
  landlordPan: string;
  address: string;
  monthlyRent: number;
  fromMonth: number;
  fromYear: number;
  toMonth: number;
  toYear: number;
  paymentMode: string;
  relationshipWithLandlord: string;
  tenantSignature?: string;
  landlordSignature?: string;
  includeRevenueStamp: boolean;
};

// --- Form Types ---

export type ReceiptFormData = {
  tenantName: string;
  landlordName: string;
  landlordPan: string;
  address: string;
  monthlyRent: string;
  fromMonth: string;
  fromYear: string;
  toMonth: string;
  toYear: string;
  paymentMode: string;
  relationshipWithLandlord: string;
  includeRevenueStamp: boolean;
};

// --- UI Types ---

export type ToolCard = {
  href: string;
  title: string;
  description: string;
  icon: string;
  color: string;
  badge?: string;
};
