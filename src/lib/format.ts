export function formatINR(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export const FREE_SHIPPING_THRESHOLD = 1999;
export const STANDARD_SHIPPING_FEE = 149;

export const VALID_DISCOUNT_CODES: Record<string, { rate: number; label: string }> = {
  EELA10: { rate: 0.1, label: "10% Welcome Privilege" },
  ATELIER15: { rate: 0.15, label: "15% Editorial Edit" },
};
