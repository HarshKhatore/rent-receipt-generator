import Link from 'next/link';
import {
  FileText,
  Calculator,
  Calendar,
  Shield,
  PenTool,
  Download,
  ArrowRight,
  CheckCircle,
  AlertTriangle,
} from 'lucide-react';
import AdBanner from '@/components/ads/AdBanner';

export default function HomePage() {
  return (
    <div className="flex flex-col">
      {/* ================================================================== */}
      {/* HERO SECTION */}
      {/* ================================================================== */}
      <section className="relative overflow-hidden bg-gradient-to-br from-indigo-50 via-white to-green-50">
        {/* Decorative accent */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-orange-500 via-white to-green-600" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-indigo-100 text-indigo-700 text-sm font-medium rounded-full mb-6">
              <Shield className="w-4 h-4" />
              100% Free &middot; No Sign-up &middot; 2026 Tax Rules
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gray-900 tracking-tight leading-tight">
              Free{' '}
              <span className="text-indigo-600">Rent Receipt</span>{' '}
              Generator
            </h1>

            <p className="mt-6 text-lg sm:text-xl text-gray-600 leading-relaxed max-w-2xl mx-auto">
              Generate professional rent receipts for{' '}
              <strong>HRA tax exemption</strong> in India. Bulk PDF download,
              digital signatures, and compliant with{' '}
              <strong>2026 income tax rules</strong>.
            </p>

            {/* CTA Cards */}
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/generate"
                className="inline-flex items-center gap-2 px-8 py-4 bg-indigo-600 text-white font-semibold text-lg rounded-xl shadow-lg shadow-indigo-200 hover:bg-indigo-700 hover:shadow-xl transition-all"
              >
                <FileText className="w-5 h-5" />
                Generate Rent Receipts
                <ArrowRight className="w-5 h-5" />
              </Link>

              <Link
                href="/hra-calculator"
                className="inline-flex items-center gap-2 px-8 py-4 bg-green-600 text-white font-semibold text-lg rounded-xl shadow-lg shadow-green-200 hover:bg-green-700 hover:shadow-xl transition-all"
              >
                <Calculator className="w-5 h-5" />
                HRA Calculator
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>

            <p className="mt-4 text-sm text-gray-400">
              No data stored. Everything runs in your browser.
            </p>
          </div>
        </div>
      </section>

      {/* ================================================================== */}
      {/* AD BANNER */}
      {/* ================================================================== */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <AdBanner slot="home-mid-1" format="horizontal" />
      </div>

      {/* ================================================================== */}
      {/* FEATURES SECTION */}
      {/* ================================================================== */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900">
              Everything You Need for HRA Claims
            </h2>
            <p className="mt-3 text-gray-600 max-w-xl mx-auto">
              Our tool covers all requirements for valid rent receipts as per
              Indian income tax rules.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Feature 1 */}
            <div className="p-6 bg-blue-50 rounded-2xl border border-blue-100 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-4">
                <Calendar className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">
                Bulk 12-Month Generation
              </h3>
              <p className="text-sm text-gray-600">
                Generate all 12 monthly receipts (April to March) in a single
                PDF. Perfect for year-end tax filing.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="p-6 bg-green-50 rounded-2xl border border-green-100 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mb-4">
                <Shield className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">
                2026 Tax Rules Compliant
              </h3>
              <p className="text-sm text-gray-600">
                Updated with new relationship disclosure, 8 metro cities, and
                new IT Act requirements for FY 2025-26.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="p-6 bg-purple-50 rounded-2xl border border-purple-100 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mb-4">
                <PenTool className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">
                Digital Signatures
              </h3>
              <p className="text-sm text-gray-600">
                Add tenant and landlord signatures directly in the browser using
                our built-in signature pad.
              </p>
            </div>

            {/* Feature 4 */}
            <div className="p-6 bg-orange-50 rounded-2xl border border-orange-100 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center mb-4">
                <Download className="w-6 h-6 text-orange-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">
                Instant PDF Download
              </h3>
              <p className="text-sm text-gray-600">
                Professional print-ready PDF with 2 receipts per page. Revenue
                stamps and proper formatting included.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================== */}
      {/* NEW IN 2026 ALERT */}
      {/* ================================================================== */}
      <section className="py-8 bg-orange-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white border border-orange-200 rounded-2xl p-6 sm:p-8 shadow-sm">
            <div className="flex items-start gap-4">
              <div className="p-2 bg-orange-100 rounded-lg shrink-0">
                <AlertTriangle className="w-6 h-6 text-orange-600" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-3">
                  New in 2026: Important Tax Rule Changes
                </h3>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2 text-sm text-gray-700">
                    <CheckCircle className="w-4 h-4 text-orange-500 mt-0.5 shrink-0" />
                    <span>
                      <strong>Relationship Disclosure:</strong> You must now
                      declare your relationship with the landlord on rent
                      receipts (Unrelated, Parent, Sibling, etc.)
                    </span>
                  </li>
                  <li className="flex items-start gap-2 text-sm text-gray-700">
                    <CheckCircle className="w-4 h-4 text-orange-500 mt-0.5 shrink-0" />
                    <span>
                      <strong>8 Metro Cities:</strong> Pune and Ahmedabad now
                      included as metro cities for 50% HRA exemption (previously
                      only 4 cities)
                    </span>
                  </li>
                  <li className="flex items-start gap-2 text-sm text-gray-700">
                    <CheckCircle className="w-4 h-4 text-orange-500 mt-0.5 shrink-0" />
                    <span>
                      <strong>New IT Act Updates:</strong> New regime standard
                      deduction increased to ₹75,000. Rebate u/s 87A for income
                      up to ₹12 lakh under new regime.
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================== */}
      {/* HOW IT WORKS */}
      {/* ================================================================== */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900">How It Works</h2>
            <p className="mt-3 text-gray-600">
              Generate rent receipts in 3 simple steps
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {/* Step 1 */}
            <div className="text-center">
              <div className="w-14 h-14 bg-indigo-600 text-white rounded-2xl flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                1
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">
                Fill in Details
              </h3>
              <p className="text-sm text-gray-600">
                Enter tenant name, landlord details, rent amount, and select the
                months for receipt generation.
              </p>
            </div>

            {/* Step 2 */}
            <div className="text-center">
              <div className="w-14 h-14 bg-indigo-600 text-white rounded-2xl flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                2
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">
                Add Signatures (Optional)
              </h3>
              <p className="text-sm text-gray-600">
                Optionally add digital signatures for both tenant and landlord
                using the signature pad.
              </p>
            </div>

            {/* Step 3 */}
            <div className="text-center">
              <div className="w-14 h-14 bg-indigo-600 text-white rounded-2xl flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                3
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">
                Download PDF
              </h3>
              <p className="text-sm text-gray-600">
                Click generate and download your professional rent receipts as a
                single PDF file. 2 receipts per page.
              </p>
            </div>
          </div>

          <div className="text-center mt-10">
            <Link
              href="/generate"
              className="inline-flex items-center gap-2 px-8 py-3 bg-indigo-600 text-white font-semibold rounded-xl hover:bg-indigo-700 transition-colors"
            >
              Get Started - It&apos;s Free
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* ================================================================== */}
      {/* TRUST SECTION */}
      {/* ================================================================== */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Trusted by Thousands of Indian Taxpayers
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="p-4">
              <div className="text-3xl font-bold text-indigo-600">100%</div>
              <div className="text-sm text-gray-500 mt-1">Free Forever</div>
            </div>
            <div className="p-4">
              <div className="text-3xl font-bold text-indigo-600">0</div>
              <div className="text-sm text-gray-500 mt-1">Data Stored</div>
            </div>
            <div className="p-4">
              <div className="text-3xl font-bold text-indigo-600">2026</div>
              <div className="text-sm text-gray-500 mt-1">Rules Updated</div>
            </div>
            <div className="p-4">
              <div className="text-3xl font-bold text-indigo-600">PDF</div>
              <div className="text-sm text-gray-500 mt-1">Print Ready</div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================== */}
      {/* BOTTOM AD */}
      {/* ================================================================== */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <AdBanner slot="home-bottom-1" format="horizontal" />
      </div>
    </div>
  );
}
