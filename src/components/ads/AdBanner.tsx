'use client';

import { useEffect, useRef } from 'react';

type AdBannerProps = {
  slot: string;
  format?: 'auto' | 'horizontal' | 'rectangle';
  className?: string;
};

export default function AdBanner({
  slot,
  format = 'auto',
  className = '',
}: AdBannerProps) {
  const adRef = useRef<HTMLDivElement>(null);
  const isProduction: boolean = process.env.NODE_ENV === 'production';

  useEffect(() => {
    if (!isProduction) return;

    try {
      const adsbygoogle = (window as unknown as { adsbygoogle: unknown[] })
        .adsbygoogle;
      if (adsbygoogle) {
        adsbygoogle.push({});
      }
    } catch {
      // AdSense not loaded
    }
  }, [isProduction]);

  if (!isProduction) {
    return (
      <div
        className={`flex items-center justify-center border-2 border-dashed border-gray-300 bg-gray-50 text-gray-400 text-sm rounded-lg min-h-[90px] ${className}`}
      >
        Advertisement (AdBanner: {slot})
      </div>
    );
  }

  return (
    <div ref={adRef} className={`min-h-[90px] ${className}`}>
      <ins
        className="adsbygoogle"
        style={{ display: 'block', minHeight: '90px' }}
        data-ad-client={process.env.NEXT_PUBLIC_ADSENSE_CLIENT}
        data-ad-slot={slot}
        data-ad-format={format}
        data-full-width-responsive="true"
      />
    </div>
  );
}
