import { Metadata } from 'next';
import Link from 'next/link';
import {
  Shield,
  Zap,
  IndianRupee,
  Calculator,
  FileText,
  Heart,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'About RentReceiptGen - Free online rent receipt generator and HRA calculator for Indian taxpayers.',
};

const FEATURES = [
  {
    icon: FileText,
    title: 'Rent Receipt Generator',
    description:
      'Generate professional, tax-compliant rent receipts for 12 months in a single PDF. Includes all fields required by employers and the Income Tax Department.',
  },
  {
    icon: Calculator,
    title: 'HRA Calculator',
    description:
      'Calculate your HRA exemption and compare Old vs New tax regimes to find which one saves you more tax.',
  },
  {
    icon: Shield,
    title: '2026 Tax Rules Compliant',
    description:
      'Updated with the latest Income Tax Rules 2026 — including mandatory landlord relationship disclosure and 8 metro cities for 50% exemption.',
  },
  {
    icon: Zap,
    title: '100% Free, No Registration',
    description:
      'No sign-up, no hidden charges, no watermarks. Generate unlimited rent receipts completely free.',
  },
  {
    icon: IndianRupee,
    title: 'Made for India',
    description:
      'Built specifically for Indian income tax laws — HRA under Section 10(13A), Section 80GG, PAN requirements, and Indian currency formatting.',
  },
  {
    icon: Heart,
    title: 'Privacy First',
    description:
      'All processing happens in your browser. Your personal data (names, PAN, addresses) never leaves your device.',
  },
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="mb-4 text-3xl font-bold text-gray-900">
        About RentReceiptGen
      </h1>
      <p className="mb-8 text-lg text-gray-600">
        A free, fast, and privacy-first rent receipt generator built for Indian
        taxpayers.
      </p>

      <div className="space-y-8">
        <section>
          <h2 className="mb-4 text-2xl font-semibold text-gray-900">
            Why We Built This
          </h2>
          <p className="text-gray-700 leading-relaxed">
            Every year, millions of salaried Indians need rent receipts to claim
            HRA (House Rent Allowance) exemption under the Income Tax Act.
            Despite this being such a common need, most existing tools are either
            clunky, require unnecessary sign-ups, or don&apos;t generate
            receipts in bulk.
          </p>
          <p className="mt-3 text-gray-700 leading-relaxed">
            We built RentReceiptGen to solve this: a simple, free tool that
            generates all 12 months of rent receipts in one click, fully
            compliant with the latest 2026 tax rules. No registration, no server
            uploads — everything runs in your browser.
          </p>
        </section>

        <section>
          <h2 className="mb-4 text-2xl font-semibold text-gray-900">
            What We Offer
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {FEATURES.map(feature => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.title}
                  className="rounded-xl border border-gray-200 p-5"
                >
                  <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-50">
                    <Icon className="h-5 w-5 text-indigo-600" />
                  </div>
                  <h3 className="mb-1 font-semibold text-gray-900">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-gray-600">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        <section>
          <h2 className="mb-4 text-2xl font-semibold text-gray-900">
            How It Works
          </h2>
          <ol className="ml-6 list-decimal space-y-2 text-gray-700">
            <li>
              <strong>Enter your details</strong> — tenant name, landlord name,
              rent amount, address, and period.
            </li>
            <li>
              <strong>Add optional fields</strong> — landlord PAN, digital
              signatures, revenue stamp, and relationship with landlord (required
              under 2026 rules).
            </li>
            <li>
              <strong>Generate &amp; Download</strong> — get a professional PDF
              with all 12 months of receipts, 2 per page, ready to submit to
              your employer or attach with your ITR.
            </li>
          </ol>
        </section>

        <section>
          <h2 className="mb-4 text-2xl font-semibold text-gray-900">
            Disclaimer
          </h2>
          <div className="rounded-lg bg-amber-50 p-4 text-sm text-amber-800">
            <p>
              RentReceiptGen is an independent project and is not affiliated with
              the Income Tax Department of India, CBDT, or any government body.
              The tools and calculators provided are for informational purposes
              only and do not constitute professional tax advice. Please consult
              a qualified Chartered Accountant for tax planning and filing.
            </p>
          </div>
        </section>

        <section>
          <h2 className="mb-4 text-2xl font-semibold text-gray-900">
            Contact
          </h2>
          <p className="text-gray-700">
            Have feedback, found a bug, or have suggestions? Reach out at{' '}
            <a
              href="mailto:contact@rentreceiptgen.com"
              className="text-indigo-600 underline hover:text-indigo-800"
            >
              contact@rentreceiptgen.com
            </a>
            .
          </p>
        </section>
      </div>

      <div className="mt-10 border-t pt-6">
        <Link
          href="/"
          className="text-indigo-600 hover:text-indigo-800"
        >
          &larr; Back to Home
        </Link>
      </div>
    </div>
  );
}
