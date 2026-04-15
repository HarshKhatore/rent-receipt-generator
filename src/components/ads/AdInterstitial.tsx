'use client';

import { useEffect, useState } from 'react';
import { CheckCircle, Download } from 'lucide-react';
import AdBanner from './AdBanner';

type AdInterstitialProps = {
  onDownload: () => void;
  receiptCount: number;
};

export default function AdInterstitial({
  onDownload,
  receiptCount,
}: AdInterstitialProps) {
  const [countdown, setCountdown] = useState<number>(5);
  const [canDownload, setCanDownload] = useState<boolean>(false);

  useEffect(() => {
    if (countdown <= 0) {
      setCanDownload(true);
      onDownload();
      return;
    }

    const timer: ReturnType<typeof setTimeout> = setTimeout(() => {
      setCountdown((prev: number) => prev - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [countdown, onDownload]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full mx-4 p-8 text-center">
        {/* Success icon */}
        <div className="flex justify-center mb-4">
          <CheckCircle className="w-16 h-16 text-green-500" />
        </div>

        {/* Message */}
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          Your {receiptCount} rent receipt{receiptCount !== 1 ? 's are' : ' is'}{' '}
          ready!
        </h2>
        <p className="text-gray-500 mb-6">
          Your PDF has been generated successfully.
        </p>

        {/* Ad Unit */}
        <div className="mb-6">
          <AdBanner slot="interstitial-1" format="rectangle" />
        </div>

        {/* Download button */}
        <button
          onClick={onDownload}
          disabled={!canDownload}
          className={`inline-flex items-center gap-2 px-8 py-3 rounded-xl font-semibold text-white transition-all ${
            canDownload
              ? 'bg-indigo-600 hover:bg-indigo-700 cursor-pointer'
              : 'bg-gray-400 cursor-not-allowed'
          }`}
        >
          <Download className="w-5 h-5" />
          {canDownload
            ? 'Download PDF'
            : `Download in ${countdown}s...`}
        </button>

        {canDownload && (
          <p className="mt-3 text-xs text-gray-400">
            If download didn&apos;t start automatically, click the button above.
          </p>
        )}
      </div>
    </div>
  );
}
