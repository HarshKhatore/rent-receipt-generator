import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Terms of Service',
  description:
    'Terms of Service for RentReceiptGen - Free Online Rent Receipt Generator for India.',
};

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="mb-8 text-3xl font-bold text-gray-900">
        Terms of Service
      </h1>
      <p className="mb-4 text-sm text-gray-500">
        Last updated: April 2026
      </p>

      <div className="space-y-6 text-gray-700 leading-relaxed">
        <section>
          <h2 className="mb-3 text-xl font-semibold text-gray-900">
            1. Acceptance of Terms
          </h2>
          <p>
            By accessing and using RentReceiptGen, you agree to be bound by
            these Terms of Service. If you do not agree, please do not use our
            services.
          </p>
        </section>

        <section>
          <h2 className="mb-3 text-xl font-semibold text-gray-900">
            2. Description of Service
          </h2>
          <p>
            RentReceiptGen provides free online tools for generating rent
            receipts and calculating HRA (House Rent Allowance) tax exemptions
            under Indian income tax laws. Our tools are designed to help salaried
            individuals and self-employed persons in India.
          </p>
        </section>

        <section>
          <h2 className="mb-3 text-xl font-semibold text-gray-900">
            3. No Professional Advice
          </h2>
          <p>
            <strong>
              The information and tools provided on this website are for
              informational and convenience purposes only. They do not constitute
              tax advice, legal advice, or professional financial advice.
            </strong>
          </p>
          <p className="mt-2">
            Tax laws change frequently. While we strive to keep our calculators
            and tools up to date with the latest Indian income tax rules, we
            cannot guarantee complete accuracy. Always consult a qualified
            Chartered Accountant (CA) or tax professional before making tax
            decisions.
          </p>
        </section>

        <section>
          <h2 className="mb-3 text-xl font-semibold text-gray-900">
            4. User Responsibilities
          </h2>
          <ul className="ml-6 list-disc space-y-1">
            <li>
              You are solely responsible for the accuracy of the information you
              enter into our tools.
            </li>
            <li>
              You must not use our tools to generate fraudulent or misleading
              rent receipts.
            </li>
            <li>
              Generating fake rent receipts for tax evasion is a criminal
              offence under Indian law. We do not encourage or support any
              illegal activity.
            </li>
            <li>
              You are responsible for verifying that the rent receipts generated
              comply with your employer&apos;s requirements and applicable tax
              laws.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="mb-3 text-xl font-semibold text-gray-900">
            5. Intellectual Property
          </h2>
          <p>
            The content, design, and code of RentReceiptGen are protected by
            copyright. You may use our tools for personal, non-commercial
            purposes. You may not copy, modify, or redistribute our website
            content without permission.
          </p>
        </section>

        <section>
          <h2 className="mb-3 text-xl font-semibold text-gray-900">
            6. Limitation of Liability
          </h2>
          <p>
            RentReceiptGen is provided &quot;as is&quot; without warranties of
            any kind. We are not liable for any losses, damages, or legal
            consequences arising from the use of our tools, including but not
            limited to incorrect tax calculations, rejected HRA claims, or
            penalties from tax authorities.
          </p>
        </section>

        <section>
          <h2 className="mb-3 text-xl font-semibold text-gray-900">
            7. Advertising
          </h2>
          <p>
            Our website displays advertisements through Google AdSense. These
            ads help us keep our tools free for all users. We are not responsible
            for the content of third-party advertisements.
          </p>
        </section>

        <section>
          <h2 className="mb-3 text-xl font-semibold text-gray-900">
            8. Changes to Terms
          </h2>
          <p>
            We reserve the right to modify these terms at any time. Continued
            use of the website after changes constitutes acceptance of the
            revised terms.
          </p>
        </section>

        <section>
          <h2 className="mb-3 text-xl font-semibold text-gray-900">
            9. Governing Law
          </h2>
          <p>
            These terms are governed by the laws of India. Any disputes shall be
            subject to the exclusive jurisdiction of courts in India.
          </p>
        </section>

        <section>
          <h2 className="mb-3 text-xl font-semibold text-gray-900">
            10. Contact
          </h2>
          <p>
            For questions about these terms, contact us at{' '}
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
