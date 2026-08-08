// Domain math for Cambodian Gold Units & Financial Calculations

// Weight Constants in Grams
export const GRAMS_PER_DAMLUNG = 37.5;
export const GRAMS_PER_CHI = 3.75;
export const GRAMS_PER_HUN = 0.375;
export const GRAMS_PER_LI = 0.0375;

export interface GoldWeightBreakdown {
  damlung: number;
  chi: number;
  hun: number;
  li: number;
  totalGrams: number;
}

/**
 * Convert traditional Khmer gold breakdown (Damlung, Chi, Hun, Li) into total grams.
 */
export function khmerUnitsToGrams(
  damlung: number = 0,
  chi: number = 0,
  hun: number = 0,
  li: number = 0
): number {
  const grams =
    damlung * GRAMS_PER_DAMLUNG +
    chi * GRAMS_PER_CHI +
    hun * GRAMS_PER_HUN +
    li * GRAMS_PER_LI;
  return Math.round(grams * 10000) / 10000;
}

/**
 * Convert total grams into traditional Khmer units (Damlung, Chi, Hun, Li).
 */
export function gramsToKhmerUnits(totalGrams: number): GoldWeightBreakdown {
  let remaining = totalGrams;

  const damlung = Math.floor(remaining / GRAMS_PER_DAMLUNG);
  remaining -= damlung * GRAMS_PER_DAMLUNG;

  const chi = Math.floor(remaining / GRAMS_PER_CHI);
  remaining -= chi * GRAMS_PER_CHI;

  const hun = Math.floor(remaining / GRAMS_PER_HUN);
  remaining -= hun * GRAMS_PER_HUN;

  const li = Math.round(remaining / GRAMS_PER_LI);

  return {
    damlung,
    chi,
    hun,
    li,
    totalGrams,
  };
}

/**
 * Format Khmer gold weight into readable string (e.g. "1 ដំឡឹង 2 ជី 5 ហ៊ុន")
 */
export function formatKhmerWeight(totalGrams: number): string {
  const u = gramsToKhmerUnits(totalGrams);
  const parts: string[] = [];

  if (u.damlung > 0) parts.push(`${u.damlung} ដំឡឹង`);
  if (u.chi > 0) parts.push(`${u.chi} ជី`);
  if (u.hun > 0) parts.push(`${u.hun} ហ៊ុន`);
  if (u.li > 0) parts.push(`${u.li} លី`);

  if (parts.length === 0) return "0 ជី";
  return parts.join(" ");
}

/**
 * Purity percentage mapping for Khmer gold standards
 */
export const PURITY_FACTORS: Record<string, { label: string; ratio: number }> = {
  "24k": { label: "99.99% (24K)", ratio: 0.9999 },
  "22k": { label: "98% (មាស ៩៨)", ratio: 0.98 },
  "18k": { label: "75% (18K)", ratio: 0.75 },
  "14k": { label: "58.3% (14K)", ratio: 0.583 },
};

/**
 * Calculate Pure Gold Subtotal:
 * Subtotal = ((Total Chi / 10) * SpotRatePerDamlung * PurityRatio) + (Total Chi * ShrinkageRatePerChi) + LaborFee
 */
export function calculatePureGoldPrice(params: {
  totalGrams: number;
  spotRatePerDamlung: number;
  purityKey: string;
  laborFeeUsd: number;
  shrinkageUsdPerChi?: number;
}): {
  weightInChi: number;
  goldBasePriceUsd: number;
  shrinkageCostUsd: number;
  laborFeeUsd: number;
  grandTotalUsd: number;
} {
  const weightInChi = params.totalGrams / GRAMS_PER_CHI;
  const damlungFraction = weightInChi / 10;

  const purityInfo = PURITY_FACTORS[params.purityKey] || PURITY_FACTORS["24k"];
  const goldBasePriceUsd = damlungFraction * params.spotRatePerDamlung * purityInfo.ratio;

  const shrinkageCostUsd = weightInChi * (params.shrinkageUsdPerChi || 0);
  const laborFeeUsd = params.laborFeeUsd || 0;

  const grandTotalUsd = Math.round((goldBasePriceUsd + shrinkageCostUsd + laborFeeUsd) * 100) / 100;

  return {
    weightInChi: Math.round(weightInChi * 1000) / 1000,
    goldBasePriceUsd: Math.round(goldBasePriceUsd * 100) / 100,
    shrinkageCostUsd: Math.round(shrinkageCostUsd * 100) / 100,
    laborFeeUsd,
    grandTotalUsd,
  };
}

/**
 * Dual Currency Converter USD ↔ KHR
 */
export function convertUsdToKhr(usd: number, exchangeRate: number = 4050): number {
  return Math.round(usd * exchangeRate);
}

export function convertKhrToUsd(khr: number, exchangeRate: number = 4050): number {
  return Math.round((khr / exchangeRate) * 100) / 100;
}

export function formatUsd(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
  }).format(amount);
}

export function formatKhr(amount: number): string {
  return new Intl.NumberFormat("km-KH").format(amount) + " ៛";
}
