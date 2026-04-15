'use client';

import { useState, useCallback } from 'react';
import Link from 'next/link';
import {
  Calculator,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  IndianRupee,
  TrendingDown,
  FileText,
  Info,
} from 'lucide-react';
import { METRO_CITIES } from '@/lib/constants';
import {
  calculateHra,
  compareRegimes,
  formatCurrency,
} from '@/lib/tax-calculator';
import type { City, HraResult, RegimeComparisonResult } from '@/lib/types';
import AdSidebar from '@/components/ads/AdSidebar';
import AdBanner from '@/components/ads/AdBanner';

// ---------------------------------------------------------------------------
// Types for form state
// ---------------------------------------------------------------------------

type HraFormState = {
  basicSalary: string;
  da: string;
  hraReceived: string;
  rentPaid: string;
  city: string;
};

type RegimeFormState = {
  section80C: string;
  section80D: string;
  homeLoanInterest: string;
  otherDeductions: string;
  employerNps: string;
};

const INITIAL_HRA_FORM: HraFormState = {
  basicSalary: '',
  da: '',
  hraReceived: '',
  rentPaid: '',
  city: 'non-metro',
};

const INITIAL_REGIME_FORM: RegimeFormState = {
  section80C: '',
  section80D: '',
  homeLoanInterest: '',
  otherDeductions: '',
  employerNps: '',
};

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

