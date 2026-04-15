import type { Metadata } from 'next';
import ReceiptGenerator from './ReceiptGenerator';

export const metadata: Metadata = {
  title: 'Generate Rent Receipts Online Free - HRA Exemption India 2026',
  description:
    'Generate professional rent receipts for HRA tax exemption. Free online tool with digital signatures, bulk PDF, revenue stamps. 2026 income tax rules compliant.',
};

export default function GeneratePage() {
  return <ReceiptGenerator />;
}
