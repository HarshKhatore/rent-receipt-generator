// ============================================================================
// PDF Receipt Generator - Client-side using jsPDF
// ============================================================================

import { jsPDF } from 'jspdf';
import type { ReceiptData } from './types';
import { MONTHS } from './constants';

// ---------------------------------------------------------------------------
// Number to Indian English Words
// ---------------------------------------------------------------------------

const ONES: string[] = [
  '',
  'One',
  'Two',
  'Three',
  'Four',
  'Five',
  'Six',
  'Seven',
  'Eight',
  'Nine',
  'Ten',
  'Eleven',
  'Twelve',
  'Thirteen',
  'Fourteen',
  'Fifteen',
  'Sixteen',
  'Seventeen',
  'Eighteen',
  'Nineteen',
];

const TENS: string[] = [
  '',
  '',
  'Twenty',
  'Thirty',
  'Forty',
  'Fifty',
  'Sixty',
  'Seventy',
  'Eighty',
  'Ninety',
];

/**
 * Convert a number to Indian English words.
 * E.g., 12500 -> "Twelve Thousand Five Hundred Only"
 */
export function numberToWords(num: number): string {
  if (num === 0) return 'Zero Only';

  const absNum: number = Math.abs(Math.round(num));

  if (absNum === 0) return 'Zero Only';

  const convertBelowHundred = (n: number): string => {
    if (n < 20) return ONES[n];
    const ten: string = TENS[Math.floor(n / 10)];
    const one: string = ONES[n % 10];
    return one ? `${ten} ${one}` : ten;
  };

  const convertBelowThousand = (n: number): string => {
    if (n < 100) return convertBelowHundred(n);
    const hundreds: string = ONES[Math.floor(n / 100)];
    const remainder: number = n % 100;
    const rest: string = remainder > 0 ? ` ${convertBelowHundred(remainder)}` : '';
    return `${hundreds} Hundred${rest}`;
  };

  // Indian numbering: ones, thousands, lakhs, crores
  let result: string = '';
  let remaining: number = absNum;

  // Crores (1,00,00,000)
  if (remaining >= 10000000) {
    const crores: number = Math.floor(remaining / 10000000);
    result += `${convertBelowThousand(crores)} Crore `;
    remaining %= 10000000;
  }

  // Lakhs (1,00,000)
  if (remaining >= 100000) {
    const lakhs: number = Math.floor(remaining / 100000);
    result += `${convertBelowHundred(lakhs)} Lakh `;
    remaining %= 100000;
  }

  // Thousands (1,000)
  if (remaining >= 1000) {
    const thousands: number = Math.floor(remaining / 1000);
    result += `${convertBelowHundred(thousands)} Thousand `;
    remaining %= 1000;
  }

  // Hundreds and below
  if (remaining > 0) {
    result += convertBelowThousand(remaining);
  }

  return `${result.trim()} Only`;
}

// ---------------------------------------------------------------------------
// Get last day of month
// ---------------------------------------------------------------------------

function getLastDayOfMonth(month: number, year: number): number {
  // month is 0-based (0=Jan, 11=Dec)
  return new Date(year, month + 1, 0).getDate();
}

// ---------------------------------------------------------------------------
// Format date as DD/MM/YYYY
// ---------------------------------------------------------------------------

function formatDate(day: number, month: number, year: number): string {
  const dd: string = day.toString().padStart(2, '0');
  const mm: string = (month + 1).toString().padStart(2, '0');
  return `${dd}/${mm}/${year}`;
}

// ---------------------------------------------------------------------------
// Draw a single receipt on the PDF
// ---------------------------------------------------------------------------