export default function HraCalculator() {
  const [hraForm, setHraForm] = useState<HraFormState>(INITIAL_HRA_FORM);
  const [regimeForm, setRegimeForm] =
    useState<RegimeFormState>(INITIAL_REGIME_FORM);
  const [hraResult, setHraResult] = useState<HraResult | null>(null);
  const [regimeResult, setRegimeResult] =
    useState<RegimeComparisonResult | null>(null);
  const [showRegimeSection, setShowRegimeSection] = useState<boolean>(false);

  // Handlers
  const handleHraChange = useCallback(
    (
      e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
    ): void => {
      const { name, value } = e.target;
      setHraForm((prev: HraFormState) => ({ ...prev, [name]: value }));
    },
    []
  );

  const handleRegimeChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>): void => {
      const { name, value } = e.target;
      setRegimeForm((prev: RegimeFormState) => ({
        ...prev,
        [name]: value,
      }));
    },
    []
  );

  const calculateHraExemption = useCallback((): void => {
    const cityType: City =
      hraForm.city === 'non-metro' ? 'non-metro' : 'metro';

    const result: HraResult = calculateHra({
      basicSalary: parseFloat(hraForm.basicSalary) || 0,
      da: parseFloat(hraForm.da) || 0,
      hraReceived: parseFloat(hraForm.hraReceived) || 0,
      rentPaid: parseFloat(hraForm.rentPaid) || 0,
      city: cityType,
    });

    setHraResult(result);
    setShowRegimeSection(true);
  }, [hraForm]);

  const calculateRegimeComparison = useCallback((): void => {
    const cityType: City =
      hraForm.city === 'non-metro' ? 'non-metro' : 'metro';

    const result: RegimeComparisonResult = compareRegimes({
      basicSalary: parseFloat(hraForm.basicSalary) || 0,
      da: parseFloat(hraForm.da) || 0,
      hraReceived: parseFloat(hraForm.hraReceived) || 0,
      rentPaid: parseFloat(hraForm.rentPaid) || 0,
      city: cityType,
      section80C: parseFloat(regimeForm.section80C) || 0,
      section80D: parseFloat(regimeForm.section80D) || 0,
      homeLoanInterest: parseFloat(regimeForm.homeLoanInterest) || 0,
      otherDeductions: parseFloat(regimeForm.otherDeductions) || 0,
      employerNps: parseFloat(regimeForm.employerNps) || 0,
    });

    setRegimeResult(result);
  }, [hraForm, regimeForm]);

  const isHraFormValid: boolean =
    (parseFloat(hraForm.basicSalary) || 0) > 0 &&
    (parseFloat(hraForm.hraReceived) || 0) > 0 &&
    (parseFloat(hraForm.rentPaid) || 0) > 0;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">
          HRA Calculator &amp; Tax Regime Comparison
        </h1>
        <p className="mt-2 text-gray-600">
          Calculate your HRA exemption and compare old vs new tax regime for FY
          2025-26.
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* ============================================================== */}
        {/* CALCULATOR */}
        {/* ============================================================== */}
        <div className="flex-1 max-w-2xl space-y-8">
          {/* ---- Section 1: HRA Exemption ---- */}
          <section className="bg-white border border-gray-200 rounded-2xl p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-6 flex items-center gap-2">
              <Calculator className="w-5 h-5 text-green-600" />
              HRA Exemption Calculator
            </h2>

            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="basicSalary"
                    className="block text-sm font-medium text-gray-700 mb-1"
                  >
                    Basic Salary (Annual) <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">
                      ₹
                    </span>
                    <input
                      type="number"
                      id="basicSalary"
                      name="basicSalary"
                      value={hraForm.basicSalary}
                      onChange={handleHraChange}
                      placeholder="6,00,000"
                      aria-required="true"
                      className="w-full pl-7 pr-4 py-2.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="da"
                    className="block text-sm font-medium text-gray-700 mb-1"
                  >
                    Dearness Allowance (Annual)
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">
                      ₹
                    </span>
                    <input
                      type="number"
                      id="da"
                      name="da"
                      value={hraForm.da}
                      onChange={handleHraChange}
                      placeholder="0"
                      className="w-full pl-7 pr-4 py-2.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="hraReceived"
                    className="block text-sm font-medium text-gray-700 mb-1"
                  >
                    HRA Received (Annual) <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">
                      ₹
                    </span>
                    <input
                      type="number"
                      id="hraReceived"
                      name="hraReceived"
                      value={hraForm.hraReceived}
                      onChange={handleHraChange}
                      placeholder="2,40,000"
                      aria-required="true"
                      className="w-full pl-7 pr-4 py-2.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="rentPaid"
                    className="block text-sm font-medium text-gray-700 mb-1"
                  >
                    Rent Paid (Annual) <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">
                      ₹
                    </span>
                    <input
                      type="number"
                      id="rentPaid"
                      name="rentPaid"
                      value={hraForm.rentPaid}
                      onChange={handleHraChange}
                      placeholder="1,80,000"
                      aria-required="true"
                      className="w-full pl-7 pr-4 py-2.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label
                  htmlFor="city"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  City
                </label>
                <select
                  id="city"
                  name="city"
                  value={hraForm.city}
                  onChange={handleHraChange}
                  aria-label="City selection"
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none bg-white"
                >
                  {METRO_CITIES.map((c: string) => (
                    <option key={c} value={c}>
                      {c} (Metro - 50%)
                    </option>
                  ))}
                  <option value="non-metro">
                    Other (Non-metro - 40%)
                  </option>
                </select>
              </div>

              <button
                type="button"
                onClick={calculateHraExemption}
                disabled={!isHraFormValid}
                className={`w-full flex items-center justify-center gap-2 px-6 py-3 font-semibold rounded-xl transition-all ${
                  isHraFormValid
                    ? 'bg-green-600 text-white hover:bg-green-700 cursor-pointer'
                    : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                }`}
              >
                <Calculator className="w-5 h-5" />
                Calculate HRA Exemption
              </button>
            </div>

            {/* HRA Results */}
            {hraResult && (
              <div className="mt-6 bg-green-50 border border-green-200 rounded-xl p-6">
                <h3 className="font-semibold text-green-800 mb-4 flex items-center gap-2">
                  <IndianRupee className="w-5 h-5" />
                  HRA Exemption Breakdown
                </h3>

                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">
                      1. Actual HRA received
                    </span>
                    <span className="font-medium">
                      {formatCurrency(hraResult.actualHra)}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">
                      2.{' '}
                      {hraForm.city !== 'non-metro' ? '50%' : '40%'} of
                      (Basic + DA)
                    </span>
                    <span className="font-medium">
                      {formatCurrency(hraResult.salaryPercent)}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">
                      3. Rent paid - 10% of (Basic + DA)
                    </span>
                    <span className="font-medium">
                      {formatCurrency(hraResult.rentMinus10)}
                    </span>
                  </div>
                  <div className="border-t border-green-300 pt-3 flex justify-between">
                    <span className="font-semibold text-green-800">
                      HRA Exemption (Minimum of above)
                    </span>
                    <span className="font-bold text-green-700 text-lg">
                      {formatCurrency(hraResult.exemptHra)}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Taxable HRA</span>
                    <span className="font-medium text-red-600">
                      {formatCurrency(hraResult.taxableHra)}
                    </span>
                  </div>
                </div>
              </div>
            )}
          </section>

          {/* Ad between sections */}
          <AdBanner slot="calculator-mid-1" format="horizontal" />

          {/* ---- Section 2: Regime Comparison ---- */}
          {showRegimeSection && (
            <section className="bg-white border border-gray-200 rounded-2xl p-6">
              <button
                type="button"
                onClick={() =>
                  setShowRegimeSection(!showRegimeSection)
                }
                className="flex items-center justify-between w-full text-left"
                aria-expanded={showRegimeSection}
              >
                <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                  <TrendingDown className="w-5 h-5 text-indigo-600" />
                  Old vs New Regime Comparison
                </h2>
                {showRegimeSection ? (
                  <ChevronUp className="w-5 h-5 text-gray-400" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-gray-400" />
                )}
              </button>

              <p className="mt-2 text-sm text-gray-500">
                Enter your additional deductions to compare both regimes.
              </p>

              <div className="mt-6 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="section80C"
                      className="block text-sm font-medium text-gray-700 mb-1"
                    >
                      Section 80C (max ₹1.5L)
                    </label>
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">
                        ₹
                      </span>
                      <input
                        type="number"
                        id="section80C"
                        name="section80C"
                        value={regimeForm.section80C}
                        onChange={handleRegimeChange}
                        placeholder="1,50,000"
                        className="w-full pl-7 pr-4 py-2.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
                      />
                    </div>
                    <p className="text-xs text-gray-400 mt-1">
                      PPF, ELSS, LIC, etc.
                    </p>
                  </div>

                  <div>
                    <label
                      htmlFor="section80D"
                      className="block text-sm font-medium text-gray-700 mb-1"
                    >
                      Section 80D
                    </label>
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">
                        ₹
                      </span>
                      <input
                        type="number"
                        id="section80D"
                        name="section80D"
                        value={regimeForm.section80D}
                        onChange={handleRegimeChange}
                        placeholder="25,000"
                        className="w-full pl-7 pr-4 py-2.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
                      />
                    </div>
                    <p className="text-xs text-gray-400 mt-1">
                      Health insurance premium
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="homeLoanInterest"
                      className="block text-sm font-medium text-gray-700 mb-1"
                    >
                      Home Loan Interest (max ₹2L)
                    </label>
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">
                        ₹
                      </span>
                      <input
                        type="number"
                        id="homeLoanInterest"
                        name="homeLoanInterest"
                        value={regimeForm.homeLoanInterest}
                        onChange={handleRegimeChange}
                        placeholder="0"
                        className="w-full pl-7 pr-4 py-2.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
                      />
                    </div>
                    <p className="text-xs text-gray-400 mt-1">
                      Section 24
                    </p>
                  </div>

                  <div>
                    <label
                      htmlFor="otherDeductions"
                      className="block text-sm font-medium text-gray-700 mb-1"
                    >
                      Other Deductions
                    </label>
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">
                        ₹
                      </span>
                      <input
                        type="number"
                        id="otherDeductions"
                        name="otherDeductions"
                        value={regimeForm.otherDeductions}
                        onChange={handleRegimeChange}
                        placeholder="0"
                        className="w-full pl-7 pr-4 py-2.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
                      />
                    </div>
                    <p className="text-xs text-gray-400 mt-1">
                      80E, 80G, etc.
                    </p>
                  </div>
                </div>

                <div className="sm:w-1/2">
                  <label
                    htmlFor="employerNps"
                    className="block text-sm font-medium text-gray-700 mb-1"
                  >
                    Employer NPS Contribution
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">
                      ₹
                    </span>
                    <input
                      type="number"
                      id="employerNps"
                      name="employerNps"
                      value={regimeForm.employerNps}
                      onChange={handleRegimeChange}
                      placeholder="0"
                      className="w-full pl-7 pr-4 py-2.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
                    />
                  </div>
                  <p className="text-xs text-gray-400 mt-1">
                    80CCD(2) - employer contribution
                  </p>
                </div>

                <button
                  type="button"
                  onClick={calculateRegimeComparison}
                  className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-indigo-600 text-white font-semibold rounded-xl hover:bg-indigo-700 transition-colors cursor-pointer"
                >
                  <Calculator className="w-5 h-5" />
                  Compare Tax Regimes
                </button>
              </div>

              {/* Regime Results */}
              {regimeResult && (
                <div className="mt-8 space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Old Regime Card */}
                    <div className="bg-orange-50 border border-orange-200 rounded-xl p-5">
                      <h4 className="font-semibold text-orange-800 mb-2">
                        Old Regime Tax
                      </h4>
                      <p className="text-3xl font-bold text-orange-700">
                        {formatCurrency(regimeResult.oldRegimeTax)}
                      </p>
                      <div className="mt-3 space-y-1 text-xs text-orange-600">
                        <p>
                          HRA Exemption:{' '}
                          {formatCurrency(regimeResult.hraExemption)}
                        </p>
                        <p>
                          Total Deductions:{' '}
                          {formatCurrency(regimeResult.totalOldDeductions)}
                        </p>
                      </div>
                    </div>

                    {/* New Regime Card */}
                    <div className="bg-blue-50 border border-blue-200 rounded-xl p-5">
                      <h4 className="font-semibold text-blue-800 mb-2">
                        New Regime Tax
                      </h4>
                      <p className="text-3xl font-bold text-blue-700">
                        {formatCurrency(regimeResult.newRegimeTax)}
                      </p>
                      <div className="mt-3 space-y-1 text-xs text-blue-600">
                        <p>Standard Deduction: ₹75,000</p>
                        <p>Limited deductions allowed</p>
                      </div>
                    </div>
                  </div>

                  {/* Verdict */}
                  <div
                    className={`rounded-xl p-6 text-center ${
                      regimeResult.savings >= 0
                        ? 'bg-green-50 border border-green-200'
                        : 'bg-blue-50 border border-blue-200'
                    }`}
                  >
                    <p
                      className={`text-lg font-bold ${
                        regimeResult.savings >= 0
                          ? 'text-green-700'
                          : 'text-blue-700'
                      }`}
                    >
                      {regimeResult.savings >= 0
                        ? `Old regime saves you ${formatCurrency(regimeResult.savings)}`
                        : `New regime saves you ${formatCurrency(Math.abs(regimeResult.savings))}`}
                    </p>
                    <p className="text-sm text-gray-600 mt-1">
                      Recommended:{' '}
                      <strong>
                        {regimeResult.recommendedRegime === 'old'
                          ? 'Old Regime'
                          : 'New Regime'}
                      </strong>
                    </p>
                  </div>

                  {/* CTA */}
                  {regimeResult.needsRentReceipts ? (
                    <div className="bg-indigo-50 border border-indigo-200 rounded-xl p-6 text-center">
                      <p className="text-gray-700 mb-4 flex items-center justify-center gap-2">
                        <FileText className="w-5 h-5 text-indigo-600" />
                        <strong>
                          You need rent receipts for HRA exemption!
                        </strong>
                      </p>
                      <Link
                        href="/generate"
                        className="inline-flex items-center gap-2 px-8 py-3 bg-indigo-600 text-white font-semibold rounded-xl hover:bg-indigo-700 transition-colors"
                      >
                        Generate Rent Receipts Now
                        <ArrowRight className="w-5 h-5" />
                      </Link>
                    </div>
                  ) : (
                    <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 text-center">
                      <p className="text-sm text-gray-500 flex items-center justify-center gap-2">
                        <Info className="w-4 h-4" />
                        You don&apos;t need rent receipts under the new
                        regime, but you may still want them for records.
                      </p>
                    </div>
                  )}
                </div>
              )}
            </section>
          )}
        </div>

        {/* ============================================================== */}
        {/* SIDEBAR AD */}
        {/* ============================================================== */}
        <aside className="hidden lg:block shrink-0">
          <div className="sticky top-24">
            <AdSidebar slot="calculator-sidebar-1" />
          </div>
        </aside>
      </div>
    </div>
  );
}
