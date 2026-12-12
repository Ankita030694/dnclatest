/**
 * Hands a just-submitted inquiry over to the /thank-you page.
 * Kept in sessionStorage so names never end up in the URL, history or logs.
 */
export const INQUIRY_RECEIPT_KEY = "dnc:inquiry-receipt";

export interface InquiryReceipt {
  name?: string;
  service?: string;
  submittedAt: string;
}

export function saveInquiryReceipt(
  receipt: Omit<InquiryReceipt, "submittedAt">,
) {
  try {
    const value: InquiryReceipt = {
      ...receipt,
      submittedAt: new Date().toISOString(),
    };
    window.sessionStorage.setItem(INQUIRY_RECEIPT_KEY, JSON.stringify(value));
  } catch {
    // Storage can be blocked (private mode); the page falls back to generic copy.
  }
}

export function parseInquiryReceipt(raw: string | null): InquiryReceipt | null {
  if (!raw) return null;
  try {
    const value = JSON.parse(raw) as InquiryReceipt;
    return typeof value.submittedAt === "string" ? value : null;
  } catch {
    return null;
  }
}
