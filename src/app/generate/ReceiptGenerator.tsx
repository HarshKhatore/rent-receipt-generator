'use client';

import { useState, useRef, useCallback, useEffect } from 'react';
import SignatureCanvas from 'react-signature-canvas';
import {
  FileText,
  AlertTriangle,
  Info,
  ChevronDown,
  ChevronUp,
  Loader2,
  Eraser,
} from 'lucide-react';
import { MONTHS, PAYMENT_MODES, RELATIONSHIPS } from '@/lib/constants';
import { generateReceiptPdf } from '@/lib/pdf-generator';
import type { ReceiptFormData, ReceiptData } from '@/lib/types';
import AdSidebar from '@/components/ads/AdSidebar';
import AdInterstitial from '@/components/ads/AdInterstitial';

// ---------------------------------------------------------------------------
// Initial form state
// ---------------------------------------------------------------------------

const currentYear: number = new Date().getFullYear();
const currentMonth: number = new Date().getMonth();

// Default: April of current FY to March of next year
const defaultFromMonth: string = '3'; // April - start of Indian FY
const defaultFromYear: string =
  currentMonth >= 3 ? currentYear.toString() : (currentYear - 1).toString();
const defaultToMonth: string = '2'; // March
const defaultToYear: string =
  currentMonth >= 3
    ? (currentYear + 1).toString()
    : currentYear.toString();

const INITIAL_FORM: ReceiptFormData = {
  tenantName: '',
  landlordName: '',
  landlordPan: '',
  address: '',
  monthlyRent: '',
  fromMonth: defaultFromMonth,
  fromYear: defaultFromYear,
  toMonth: defaultToMonth,
  toYear: defaultToYear,
  paymentMode: 'Bank Transfer',
  relationshipWithLandlord: 'Unrelated',
  includeRevenueStamp: false,
};

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