function drawReceipt(
  doc: jsPDF,
  data: ReceiptData,
  receiptNumber: number,
  month: number,
  year: number,
  yOffset: number
): void {
  const pageWidth: number = doc.internal.pageSize.getWidth();
  const margin: number = 20;
  const receiptWidth: number = pageWidth - margin * 2;
  const receiptHeight: number = 120;

  // Border
  doc.setDrawColor(100, 100, 100);
  doc.setLineWidth(0.5);
  doc.rect(margin, yOffset, receiptWidth, receiptHeight);

  // Inner padding
  const x: number = margin + 8;
  let y: number = yOffset + 12;

  // Title
  doc.setFontSize(16);
  doc.setFont('helvetica', 'bold');
  const title: string = 'RENT RECEIPT';
  const titleWidth: number = doc.getTextWidth(title);
  doc.text(title, (pageWidth - titleWidth) / 2, y);

  // Decorative line under title
  y += 3;
  doc.setLineWidth(0.3);
  doc.line(margin + 40, y, pageWidth - margin - 40, y);

  // Receipt No & Date - right aligned
  y += 8;
  doc.setFontSize(9);
  doc.setFont('helvetica', 'normal');
  const receiptNo: string = `Receipt No: RR-${receiptNumber.toString().padStart(3, '0')}`;
  const lastDay: number = getLastDayOfMonth(month, year);
  const dateStr: string = `Date: ${formatDate(lastDay, month, year)}`;
  doc.text(receiptNo, x, y);
  doc.text(dateStr, pageWidth - margin - 8 - doc.getTextWidth(dateStr), y);

  // Horizontal line
  y += 3;
  doc.setLineWidth(0.2);
  doc.setDrawColor(200, 200, 200);
  doc.line(margin + 5, y, pageWidth - margin - 5, y);
  doc.setDrawColor(100, 100, 100);

  // Body text
  y += 8;
  doc.setFontSize(10);

  const monthName: string = MONTHS[month];
  const amountWords: string = numberToWords(data.monthlyRent);

  doc.setFont('helvetica', 'normal');
  doc.text('Received from:', x, y);
  doc.setFont('helvetica', 'bold');
  doc.text(data.tenantName, x + 55, y);

  y += 7;
  doc.setFont('helvetica', 'normal');
  doc.text('A sum of:', x, y);
  doc.setFont('helvetica', 'bold');
  const amountStr: string = `Rs. ${data.monthlyRent.toLocaleString('en-IN')} (${amountWords})`;
  doc.setFontSize(9);
  doc.text(amountStr, x + 55, y);
  doc.setFontSize(10);

  y += 7;
  doc.setFont('helvetica', 'normal');
  doc.text('Towards rent for:', x, y);
  doc.setFont('helvetica', 'bold');
  doc.text(`${monthName} ${year}`, x + 55, y);

  y += 7;
  doc.setFont('helvetica', 'normal');
  doc.text('Property at:', x, y);
  doc.setFont('helvetica', 'bold');
  const maxAddrWidth: number = receiptWidth - 75;
  const addrLines: string[] = doc.splitTextToSize(data.address, maxAddrWidth);
  const displayLines: string[] = addrLines.slice(0, 2); // Max 2 lines
  doc.text(displayLines, x + 55, y);
  if (displayLines.length > 1) {
    y += 5; // Extra line spacing for wrapped address
  }

  y += 7;
  doc.setFont('helvetica', 'normal');
  doc.text('Payment Mode:', x, y);
  doc.setFont('helvetica', 'bold');
  doc.text(data.paymentMode, x + 55, y);

  // Relationship (2026 rule)
  doc.setFont('helvetica', 'normal');
  doc.text('Relationship:', x + 120, y);
  doc.setFont('helvetica', 'bold');
  doc.text(data.relationshipWithLandlord, x + 170, y);

  y += 7;
  doc.setFont('helvetica', 'normal');
  doc.text('Landlord Name:', x, y);
  doc.setFont('helvetica', 'bold');
  doc.text(data.landlordName, x + 55, y);

  if (data.landlordPan) {
    doc.setFont('helvetica', 'normal');
    doc.text('Landlord PAN:', x + 120, y);
    doc.setFont('helvetica', 'bold');
    doc.text(data.landlordPan.toUpperCase(), x + 170, y);
  }

  // Bottom section: Revenue stamp + Signatures
  const bottomY: number = yOffset + receiptHeight - 25;

  // Revenue stamp (if enabled)
  if (data.includeRevenueStamp) {
    const stampX: number = pageWidth / 2 - 2;
    const stampY: number = bottomY + 2;
    const stampRadius: number = 10;

    doc.setDrawColor(180, 180, 180);
    doc.setLineWidth(0.5);
    doc.circle(stampX, stampY, stampRadius);

    doc.setFontSize(6);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(180, 180, 180);
    const rs1: string = '\u20B91';
    const rs1Width: number = doc.getTextWidth(rs1);
    doc.text(rs1, stampX - rs1Width / 2, stampY - 2);

    doc.setFontSize(4.5);
    const stampLabel: string = 'REVENUE STAMP';
    const stampLabelWidth: number = doc.getTextWidth(stampLabel);
    doc.text(stampLabel, stampX - stampLabelWidth / 2, stampY + 3);
    doc.setTextColor(0, 0, 0);
  }

  // Signature areas
  doc.setFontSize(8);
  doc.setFont('helvetica', 'normal');

  // Tenant signature
  if (data.tenantSignature) {
    try {
      doc.addImage(data.tenantSignature, 'PNG', x, bottomY - 8, 35, 15);
    } catch {
      // Silently fail if signature image is invalid
    }
  }
  doc.setLineWidth(0.3);
  doc.line(x, bottomY + 10, x + 50, bottomY + 10);
  doc.text('Tenant Signature', x + 5, bottomY + 14);

  // Landlord signature
  const landlordSigX: number = pageWidth - margin - 58;
  if (data.landlordSignature) {
    try {
      doc.addImage(data.landlordSignature, 'PNG', landlordSigX, bottomY - 8, 35, 15);
    } catch {
      // Silently fail if signature image is invalid
    }
  }
  doc.line(landlordSigX, bottomY + 10, landlordSigX + 50, bottomY + 10);
  doc.text('Landlord Signature', landlordSigX + 3, bottomY + 14);
}

