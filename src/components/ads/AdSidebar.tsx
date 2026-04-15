'use client';

import { useEffect, useRef } from 'react';

type AdSidebarProps = {
  slot: string;
  className?: string;
};

export default function AdSidebar({ slot, className = '' }: AdSidebarProps) {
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
        className={`flex items-center justify-center border-2 border-dashed border-gray-300 bg-gray-50 text-gray-400 text-sm rounded-lg w-[300px] h-[250px] ${className}`}
      >
        Ad Sidebar (300x250)
      </div>
    );
  }

  return (
    <div ref={adRef} className={`w-[300px] min-h-[250px] ${className}`}>
      <ins
        className="adsbygoogle"
        style={{ display: 'inline-block', width: '300px', height: '250px' }}
        data-ad-client={process.env.NEXT_PUBLIC_ADSENSE_CLIENT}
        data-ad-slot={slot}
      />
    </div>
  );
}
