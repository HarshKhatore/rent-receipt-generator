// ============================================================================
// Indian Income Tax Calculator - Pure TypeScript Functions
// ============================================================================

import type {
  City,
  HraInput,
  HraResult,
  RegimeComparisonInput,
  RegimeComparisonResult,
  TaxRegime,
} from './types';

/**
 * 8 metro cities as per 2026 rules for HRA calculation (50% of basic+DA).
 * Non-metro cities get 40%.
 */
export const METRO_CITIES: string[] = [
  'Delhi',
  'Mumbai',
  'Chennai',
  'Kolkata',
  'Bengaluru',
  'Pune',
  'Hyderabad',
  'Ahmedabad',
];

/**
 * Calculate HRA exemption using the standard 3-value minimum formula.
 *
 * Exempt HRA = min of:
 *   1. Actual HRA received from employer
 *   2. 50% of (basic + DA) for metro, 40% for non-metro
 *   3. Rent paid - 10% of (basic + DA)
 */
export function calculateHra(input: HraInput): HraResult {
  const { basicSalary, da, hraReceived, rentPaid, city } = input;
  const basicPlusDa: number = basicSalary + da;

  const actualHra: number = hraReceived;
  const salaryPercent: number =
    city === 'metro' ? basicPlusDa * 0.5 : basicPlusDa * 0.4;
  const rentMinus10: number = Math.max(0, rentPaid - basicPlusDa * 0.1);

  const exemptHra: number = Math.min(actualHra, salaryPercent, rentMinus10);
  const taxableHra: number = Math.max(0, hraReceived - exemptHra);

  return {
    exemptHra,
    taxableHra,
    actualHra,
    salaryPercent,
    rentMinus10,
  };
}

/**
 * Calculate income tax under the Old Regime.
 *
 * Slabs:
 *   0 - 2,50,000       : 0%
 *   2,50,001 - 5,00,000 : 5%
 *   5,00,001 - 10,00,000: 20%
 *   10,00,001+          : 30%
 *
 * Plus 4% Health & Education Cess on total tax.
 */
export function calculateOldRegimeTax(taxableIncome: number): number {
  if (taxableIncome <= 0) return 0;

  let tax: number = 0;

  if (taxableIncome > 1000000) {
    tax += (taxableIncome - 1000000) * 0.3;
    tax += 500000 * 0.2; // 5L - 10L slab
    tax += 250000 * 0.05; // 2.5L - 5L slab
  } else if (taxableIncome > 500000) {
    tax += (taxableIncome - 500000) * 0.2;
    tax += 250000 * 0.05;
  } else if (taxableIncome > 250000) {
    tax += (taxableIncome - 250000) * 0.05;
  }

  // 4% Health & Education Cess
  tax = tax + tax * 0.04;

  return Math.round(tax);
}

/**
 * Calculate income tax under the New Regime (FY 2025-26 / AY 2026-27 onwards).
 *
 * Slabs:
 *   0 - 4,00,000       : 0%
 *   4,00,001 - 8,00,000 : 5%
 *   8,00,001 - 12,00,000: 10%
 *   12,00,001 - 16,00,000: 15%
 *   16,00,001 - 20,00,000: 20%
 *   20,00,001 - 24,00,000: 25%
 *   24,00,001+           : 30%
 *
 * Rebate u/s 87A: If taxable income <= 12,00,000, tax = 0.
 * Plus 4% Health & Education Cess.
 */
export function calculateNewRegimeTax(taxableIncome: number): number {
  if (taxableIncome <= 0) return 0;

  // Rebate u/s 87A for new regime
  if (taxableIncome <= 1200000) return 0;

  let tax: number = 0;
  let remaining: number = taxableIncome;

  const slabs: Array<{ limit: number; rate: number }> = [
    { limit: 400000, rate: 0 },
    { limit: 400000, rate: 0.05 },
    { limit: 400000, rate: 0.1 },
    { limit: 400000, rate: 0.15 },
    { limit: 400000, rate: 0.2 },
    { limit: 400000, rate: 0.25 },
    { limit: Infinity, rate: 0.3 },
  ];

  for (const slab of slabs) {
    if (remaining <= 0) break;
    const taxableInSlab: number = Math.min(remaining, slab.limit);
    tax += taxableInSlab * slab.rate;
    remaining -= taxableInSlab;
  }

  // 4% Health & Education Cess
  tax = tax + tax * 0.04;

  return Math.round(tax);
}

