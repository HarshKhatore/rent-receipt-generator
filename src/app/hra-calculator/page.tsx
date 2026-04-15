import type { Metadata } from 'next';
import HraCalculator from './HraCalculator';

export const metadata: Metadata = {
  title: 'HRA Calculator 2026 - Old vs New Tax Regime Comparison',
  description:
    'Calculate your HRA exemption and compare old vs new tax regime for FY 2025-26. Find out which regime saves more tax and whether you need rent receipts.',
};

export default function HraCalculatorPage() {
  return <HraCalculator />;
}
