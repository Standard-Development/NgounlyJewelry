// Domain Type Definitions for Gold & Jewelry Shop Management System

export type UserRole = "admin" | "cashier";

export type PureGoldFormFactor = "cast_bar" | "wafer_sheet" | "coin" | "scrap";

export type JewelryCategory =
  | "rings"
  | "necklaces"
  | "bracelets"
  | "earrings"
  | "pendants"
  | "bangles"
  | "anklets";

export type MetalType = "yellow_gold" | "white_gold" | "rose_gold" | "k_gold_750";

export type Demographic = "women" | "men" | "unisex" | "children";

export interface GemstoneSpec {
  stoneType: string; // Diamond, Ruby, Sapphire, Emerald, CZ
  caratWeight?: number;
  stoneCount?: number;
  giaCertId?: string;
  stonePriceUsd?: number;
}

export interface InventoryItem {
  id: string;
  barcode: string;
  nameKhmer: string;
  nameEnglish: string;
  category: JewelryCategory;
  demographic: Demographic;
  metalType: MetalType;
  purityKarat: string; // 24k, 22k, 18k, 14k
  grossWeightGrams: number;
  netGoldWeightGrams: number;
  laborFeeUsd: number;
  baseCostUsd: number;
  fixedPriceUsd: number;
  gemstone?: GemstoneSpec;
  sizeDimension?: string;
  showcaseId: string; // Showcase A, Showcase B
  trayId: string; // Tray 1, Tray 2, etc.
  stockStatus: "available" | "reserved" | "sold";
  imageUrl?: string;
}

export interface PureGoldLineItem {
  id: string;
  formFactor: PureGoldFormFactor;
  titleKhmer: string;
  damlung: number;
  chi: number;
  hun: number;
  li: number;
  totalGrams: number;
  purityKey: string;
  spotRatePerDamlungUsd: number;
  laborFeeUsd: number;
  shrinkageUsdPerChi: number;
  goldBasePriceUsd: number;
  shrinkageCostUsd: number;
  grandTotalUsd: number;
}

export interface TradeInLineItem {
  id: string;
  descriptionKhmer: string;
  grossWeightGrams: number;
  purityKey: string;
  testingDeductionPercent: number; // ទឹកសៅ %
  spotBuyRatePerDamlungUsd: number;
  payoutValueUsd: number;
}

export interface SplitPaymentLine {
  method: "cash_usd" | "cash_khr" | "khqr_aba" | "khqr_acleda" | "customer_credit";
  amountUsd: number;
  amountKhr?: number;
  referenceId?: string;
}

export interface InvoiceRecord {
  id: string;
  invoiceNumber: string;
  createdAt: string;
  cashierName: string;
  cashierRole: UserRole;
  pureGoldItems: PureGoldLineItem[];
  jewelryItems: InventoryItem[];
  tradeInItems: TradeInLineItem[];
  calculatedSubtotalUsd: number;
  overriddenTotalUsd: number;
  discountUsd: number;
  overrideReason?: string;
  payments: SplitPaymentLine[];
  totalPaidUsd: number;
  changeUsd: number;
  telegramNotified: boolean;
  repurchaseTermsPrinted: boolean;
}

export interface ShiftClosureRecord {
  id: string;
  shiftDate: string;
  cashierName: string;
  openedAt: string;
  closedAt: string;
  expectedUsdCash: number;
  actualUsdCash: number;
  expectedKhrCash: number;
  actualKhrCash: number;
  totalKhqrDigitalUsd: number;
  totalGoldSoldGrams: number;
  totalGoldBoughtGrams: number;
  notes?: string;
  status: "reconciled" | "discrepancy";
}

export interface AuditLogEntry {
  id: string;
  timestamp: string;
  actorName: string;
  role: UserRole;
  actionType: "PRICE_OVERRIDE" | "RATE_UPDATE" | "INVOICE_VOID" | "STOCK_EDIT" | "SHIFT_CLOSE";
  detailsKhmer: string;
  impactUsd?: number;
}