export default function ReceiptGenerator() {
  const [form, setForm] = useState<ReceiptFormData>(INITIAL_FORM);
  const [showSignatures, setShowSignatures] = useState<boolean>(false);
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [showInterstitial, setShowInterstitial] = useState<boolean>(false);
  const [receiptCount, setReceiptCount] = useState<number>(0);
  const [generationError, setGenerationError] = useState<string | null>(null);

  const tenantSigRef = useRef<SignatureCanvas | null>(null);
  const landlordSigRef = useRef<SignatureCanvas | null>(null);

  // ---- Derived values ----
  const monthlyRentNum: number = parseFloat(form.monthlyRent) || 0;
  const annualRent: number = monthlyRentNum * 12;
  const needsPan: boolean = annualRent > 100000 && !form.landlordPan.trim();
  const highCashWarning: boolean =
    form.paymentMode === 'Cash' && monthlyRentNum > 16666;
  const section269Warning: boolean = annualRent > 200000;
  const isParent: boolean = form.relationshipWithLandlord === 'Parent';

  const isPanFormatValid = (pan: string): boolean => {
    if (!pan.trim()) return true; // Empty is ok (it's optional)
    return /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/.test(pan.toUpperCase());
  };
  const panFormatError: boolean =
    form.landlordPan.trim().length > 0 && !isPanFormatValid(form.landlordPan);

  const isDateRangeValid: boolean = (() => {
    const fromM: number = parseInt(form.fromMonth, 10);
    const fromY: number = parseInt(form.fromYear, 10);
    const toM: number = parseInt(form.toMonth, 10);
    const toY: number = parseInt(form.toYear, 10);
    return fromY < toY || (fromY === toY && fromM <= toM);
  })();

  const isFormValid: boolean =
    form.tenantName.trim().length > 0 &&
    form.landlordName.trim().length > 0 &&
    form.address.trim().length > 0 &&
    monthlyRentNum > 0 &&
    monthlyRentNum <= 10000000 &&
    !panFormatError &&
    isDateRangeValid;

  // ---- Handlers ----
  const handleChange = useCallback(
    (
      e: React.ChangeEvent<
        HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
      >
    ): void => {
      const { name, value, type } = e.target;
      const checked =
        type === 'checkbox' ? (e.target as HTMLInputElement).checked : false;

      setForm((prev: ReceiptFormData) => ({
        ...prev,
        [name]: type === 'checkbox' ? checked : value,
      }));
    },
    []
  );

  // Persist form to localStorage
  const isFirstRender = useRef(true);
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      try {
        const saved = localStorage.getItem('receiptForm');
        if (saved) {
          const parsed = JSON.parse(saved) as Partial<ReceiptFormData>;
          setForm(prev => ({ ...prev, ...parsed }));
        }
      } catch {
        // Ignore
      }
      return;
    }
    try {
      localStorage.setItem('receiptForm', JSON.stringify(form));
    } catch {
      // Ignore storage errors
    }
  }, [form]);

  const handlePaymentModeChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>): void => {
      setForm((prev: ReceiptFormData) => ({
        ...prev,
        paymentMode: e.target.value,
      }));
    },
    []
  );

  // Calculate number of months in range
  const calculateReceiptCount = useCallback((): number => {
    const fromM: number = parseInt(form.fromMonth, 10);
    const fromY: number = parseInt(form.fromYear, 10);
    const toM: number = parseInt(form.toMonth, 10);
    const toY: number = parseInt(form.toYear, 10);

    let count: number = 0;
    let m: number = fromM;
    let y: number = fromY;

    while (y < toY || (y === toY && m <= toM)) {
      count++;
      m++;
      if (m > 11) {
        m = 0;
        y++;
      }
    }
    return count;
  }, [form.fromMonth, form.fromYear, form.toMonth, form.toYear]);

  const handleGenerate = useCallback((): void => {
    if (!isFormValid) return;

    setIsGenerating(true);
    setGenerationError(null);

    // Small delay to show spinner
    setTimeout(() => {
      const tenantSig: string | undefined = tenantSigRef.current?.isEmpty()
        ? undefined
        : tenantSigRef.current?.getTrimmedCanvas().toDataURL('image/png');
      const landlordSig: string | undefined =
        landlordSigRef.current?.isEmpty()
          ? undefined
          : landlordSigRef.current
              ?.getTrimmedCanvas()
              .toDataURL('image/png');

      const receiptData: ReceiptData = {
        tenantName: form.tenantName.trim(),
        landlordName: form.landlordName.trim(),
        landlordPan: form.landlordPan.trim(),
        address: form.address.trim(),
        monthlyRent: monthlyRentNum,
        fromMonth: parseInt(form.fromMonth, 10),
        fromYear: parseInt(form.fromYear, 10),
        toMonth: parseInt(form.toMonth, 10),
        toYear: parseInt(form.toYear, 10),
        paymentMode: form.paymentMode,
        relationshipWithLandlord: form.relationshipWithLandlord,
        tenantSignature: tenantSig,
        landlordSignature: landlordSig,
        includeRevenueStamp: form.includeRevenueStamp,
      };

      const count: number = calculateReceiptCount();
      setReceiptCount(count);

      try {
        generateReceiptPdf(receiptData);
      } catch (err) {
        setIsGenerating(false);
        setGenerationError('Failed to generate PDF. Please try again.');
        return;
      }

      setIsGenerating(false);
      setShowInterstitial(true);
    }, 500);
  }, [form, isFormValid, monthlyRentNum, calculateReceiptCount]);

  const handleDownloadAgain = useCallback((): void => {
    // The PDF was already downloaded via generateReceiptPdf.
    // This is for the interstitial's callback.
    setShowInterstitial(false);
  }, []);

  // Year options
  const yearOptions: number[] = [];
  for (let y = currentYear - 2; y <= currentYear + 2; y++) {
    yearOptions.push(y);
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">
          Generate Rent Receipts
        </h1>
        <p className="mt-2 text-gray-600">
          Fill in the details below to generate professional rent receipts for
          HRA tax exemption.
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* ============================================================== */}
        {/* FORM */}
        {/* ============================================================== */}
        <div className="flex-1 max-w-2xl">
          <div className="space-y-8">
            {/* ---- Tenant Details ---- */}
            <section className="bg-white border border-gray-200 rounded-2xl p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <FileText className="w-5 h-5 text-indigo-600" />
                Tenant Details
              </h2>

              <div>
                <label
                  htmlFor="tenantName"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Tenant Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  id="tenantName"
                  name="tenantName"
                  value={form.tenantName}
                  onChange={handleChange}
                  required
                  aria-required="true"
                  placeholder="Enter your full name"
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-colors"
                />
              </div>
            </section>

            {/* ---- Landlord Details ---- */}
            <section className="bg-white border border-gray-200 rounded-2xl p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">
                Landlord Details
              </h2>

              <div className="space-y-4">
                <div>
                  <label
                    htmlFor="landlordName"
                    className="block text-sm font-medium text-gray-700 mb-1"
                  >
                    Landlord Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="landlordName"
                    name="landlordName"
                    value={form.landlordName}
                    onChange={handleChange}
                    required
                    aria-required="true"
                    placeholder="Enter landlord's full name"
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="landlordPan"
                    className="block text-sm font-medium text-gray-700 mb-1"
                  >
                    Landlord PAN
                  </label>
                  <input
                    type="text"
                    id="landlordPan"
                    name="landlordPan"
                    value={form.landlordPan}
                    onChange={handleChange}
                    placeholder="ABCDE1234F"
                    maxLength={10}
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-colors uppercase"
                  />
                  <p className="mt-1 text-xs text-gray-500">
                    Required if annual rent exceeds ₹1,00,000
                  </p>
                  {needsPan && (
                    <div className="mt-2 flex items-center gap-2 text-orange-600 text-sm">
                      <AlertTriangle className="w-4 h-4 shrink-0" />
                      Landlord PAN is mandatory for rent &gt; ₹1,00,000/year
                    </div>
                  )}
                  {panFormatError && (
                    <div className="mt-2 flex items-center gap-2 text-red-600 text-sm">
                      <AlertTriangle className="w-4 h-4 shrink-0" />
                      Invalid PAN format. Expected: ABCDE1234F
                    </div>
                  )}
                </div>

                {/* Relationship */}
                <div>
                  <label
                    htmlFor="relationshipWithLandlord"
                    className="block text-sm font-medium text-gray-700 mb-1"
                  >
                    Relationship with Landlord{' '}
                    <span className="inline-flex items-center px-2 py-0.5 bg-orange-100 text-orange-700 text-xs font-semibold rounded-full ml-1">
                      NEW 2026 Rule
                    </span>
                  </label>
                  <select
                    id="relationshipWithLandlord"
                    name="relationshipWithLandlord"
                    value={form.relationshipWithLandlord}
                    onChange={handleChange}
                    aria-label="Relationship with landlord"
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-colors bg-white"
                  >
                    {RELATIONSHIPS.map((r: string) => (
                      <option key={r} value={r}>
                        {r}
                      </option>
                    ))}
                  </select>
                  {isParent && (
                    <div className="mt-2 flex items-start gap-2 text-blue-600 text-sm bg-blue-50 p-3 rounded-lg">
                      <Info className="w-4 h-4 mt-0.5 shrink-0" />
                      Your parent must declare this as rental income in their
                      ITR.
                    </div>
                  )}
                </div>
              </div>
            </section>

            {/* ---- Property & Rent ---- */}
            <section className="bg-white border border-gray-200 rounded-2xl p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">
                Property & Rent Details
              </h2>

              <div className="space-y-4">
                <div>
                  <label
                    htmlFor="address"
                    className="block text-sm font-medium text-gray-700 mb-1"
                  >
                    Property Address <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    id="address"
                    name="address"
                    value={form.address}
                    onChange={handleChange}
                    required
                    aria-required="true"
                    rows={3}
                    placeholder="Enter full property address"
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-colors resize-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="monthlyRent"
                    className="block text-sm font-medium text-gray-700 mb-1"
                  >
                    Monthly Rent (₹) <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="number"
                    id="monthlyRent"
                    name="monthlyRent"
                    value={form.monthlyRent}
                    onChange={handleChange}
                    required
                    aria-required="true"
                    min={0}
                    placeholder="Enter monthly rent amount"
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-colors"
                  />
                  {monthlyRentNum > 0 && (
                    <p className="mt-1 text-sm text-gray-500">
                      Annual total: ₹
                      {annualRent.toLocaleString('en-IN')}
                    </p>
                  )}
                  {section269Warning && (
                    <div className="mt-2 flex items-center gap-2 text-orange-600 text-sm">
                      <AlertTriangle className="w-4 h-4 shrink-0" />
                      For rent &gt; ₹2,00,000/year, avoid cash payments
                      (Section 269ST).
                    </div>
                  )}
                </div>

                {/* Rent Period */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      From
                    </label>
                    <div className="flex gap-2">
                      <select
                        name="fromMonth"
                        value={form.fromMonth}
                        onChange={handleChange}
                        aria-label="From month"
                        className="flex-1 px-3 py-2.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none bg-white text-sm"
                      >
                        {MONTHS.map((m: string, i: number) => (
                          <option key={m} value={i}>
                            {m}
                          </option>
                        ))}
                      </select>
                      <select
                        name="fromYear"
                        value={form.fromYear}
                        onChange={handleChange}
                        aria-label="From year"
                        className="w-24 px-3 py-2.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none bg-white text-sm"
                      >
                        {yearOptions.map((y: number) => (
                          <option key={y} value={y}>
                            {y}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      To
                    </label>
                    <div className="flex gap-2">
                      <select
                        name="toMonth"
                        value={form.toMonth}
                        onChange={handleChange}
                        aria-label="To month"
                        className="flex-1 px-3 py-2.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none bg-white text-sm"
                      >
                        {MONTHS.map((m: string, i: number) => (
                          <option key={m} value={i}>
                            {m}
                          </option>
                        ))}
                      </select>
                      <select
                        name="toYear"
                        value={form.toYear}
                        onChange={handleChange}
                        aria-label="To year"
                        className="w-24 px-3 py-2.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none bg-white text-sm"
                      >
                        {yearOptions.map((y: number) => (
                          <option key={y} value={y}>
                            {y}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>
                {!isDateRangeValid && (
                  <div className="col-span-2 flex items-center gap-2 text-red-600 text-sm">
                    <AlertTriangle className="w-4 h-4 shrink-0" />
                    &quot;To&quot; date must be after &quot;From&quot; date.
                  </div>
                )}
              </div>
            </section>

            {/* ---- Payment Mode ---- */}
            <section className="bg-white border border-gray-200 rounded-2xl p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">
                Payment Mode
              </h2>

              <div className="flex flex-wrap gap-3">
                {PAYMENT_MODES.map((mode: string) => (
                  <label
                    key={mode}
                    className={`inline-flex items-center gap-2 px-4 py-2.5 border rounded-xl cursor-pointer transition-colors text-sm ${
                      form.paymentMode === mode
                        ? 'border-indigo-500 bg-indigo-50 text-indigo-700 font-medium'
                        : 'border-gray-300 text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    <input
                      type="radio"
                      name="paymentModeRadio"
                      value={mode}
                      checked={form.paymentMode === mode}
                      onChange={handlePaymentModeChange}
                      className="sr-only"
                      aria-label={`Payment mode: ${mode}`}
                    />
                    {mode}
                  </label>
                ))}
              </div>
              {highCashWarning && (
                <div className="mt-3 flex items-center gap-2 text-orange-600 text-sm">
                  <AlertTriangle className="w-4 h-4 shrink-0" />
                  Cash payments above ₹16,666/month require extra
                  documentation.
                </div>
              )}

              {/* Revenue stamp */}
              <div className="mt-4">
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    name="includeRevenueStamp"
                    checked={form.includeRevenueStamp}
                    onChange={handleChange}
                    className="w-4 h-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500"
                    aria-label="Include revenue stamp"
                  />
                  <span className="text-sm text-gray-700">
                    Add revenue stamp image (recommended for cash payments)
                  </span>
                </label>
              </div>
            </section>

            {/* ---- Digital Signatures (collapsible) ---- */}
            <section className="bg-white border border-gray-200 rounded-2xl p-6">
              <button
                type="button"
                onClick={() => setShowSignatures(!showSignatures)}
                className="flex items-center justify-between w-full text-left"
                aria-expanded={showSignatures}
              >
                <h2 className="text-lg font-semibold text-gray-900">
                  Digital Signatures{' '}
                  <span className="text-sm font-normal text-gray-500">
                    (Optional)
                  </span>
                </h2>
                {showSignatures ? (
                  <ChevronUp className="w-5 h-5 text-gray-400" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-gray-400" />
                )}
              </button>

              {showSignatures && (
                <div className="mt-6 space-y-6">
                  {/* Tenant Signature */}
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <label className="text-sm font-medium text-gray-700">
                        Tenant Signature
                      </label>
                      <button
                        type="button"
                        onClick={() => tenantSigRef.current?.clear()}
                        className="inline-flex items-center gap-1 text-xs text-gray-500 hover:text-red-500 transition-colors"
                      >
                        <Eraser className="w-3 h-3" />
                        Clear
                      </button>
                    </div>
                    <div className="border-2 border-gray-200 rounded-xl overflow-hidden bg-white">
                      <SignatureCanvas
                        ref={tenantSigRef}
                        penColor="black"
                        canvasProps={{
                          width: 300,
                          height: 150,
                          className: 'w-full h-[150px]',
                          'aria-label': 'Tenant signature pad',
                        }}
                      />
                    </div>
                  </div>

                  {/* Landlord Signature */}
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <label className="text-sm font-medium text-gray-700">
                        Landlord Signature
                      </label>
                      <button
                        type="button"
                        onClick={() => landlordSigRef.current?.clear()}
                        className="inline-flex items-center gap-1 text-xs text-gray-500 hover:text-red-500 transition-colors"
                      >
                        <Eraser className="w-3 h-3" />
                        Clear
                      </button>
                    </div>
                    <div className="border-2 border-gray-200 rounded-xl overflow-hidden bg-white">
                      <SignatureCanvas
                        ref={landlordSigRef}
                        penColor="black"
                        canvasProps={{
                          width: 300,
                          height: 150,
                          className: 'w-full h-[150px]',
                          'aria-label': 'Landlord signature pad',
                        }}
                      />
                    </div>
                  </div>
                </div>
              )}
            </section>

            {/* ---- Generate Button ---- */}
            <button
              type="button"
              onClick={handleGenerate}
              disabled={!isFormValid || isGenerating}
              className={`w-full flex items-center justify-center gap-2 px-8 py-4 text-lg font-semibold rounded-2xl transition-all ${
                isFormValid && !isGenerating
                  ? 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-lg shadow-indigo-200 cursor-pointer'
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }`}
            >
              {isGenerating ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Generating Receipts...
                </>
              ) : (
                <>
                  <FileText className="w-5 h-5" />
                  Generate {calculateReceiptCount()} Rent Receipt
                  {calculateReceiptCount() !== 1 ? 's' : ''}
                </>
              )}
            </button>
            {generationError && (
              <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-xl text-sm text-red-600">
                {generationError}
              </div>
            )}
          </div>
        </div>

        {/* ============================================================== */}
        {/* SIDEBAR AD */}
        {/* ============================================================== */}
        <aside className="hidden lg:block shrink-0">
          <div className="sticky top-24">
            <AdSidebar slot="generate-sidebar-1" />
          </div>
        </aside>
      </div>

      {/* ============================================================== */}
      {/* INTERSTITIAL */}
      {/* ============================================================== */}
      {showInterstitial && (
        <AdInterstitial
          onDownload={handleDownloadAgain}
          receiptCount={receiptCount}
        />
      )}
    </div>
  );
}