/**
 * Compare Old vs New tax regime and recommend which is better.
 *
 * Old Regime deductions:
 *   - HRA exemption
 *   - Section 80C (max 1,50,000)
 *   - Section 80D
 *   - Home Loan Interest u/s 24 (max 2,00,000)
 *   - Other deductions (80E, 80G, etc.)
 *   - Standard deduction (50,000)
 *   - Employer NPS 80CCD(2)
 *
 * New Regime deductions:
 *   - Standard deduction (75,000)
 *   - Employer NPS 80CCD(2) (up to 14% of basic salary)
 */
export function compareRegimes(
  input: RegimeComparisonInput
): RegimeComparisonResult {
  const {
    basicSalary,
    da,
    hraReceived,
    rentPaid,
    city,
    section80C,
    section80D,
    homeLoanInterest,
    otherDeductions,
    employerNps,
  } = input;

  const grossIncome: number = basicSalary + da + hraReceived;

  // --- Old Regime ---
  const hraResult: HraResult = calculateHra({
    basicSalary,
    da,
    hraReceived,
    rentPaid,
    city,
  });

  const capped80C: number = Math.min(section80C, 150000);
  const cappedHomeLoan: number = Math.min(homeLoanInterest, 200000);
  const oldStandardDeduction: number = 50000;

  const totalOldDeductions: number =
    hraResult.exemptHra +
    capped80C +
    section80D +
    cappedHomeLoan +
    otherDeductions +
    oldStandardDeduction +
    employerNps;

  const oldTaxableIncome: number = Math.max(
    0,
    grossIncome - totalOldDeductions
  );
  const oldRegimeTax: number = calculateOldRegimeTax(oldTaxableIncome);

  // --- New Regime ---
  const newStandardDeduction: number = 75000;
  const cappedEmployerNps: number = Math.min(
    employerNps,
    basicSalary * 0.14
  );
  const newTaxableIncome: number = Math.max(
    0,
    grossIncome - newStandardDeduction - cappedEmployerNps
  );
  const newRegimeTax: number = calculateNewRegimeTax(newTaxableIncome);

  // Positive savings = old regime is better
  const savings: number = newRegimeTax - oldRegimeTax;
  const recommendedRegime: TaxRegime = savings >= 0 ? 'old' : 'new';

  // User needs rent receipts if old regime is better and HRA exemption > 0
  const needsRentReceipts: boolean =
    recommendedRegime === 'old' && hraResult.exemptHra > 0;

  return {
    oldRegimeTax,
    newRegimeTax,
    savings,
    recommendedRegime,
    needsRentReceipts,
    hraExemption: hraResult.exemptHra,
    totalOldDeductions,
  };
}

/**
 * Format a number as Indian Rupees with the Indian numbering system.
 * Example: 123456 -> "₹1,23,456"
 */
export function formatCurrency(amount: number): string {
  const isNegative: boolean = amount < 0;
  const absAmount: number = Math.abs(Math.round(amount));
  const numStr: string = absAmount.toString();

  if (numStr.length <= 3) {
    return `${isNegative ? '-' : ''}₹${numStr}`;
  }

  // Last 3 digits
  const lastThree: string = numStr.slice(-3);
  const remaining: string = numStr.slice(0, -3);

  // Group remaining digits in pairs (Indian system: lakhs, crores)
  const grouped: string = remaining.replace(/\B(?=(\d{2})+(?!\d))/g, ',');

  return `${isNegative ? '-' : ''}₹${grouped},${lastThree}`;
}
