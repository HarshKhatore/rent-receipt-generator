import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description:
    'Privacy Policy for RentReceiptGen - Free Online Rent Receipt Generator. Learn how we handle your data.',
};

export default function PrivacyPolicyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="mb-8 text-3xl font-bold text-gray-900">
        Privacy Policy
      </h1>
      <p className="mb-4 text-sm text-gray-500">
        Last updated: April 2026
      </p>

      <div className="space-y-6 text-gray-700 leading-relaxed">
        <section>
          <h2 className="mb-3 text-xl font-semibold text-gray-900">
            1. Introduction
          </h2>
          <p>
            RentReceiptGen (&quot;we&quot;, &quot;our&quot;, or &quot;us&quot;)
            operates the website rentreceiptgen.vercel.app. This Privacy Policy
            explains how we collect, use, and protect your information when you
            use our free online rent receipt generator and HRA calculator tools.
          </p>
        </section>

        <section>
          <h2 className="mb-3 text-xl font-semibold text-gray-900">
            2. Information We Collect
          </h2>
          <h3 className="mb-2 text-lg font-medium text-gray-800">
            2.1 Data You Enter in Our Tools
          </h3>
          <p>
            When you use our Rent Receipt Generator, you may enter personal
            information such as tenant name, landlord name, PAN numbers, rental
            address, and rent amounts.{' '}
            <strong>
              This data is processed entirely in your browser and is never sent
              to our servers.
            </strong>{' '}
            We do not store, transmit, or have access to any of the information
            you enter in our tools.
          </p>
          <h3 className="mb-2 mt-4 text-lg font-medium text-gray-800">
            2.2 Local Storage
          </h3>
          <p>
            We may use your browser&apos;s localStorage to save your form
            preferences (such as previously entered details) for your
            convenience. This data stays on your device and is never transmitted
            to us. You can clear this data at any time through your browser
            settings.
          </p>
          <h3 className="mb-2 mt-4 text-lg font-medium text-gray-800">
            2.3 Automatically Collected Information
          </h3>
          <p>
            Like most websites, we may collect certain information automatically,
            including your IP address, browser type, device information, and
            pages visited. This is collected through third-party analytics and
            advertising services.
          </p>
        </section>

        <section>
          <h2 className="mb-3 text-xl font-semibold text-gray-900">
            3. How We Use Your Information
          </h2>
          <ul className="ml-6 list-disc space-y-1">
            <li>To provide and improve our free tools</li>
            <li>To analyze website traffic and usage patterns</li>
            <li>To display relevant advertisements via Google AdSense</li>
            <li>To comply with legal obligations</li>
          </ul>
        </section>

        <section>
          <h2 className="mb-3 text-xl font-semibold text-gray-900">
            4. Google AdSense & Cookies
          </h2>
          <p>
            We use Google AdSense to display advertisements on our website.
            Google AdSense uses cookies and similar technologies to serve ads
            based on your prior visits to our website and other websites. You may
            opt out of personalized advertising by visiting{' '}
            <a
              href="https://www.google.com/settings/ads"
              target="_blank"
              rel="noopener noreferrer"
              className="text-indigo-600 underline hover:text-indigo-800"
            >
              Google Ads Settings
            </a>
            .
          </p>
          <p className="mt-2">
            Third-party vendors, including Google, use cookies to serve ads based
            on your visits to this and other websites. You may opt out of
            third-party cookies for advertising at{' '}
            <a
              href="https://www.aboutads.info/choices/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-indigo-600 underline hover:text-indigo-800"
            >
              aboutads.info
            </a>
            .
          </p>
        </section>

        <section>
          <h2 className="mb-3 text-xl font-semibold text-gray-900">
            5. Data Security
          </h2>
          <p>
            Since all data processing happens locally in your browser, your
            personal information (names, PAN, addresses) never leaves your
            device. The PDF receipts are generated client-side and are not
            uploaded to any server.
          </p>
        </section>

        <section>
          <h2 className="mb-3 text-xl font-semibold text-gray-900">
            6. Children&apos;s Privacy
          </h2>
          <p>
            Our services are not directed to individuals under 18. We do not
            knowingly collect personal information from children.
          </p>
        </section>

        <section>
          <h2 className="mb-3 text-xl font-semibold text-gray-900">
            7. Changes to This Policy
          </h2>
          <p>
            We may update this Privacy Policy from time to time. Changes will be
            posted on this page with an updated revision date.
          </p>
        </section>

        <section>
          <h2 className="mb-3 text-xl font-semibold text-gray-900">
            8. Contact Us
          </h2>
          <p>
            If you have questions about this Privacy Policy, please contact us at{' '}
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