// ---------------------------------------------------------------------------
// Generate Receipt PDF - Main Export
// ---------------------------------------------------------------------------

/**
 * Generate a PDF containing rent receipts for each month in the specified range.
 * 2 receipts per page. Auto-triggers browser download.
 */
export function generateReceiptPdf(data: ReceiptData): void {
  const doc: jsPDF = new jsPDF('portrait', 'mm', 'a4');
  const pageHeight: number = doc.internal.pageSize.getHeight();

  // Calculate all months in range
  type MonthYear = { month: number; year: number };
  const months: MonthYear[] = [];

  let currentMonth: number = data.fromMonth;
  let currentYear: number = data.fromYear;

  while (
    currentYear < data.toYear ||
    (currentYear === data.toYear && currentMonth <= data.toMonth)
  ) {
    months.push({ month: currentMonth, year: currentYear });
    currentMonth++;
    if (currentMonth > 11) {
      currentMonth = 0;
      currentYear++;
    }
  }

  // Draw 2 receipts per page
  for (let i = 0; i < months.length; i++) {
    const positionOnPage: number = i % 2; // 0 = top, 1 = bottom

    if (i > 0 && positionOnPage === 0) {
      doc.addPage();
    }

    const yOffset: number = positionOnPage === 0 ? 15 : pageHeight / 2 + 5;

    drawReceipt(
      doc,
      data,
      i + 1,
      months[i].month,
      months[i].year,
      yOffset
    );
  }

  // Trigger download
  const fileName: string = `Rent_Receipts_${data.tenantName.replace(/\s+/g, '_')}_${data.fromYear}.pdf`;
  doc.save(fileName);
}
